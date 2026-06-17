import React, { useMemo } from 'react';

import {

  View,

  Text,

  StyleSheet,

  Pressable,

  Image,

  ActivityIndicator,

} from 'react-native';

import Animated, { FadeInDown } from 'react-native-reanimated';

import type {

  Collection,

  FeedPost,

  ProfileSummary,

  SearchResponse,

  SearchWorkResult,

} from '@creaap/types';

import { useTheme } from '@/theme/ThemeContext';

import { spacing, typography, radius, hairlineWidth, fonts } from '@/theme';

import type { ColorPalette } from '@/theme/palettes';

import { AppIcon, TabIcons } from '@/components/ui/Icon';

import { Chip } from '@/components/ui/Chip';



function Section({

  title,

  count,

  children,

  delay = 0,

}: {

  title: string;

  count?: number;

  children: React.ReactNode;

  delay?: number;

}) {

  const { colors } = useTheme();

  return (

    <Animated.View entering={FadeInDown.duration(220).delay(delay)} style={sectionStyles.wrap}>

      <View style={sectionStyles.header}>

        <Text style={[sectionStyles.title, { color: colors.text.muted }]}>{title}</Text>

        {count != null && count > 0 ? (

          <Text style={[sectionStyles.count, { color: colors.text.tertiary }]}>{count}</Text>

        ) : null}

      </View>

      {children}

    </Animated.View>

  );

}



const sectionStyles = StyleSheet.create({

  wrap: { gap: spacing.sm },

  header: {

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

  },

  title: { ...typography.label },

  count: { ...typography.caption },

});



function AffinityBadge({ score }: { score?: number }) {

  const { colors } = useTheme();

  if (score == null || score < 40) return null;

  return (

    <View style={[badgeStyles.wrap, { backgroundColor: colors.bg.elevated, borderColor: colors.border.subtle }]}>

      <Text style={[badgeStyles.text, { color: colors.text.secondary }]}>{score}% match</Text>

    </View>

  );

}



const badgeStyles = StyleSheet.create({

  wrap: {

    paddingHorizontal: 6,

    paddingVertical: 2,

    borderRadius: 6,

    borderWidth: hairlineWidth,

  },

  text: { fontSize: 10, fontFamily: fonts.medium },

});



function PersonRow({ person, onPress }: { person: ProfileSummary; onPress: () => void }) {

  const { colors } = useTheme();

  const styles = useMemo(() => createRowStyles(colors), [colors]);



  return (

    <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">

      {person.avatarUrl ? (

        <Image source={{ uri: person.avatarUrl }} style={styles.thumbRound} />

      ) : (

        <View style={[styles.thumbRound, styles.thumbPh]} />

      )}

      <View style={styles.meta}>

        <View style={styles.titleRow}>

          <Text style={styles.title}>{person.displayName}</Text>

          {person.isVerified ? <AppIcon name="circle-check" size={14} color={colors.text.secondary} /> : null}

          <AffinityBadge score={person.affinityScore} />

        </View>

        <Text style={styles.sub} numberOfLines={1}>

          @{person.username}

          {person.disciplines[0] ? ` · ${person.disciplines[0]}` : ''}

          {person.location ? ` · ${person.location}` : ''}

        </Text>

      </View>

      <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />

    </Pressable>

  );

}



function WorkRow({ work, onPress }: { work: SearchWorkResult; onPress: () => void }) {

  const { colors } = useTheme();

  const styles = useMemo(() => createRowStyles(colors), [colors]);

  const imageUri = work.thumbnailUrl ?? work.mediaUrl;



  return (

    <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">

      {imageUri ? (

        <Image source={{ uri: imageUri }} style={styles.thumb} />

      ) : (

        <View style={[styles.thumb, styles.thumbPh]}>

          <AppIcon name={TabIcons.image} size={18} color={colors.text.tertiary} />

        </View>

      )}

      <View style={styles.meta}>

        <Text style={styles.title} numberOfLines={1}>

          {work.title ?? 'Obra'}

        </Text>

        <Text style={styles.sub} numberOfLines={1}>

          {work.profile.displayName}

        </Text>

      </View>

      <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />

    </Pressable>

  );

}



function PostRow({ post, onPress }: { post: FeedPost; onPress: () => void }) {

  const { colors } = useTheme();

  const styles = useMemo(() => createRowStyles(colors), [colors]);

  const imageUri = post.thumbnailUrl ?? post.mediaUrl;

  const iconName =

    post.type === 'VIDEO' ? 'video' : post.type === 'AUDIO' ? 'file-text' : TabIcons.image;



  return (

    <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">

      {imageUri ? (

        <Image source={{ uri: imageUri }} style={styles.thumb} />

      ) : (

        <View style={[styles.thumb, styles.thumbPh]}>

          <AppIcon name={iconName} size={18} color={colors.text.tertiary} />

        </View>

      )}

      <View style={styles.meta}>

        <View style={styles.titleRow}>

          <Text style={styles.title} numberOfLines={1}>

            {post.title ?? post.body ?? 'Publicación'}

          </Text>

          <AffinityBadge score={post.affinityScore} />

        </View>

        <Text style={styles.sub} numberOfLines={1}>

          {post.author.displayName} · {post.type.toLowerCase()}

        </Text>

      </View>

      <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />

    </Pressable>

  );

}



