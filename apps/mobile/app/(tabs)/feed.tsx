import { useMemo, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable, RefreshControl, ActivityIndicator } from 'react-native';

import Animated, { FadeIn } from 'react-native-reanimated';

import { useRouter } from 'expo-router';

import { Screen } from '@/components/ui/ScreenHeader';

import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';

import { EmptyState } from '@/components/ui/EmptyState';

import { SkillTags } from '@/components/ui/SkillTags';

import { AppIcon, TabIcons } from '@/components/ui/Icon';

import { FeedTopBar } from '@/components/feed/FeedTopBar';

import { FeedFilterRail } from '@/components/feed/FeedFilterRail';
import type { FeedDisciplineFilter } from '@/components/feed/constants';
import { NAV } from '@/content/navigationCopy';

import { useFeed, useSavePost, useLikePost } from '@/hooks/useFeed';

import { useDebouncedValue } from '@/hooks/useDebouncedValue';

import { useNotifications } from '@/hooks/useNotifications';
import { useRetentionHome } from '@/hooks/useRetention';
import { RetentionHomePanel } from '@/components/retention/RetentionHomePanel';

import { useTheme } from '@/theme/ThemeContext';

import { spacing, typography, radius, layout, hairlineWidth } from '@/theme';

import type { ColorPalette } from '@/theme/palettes';

import { MatchReasonHint } from '@/components/discover/MatchReasonHint';
import { fireInteractionHaptic } from '@/interactions/interactionRules';
import { ContentActionBar } from '@/components/interactions/ContentActionBar';
import { PostCommentsSheet } from '@/components/social/PostCommentsSheet';
import type { FeedPost } from '@creaap/types';



export default function FeedScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [query, setQuery] = useState('');
  const [discipline, setDiscipline] = useState<FeedDisciplineFilter>('Todos');
  const [commentsPost, setCommentsPost] = useState<{ id: string; title?: string | null } | null>(
    null,
  );

  const debouncedQuery = useDebouncedValue(query, 280);

  const isFiltering = debouncedQuery.length > 0 || discipline !== 'Todos';

  const { data: notifications } = useNotifications();
  const { data: retentionHome } = useRetentionHome(!isFiltering);

  const unreadNotifications = notifications?.filter((n) => !n.readAt).length ?? 0;



  const {

    data,

    isLoading,

    isFetching,

    refetch,

    isRefetching,

    fetchNextPage,

    hasNextPage,

    isError,

  } = useFeed({ q: debouncedQuery, discipline });

  const posts = data?.pages.flatMap((p) => p.data) ?? [];

  const openAdvancedSearch = useCallback(() => {
    const q = debouncedQuery.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  }, [router, debouncedQuery]);



  const openNotifications = useCallback(() => {
    router.push('/(tabs)/notifications');
  }, [router]);



  const listHeader = useMemo(

    () => (

      <View>

        {!isFiltering && retentionHome ? (
          <RetentionHomePanel home={retentionHome} />
        ) : null}

        {isFetching && !isLoading && posts.length > 0 ? (

          <View style={styles.fetchingBar}>

            <ActivityIndicator size="small" color={colors.text.secondary} />

          </View>

        ) : null}

      </View>

    ),

    [colors.text.secondary, isFetching, isLoading, isFiltering, posts.length, retentionHome, styles.fetchingBar],

  );



  return (

    <Screen edges={['top']} style={styles.screen}>

      <FeedTopBar

        query={query}

        onChangeQuery={setQuery}

        onOpenAdvancedSearch={openAdvancedSearch}

        onNotifications={openNotifications}

        unreadCount={unreadNotifications}

      />

      <FeedFilterRail selected={discipline} onSelect={setDiscipline} />



      {isLoading ? (

        <LoadingSkeleton variant="list" />

      ) : isError ? (

        <EmptyState

          iconName={TabIcons.feed}

          title="Error al cargar"

          description="No pudimos cargar el feed. Revisa tu conexión."

          actionLabel="Reintentar"

          onAction={() => refetch()}

        />

      ) : posts.length === 0 ? (

        <EmptyState

          iconName={TabIcons.feed}

          title={isFiltering ? 'Sin resultados' : 'Tu feed está vacío'}

          description={

            isFiltering

              ? 'Prueba otro término o cambia el filtro.'

              : 'Publica tu obra o explora creativos afines en Inicio.'

          }

          actionLabel={isFiltering ? 'Limpiar filtros' : NAV.publishWork}

          onAction={() => {

            if (isFiltering) {

              setQuery('');

              setDiscipline('Todos');

            } else {

              router.push('/create');

            }

          }}

        />

      ) : (

        <FlatList

          data={posts}

          keyExtractor={(item) => item.id}

          contentContainerStyle={styles.list}

          ListHeaderComponent={listHeader}

          refreshControl={

            <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={colors.text.primary} />

          }

          onEndReached={() => hasNextPage && fetchNextPage()}

          onEndReachedThreshold={0.3}

          keyboardShouldPersistTaps="handled"

          renderItem={({ item, index }) => (

            <Animated.View entering={FadeIn.duration(180).delay(Math.min(index * 24, 120))}>

              <FeedCard
                item={item}
                onAuthor={() => item.author && router.push(`/profile/${item.author.username}`)}
                onComment={() => setCommentsPost({ id: item.id, title: item.title })}
              />

            </Animated.View>

          )}

        />
      )}

      <PostCommentsSheet
        visible={commentsPost !== null}
        postId={commentsPost?.id ?? null}
        postTitle={commentsPost?.title}
        onClose={() => setCommentsPost(null)}
      />
    </Screen>
  );
}



