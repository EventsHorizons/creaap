import React, { useMemo } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import type { FeedPost, SearchResponse } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { AppIcon } from '@design-system/icons';
import { Chip } from '@design-system/components/Chip';
import { createSearchPanelStyles } from './searchResultsPanelStyles';
import {
  SearchResultSection,
  SearchPersonRow,
  SearchWorkRow,
  SearchPostRow,
  SearchCollectionRow,
  SearchOpportunityRow,
} from './SearchResultRows';

export interface SearchResultsPanelProps {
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
  const styles = useMemo(() => createSearchPanelStyles(colors), [colors]);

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
        <Text style={styles.emptySub}>Prueba otro término o ajusta los filtros.</Text>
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
        <SearchResultSection title="Artistas" count={data.people.length} delay={nextDelay()}>
          {data.people.map((person) => (
            <SearchPersonRow
              key={person.id}
              person={person}
              onPress={() => onProfile(person.username)}
            />
          ))}
        </SearchResultSection>
      ) : null}

      {data.works.length > 0 ? (
        <SearchResultSection title="Obras" count={data.works.length} delay={nextDelay()}>
          {data.works.map((work) => (
            <SearchWorkRow
              key={work.id}
              work={work}
              onPress={() => onProfile(work.profile.username)}
            />
          ))}
        </SearchResultSection>
      ) : null}

      {videos.length > 0 ? (
        <SearchResultSection title="Videos" count={videos.length} delay={nextDelay()}>
          {videos.map((post) => (
            <SearchPostRow
              key={post.id}
              post={post}
              onPress={() => onProfile(post.author.username)}
            />
          ))}
        </SearchResultSection>
      ) : null}

      {images.length > 0 ? (
        <SearchResultSection title="Imágenes" count={images.length} delay={nextDelay()}>
          {images.map((post) => (
            <SearchPostRow
              key={post.id}
              post={post}
              onPress={() => onProfile(post.author.username)}
            />
          ))}
        </SearchResultSection>
      ) : null}

      {audioPosts.length > 0 ? (
        <SearchResultSection title="Audio y texto" count={audioPosts.length} delay={nextDelay()}>
          {audioPosts.map((post) => (
            <SearchPostRow
              key={post.id}
              post={post}
              onPress={() => onProfile(post.author.username)}
            />
          ))}
        </SearchResultSection>
      ) : null}

      {projects.length > 0 ? (
        <SearchResultSection title="Proyectos" count={projects.length} delay={nextDelay()}>
          {projects.map((post) => (
            <SearchPostRow
              key={post.id}
              post={post}
              onPress={() => onProfile(post.author.username)}
            />
          ))}
        </SearchResultSection>
      ) : null}

      {opportunities.length > 0 ? (
        <SearchResultSection
          title="Colaboraciones y oportunidades"
          count={opportunities.length}
          delay={nextDelay()}
        >
          {opportunities.map((opp) =>
            opp.author ? (
              <SearchOpportunityRow
                key={opp.id}
                title={opp.title ?? 'Oportunidad'}
                subtitle={opp.author.displayName}
                onPress={() => onProfile(opp.author!.username)}
              />
            ) : null,
          )}
        </SearchResultSection>
      ) : null}

      {data.collections.length > 0 ? (
        <SearchResultSection title="Colecciones" count={data.collections.length} delay={nextDelay()}>
          {data.collections.map((c) => (
            <SearchCollectionRow key={c.id} item={c} onPress={() => onSelectTag(c.title)} />
          ))}
        </SearchResultSection>
      ) : null}

      {tags.length > 0 ? (
        <SearchResultSection title="Etiquetas" count={tags.length} delay={nextDelay()}>
          <View style={styles.tagRow}>
            {tags.map((tag) => (
              <Chip key={tag} label={`#${tag.replace(/^#/, '')}`} onPress={() => onSelectTag(tag)} />
            ))}
          </View>
        </SearchResultSection>
      ) : null}
    </View>
  );
}