function CollectionRow({ item, onPress }: { item: Collection; onPress: () => void }) {

  const { colors } = useTheme();

  const styles = useMemo(() => createRowStyles(colors), [colors]);

  const cover = item.coverUrls[0];



  return (

    <Pressable style={styles.row} onPress={onPress} accessibilityRole="button">

      {cover ? (

        <Image source={{ uri: cover }} style={styles.thumb} />

      ) : (

        <View style={[styles.thumb, styles.thumbPh]}>

          <AppIcon name="bookmark" size={18} color={colors.text.tertiary} />

        </View>

      )}

      <View style={styles.meta}>

        <Text style={styles.title} numberOfLines={1}>

          {item.title}

        </Text>

        <Text style={styles.sub}>{item.itemCount} elementos</Text>

      </View>

      <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />

    </Pressable>

  );

}



interface SearchResultsPanelProps {

  data?: SearchResponse;

  isLoading: boolean;

  query: string;

  sortBy?: 'recent' | 'affinity';

  onProfile: (username: string) => void;

  onSelectTag: (tag: string) => void;

  onClearFilters?: () => void;

}



export function SearchResultsPanel({

  data,

  isLoading,

  query,

  sortBy,

  onProfile,

  onSelectTag,

  onClearFilters,

}: SearchResultsPanelProps) {

  const { colors } = useTheme();

  const styles = useMemo(() => createPanelStyles(colors), [colors]);



  if (isLoading && !data) {

    return (

      <View style={styles.loading}>

        <ActivityIndicator color={colors.text.secondary} />

      </View>

    );

  }



  if (!data) return null;



  const videos = data.posts.filter((p) => p.type === 'VIDEO');

  const images = data.posts.filter((p) => p.type === 'IMAGE');

  const audioPosts = data.posts.filter((p) => p.type === 'AUDIO' || p.type === 'TEXT');

  const projects: FeedPost[] = [

    ...data.posts.filter((p) => p.type === 'PROJECT'),

    ...data.opportunities

      .filter((o) => o.author && o.type === 'PROJECT')

      .map((o) => ({

        id: o.id,

        authorId: o.author!.userId ?? '',

        author: o.author!,

        type: o.type,

        title: o.title,

        body: o.body,

        mediaUrl: null,

        thumbnailUrl: null,

        tags: o.tags,

        createdAt: o.publishedAt ?? '',

        likeCount: 0,

        isLiked: false,

        isSaved: false,

      })),

  ];

  const opportunities = data.opportunities.filter((o) => o.type === 'CALL');



  const tagSet = new Set<string>(data.tags ?? []);

  data.works.forEach((w) => w.tags.forEach((t) => tagSet.add(t)));

  data.posts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));

  const tags = Array.from(tagSet)

    .filter((t) => !query || t.toLowerCase().includes(query.toLowerCase()))

    .slice(0, 12);



  const hasResults =

    data.people.length > 0 ||

    data.works.length > 0 ||

    videos.length > 0 ||

    images.length > 0 ||

    audioPosts.length > 0 ||

    projects.length > 0 ||

    opportunities.length > 0 ||

    data.collections.length > 0 ||

    tags.length > 0;



  if (!hasResults) {

    return (

      <View style={styles.empty}>

        <AppIcon name="search" size={28} color={colors.text.tertiary} />

        <Text style={styles.emptyTitle}>Sin resultados</Text>

        <Text style={styles.emptySub}>

          Prueba otro término o ajusta los filtros.

        </Text>

        {onClearFilters ? (

          <Pressable onPress={onClearFilters} style={styles.emptyAction}>

            <Text style={styles.emptyActionText}>Limpiar filtros</Text>

          </Pressable>

        ) : null}

      </View>

    );

  }



  let sectionDelay = 0;

  const nextDelay = () => {

    const current = sectionDelay;

    sectionDelay += 40;

    return current;

  };



  const totalCount =

    data.people.length +

    data.works.length +

    data.posts.length +

    data.collections.length +

    data.opportunities.length;



  return (

    <View style={styles.container}>

      <Text style={styles.summary}>

        {totalCount} resultado{totalCount === 1 ? '' : 's'}

        {sortBy === 'affinity' ? ' · ordenados por afinidad' : ''}

      </Text>



      {data.people.length > 0 ? (

        <Section title="Artistas" count={data.people.length} delay={nextDelay()}>

          {data.people.map((person) => (

            <PersonRow key={person.id} person={person} onPress={() => onProfile(person.username)} />

          ))}

        </Section>

      ) : null}



      {data.works.length > 0 ? (

        <Section title="Obras" count={data.works.length} delay={nextDelay()}>

          {data.works.map((work) => (

            <WorkRow key={work.id} work={work} onPress={() => onProfile(work.profile.username)} />

          ))}

        </Section>

      ) : null}



      {videos.length > 0 ? (

        <Section title="Videos" count={videos.length} delay={nextDelay()}>

          {videos.map((post) => (

            <PostRow key={post.id} post={post} onPress={() => onProfile(post.author.username)} />

          ))}

        </Section>

      ) : null}



      {images.length > 0 ? (

        <Section title="Imágenes" count={images.length} delay={nextDelay()}>

          {images.map((post) => (

            <PostRow key={post.id} post={post} onPress={() => onProfile(post.author.username)} />

          ))}

        </Section>

      ) : null}



      {audioPosts.length > 0 ? (

        <Section title="Audio y texto" count={audioPosts.length} delay={nextDelay()}>

          {audioPosts.map((post) => (

            <PostRow key={post.id} post={post} onPress={() => onProfile(post.author.username)} />

          ))}

        </Section>

      ) : null}



      {projects.length > 0 ? (

        <Section title="Proyectos" count={projects.length} delay={nextDelay()}>

          {projects.map((post) => (

            <PostRow key={post.id} post={post} onPress={() => onProfile(post.author.username)} />

          ))}

        </Section>

      ) : null}



      {opportunities.length > 0 ? (

        <Section title="Colaboraciones y oportunidades" count={opportunities.length} delay={nextDelay()}>

          {opportunities.map((opp) =>

            opp.author ? (

              <Pressable

                key={opp.id}

                style={createRowStyles(colors).row}

                onPress={() => onProfile(opp.author!.username)}

              >

                <View style={[createRowStyles(colors).thumb, createRowStyles(colors).thumbPh]}>

                  <AppIcon name="handshake" size={18} color={colors.text.tertiary} />

                </View>

                <View style={createRowStyles(colors).meta}>

                  <Text style={createRowStyles(colors).title} numberOfLines={1}>

                    {opp.title ?? 'Oportunidad'}

                  </Text>

                  <Text style={createRowStyles(colors).sub} numberOfLines={1}>

                    {opp.author.displayName}

                  </Text>

                </View>

                <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />

              </Pressable>

            ) : null,

          )}

        </Section>

      ) : null}



      {data.collections.length > 0 ? (

        <Section title="Colecciones" count={data.collections.length} delay={nextDelay()}>

          {data.collections.map((c) => (

            <CollectionRow key={c.id} item={c} onPress={() => onSelectTag(c.title)} />

          ))}

        </Section>

      ) : null}



      {tags.length > 0 ? (

        <Section title="Etiquetas" count={tags.length} delay={nextDelay()}>

          <View style={styles.tagRow}>

            {tags.map((tag) => (

              <Chip key={tag} label={`#${tag.replace(/^#/, '')}`} onPress={() => onSelectTag(tag)} />

            ))}

          </View>

        </Section>

      ) : null}

    </View>

  );

}