function FeedCard({
  item,
  onAuthor,
  onComment,
}: {
  item: FeedPost;
  onAuthor: () => void;
  onComment: () => void;
}) {

  const { colors } = useTheme();

  const styles = useMemo(() => createStyles(colors), [colors]);

  const likePost = useLikePost();
  const savePost = useSavePost();

  const [liked, setLiked] = useState(item.isLiked);
  const [saved, setSaved] = useState(item.isSaved);

  const handleLike = useCallback(async () => {
    const prev = liked;
    const next = !prev;
    await fireInteractionHaptic('like');
    setLiked(next);
    likePost.mutate(
      { postId: item.id, like: next },
      { onError: () => setLiked(prev) },
    );
  }, [item.id, liked, likePost]);

  const handleSave = useCallback(async () => {
    const prev = saved;
    const next = !prev;
    await fireInteractionHaptic('save');
    setSaved(next);
    savePost.mutate(
      { postId: item.id, save: next },
      { onError: () => setSaved(prev) },
    );
  }, [item.id, saved, savePost]);



  return (

    <View style={styles.card}>

      <Pressable style={styles.authorRow} onPress={onAuthor}>

        {item.author?.avatarUrl ? (

          <Image source={{ uri: item.author.avatarUrl }} style={styles.avatar} />

        ) : (

          <View style={[styles.avatar, styles.avatarPh]} />

        )}

        <View>

          <Text style={styles.authorName}>{item.author?.displayName ?? 'Creativo'}</Text>

          <Text style={styles.authorMeta}>{item.author?.disciplines[0] ?? ''}</Text>

        </View>

      </Pressable>



      {item.mediaUrl ? (

        <Image source={{ uri: item.mediaUrl }} style={styles.media} resizeMode="cover" />

      ) : null}



      {item.title ? <Text style={styles.postTitle}>{item.title}</Text> : null}

      {item.body ? (

        <Text style={styles.postBody} numberOfLines={3}>

          {item.body}

        </Text>

      ) : null}



      {item.tags.length > 0 ? (

        <View style={styles.tags}>

          <SkillTags tags={item.tags} />

        </View>

      ) : null}

      {item.matchReasons && item.matchReasons.length > 0 ? (
        <View style={styles.reasonHint}>
          <MatchReasonHint reasons={item.matchReasons} />
        </View>
      ) : null}



      <View style={styles.actions} pointerEvents="box-none">
        <ContentActionBar
          actions={['like', 'comment', 'share', 'save']}
          states={{ like: liked, save: saved }}
          onLike={handleLike}
          onComment={onComment}
          onSave={handleSave}
          shareMessage={item.title ? `${item.title} · Creaap` : 'Mira esto en Creaap'}
          shareUrl={`https://creaap.app/post/${item.id}`}
        />
      </View>

    </View>

  );

}



function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    screen: { flex: 1 },
    fetchingBar: {
      alignItems: 'center',
      paddingVertical: spacing.xs,
    },
    list: { paddingHorizontal: layout.space.lg, gap: layout.space.lg, paddingBottom: spacing['2xl'] },
    card: {
      backgroundColor: colors.bg.elevated,
      borderRadius: layout.radius.media,
      overflow: 'hidden',
      marginBottom: layout.space.lg,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    authorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.lg,
      paddingBottom: layout.space.sm,
    },
    avatar: { width: 36, height: 36, borderRadius: layout.radius.sm },
    avatarPh: { backgroundColor: colors.border.subtle },
    authorName: {
      ...typography.bodyMedium,
      fontSize: 14,
      letterSpacing: -0.1,
      color: colors.text.primary,
    },
    authorMeta: {
      ...typography.mono,
      fontSize: 11,
      color: colors.text.secondary,
      textTransform: 'lowercase',
    },
    media: { width: '100%', height: 240, backgroundColor: colors.bg.muted },
    postTitle: {
      ...typography.section,
      color: colors.text.primary,
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.md,
    },
    postBody: {
      ...typography.body,
      fontSize: 14,
      lineHeight: 21,
      color: colors.text.secondary,
      paddingHorizontal: layout.space.lg,
      paddingTop: spacing.xs,
    },
    tags: { paddingHorizontal: layout.space.lg, paddingTop: layout.space.sm },
    reasonHint: { paddingHorizontal: layout.space.lg, paddingTop: layout.space.sm },
    actions: {
      flexDirection: 'row',
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.md,
    },
    actionBtn: { padding: 4 },
  });
}