function createRowStyles(colors: ColorPalette) {

  return StyleSheet.create({

    row: {

      flexDirection: 'row',

      alignItems: 'center',

      gap: spacing.md,

      paddingVertical: spacing.sm,

    },

    titleRow: {

      flexDirection: 'row',

      alignItems: 'center',

      gap: spacing.xs,

      flexWrap: 'wrap',

    },

    thumb: {

      width: 48,

      height: 48,

      borderRadius: radius.md,

      backgroundColor: colors.border.subtle,

      alignItems: 'center',

      justifyContent: 'center',

    },

    thumbRound: {

      width: 40,

      height: 40,

      borderRadius: 20,

      backgroundColor: colors.border.subtle,

    },

    thumbPh: {

      alignItems: 'center',

      justifyContent: 'center',

    },

    meta: {

      flex: 1,

      gap: 2,

    },

    title: {

      ...typography.bodyMedium,

      color: colors.text.primary,

      flexShrink: 1,

    },

    sub: {

      ...typography.caption,

      color: colors.text.secondary,

    },

  });

}



function createPanelStyles(colors: ColorPalette) {

  return StyleSheet.create({

    container: {

      paddingHorizontal: spacing.xl,

      paddingBottom: spacing['2xl'],

      gap: spacing.xl,

    },

    summary: {

      ...typography.caption,

      color: colors.text.tertiary,

    },

    loading: {

      paddingVertical: spacing['2xl'],

      alignItems: 'center',

    },

    empty: {

      alignItems: 'center',

      paddingHorizontal: spacing.xl,

      paddingVertical: spacing['2xl'],

      gap: spacing.sm,

    },

    emptyTitle: {

      ...typography.h3,

      color: colors.text.primary,

    },

    emptySub: {

      ...typography.body,

      fontSize: 14,

      color: colors.text.secondary,

      textAlign: 'center',

    },

    emptyAction: {

      marginTop: spacing.md,

      paddingHorizontal: spacing.lg,

      paddingVertical: spacing.sm,

    },

    emptyActionText: {

      ...typography.bodyMedium,

      color: colors.text.secondary,

    },

    tagRow: {

      flexDirection: 'row',

      flexWrap: 'wrap',

      gap: spacing.sm,

    },

  });

}


