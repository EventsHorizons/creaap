import { useMemo, useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, ActivityIndicator, Platform } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { Screen } from '@/components/ui/ScreenHeader';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { TabIcons } from '@/components/ui/Icon';
import { FeedTopBar } from '@/components/feed/FeedTopBar';
import { FeedFilterRail } from '@/components/feed/FeedFilterRail';
import type { FeedDisciplineFilter } from '@/components/feed/constants';
import { NAV } from '@/content/navigationCopy';
import { useFeed, useLikePost, useSavePost } from '@/hooks/useFeed';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useTabUnreadNotifications } from '@/components/tabs/TabDataProvider';
import { useRetentionHome } from '@/hooks/useRetention';
import { useTabFocused } from '@/hooks/useTabFocused';
import { RetentionHomePanel } from '@/components/retention/RetentionHomePanel';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, layout } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { FeedCard } from '@/components/feed/FeedCard';
import { PostCommentsSheet } from '@/components/social/PostCommentsSheet';
import type { FeedPost } from '@creaap/types';

const FEED_LIST_PROPS = {
  initialNumToRender: 6,
  maxToRenderPerBatch: 8,
  windowSize: 7,
  updateCellsBatchingPeriod: 50,
  removeClippedSubviews: Platform.OS !== 'web',
} as const;

export default function FeedScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [query, setQuery] = useState('');
  const [discipline, setDiscipline] = useState<FeedDisciplineFilter>('Todos');
  const [commentsPost, setCommentsPost] = useState<{ id: string; title?: string | null } | null>(
    null,
  );

  const isFocused = useTabFocused();
  const debouncedQuery = useDebouncedValue(query, 280);
  const isFiltering = debouncedQuery.length > 0 || discipline !== 'Todos';

  const unreadNotifications = useTabUnreadNotifications();
  const { data: retentionHome } = useRetentionHome(isFocused && !isFiltering);

  const {
    data,
    isLoading,
    isFetching,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isError,
  } = useFeed({ q: debouncedQuery, discipline }, isFocused);

  const posts = useMemo(() => data?.pages.flatMap((p) => p.data) ?? [], [data?.pages]);

  const likePost = useLikePost();
  const savePost = useSavePost();

  const handleLike = useCallback(
    (postId: string, like: boolean) =>
      new Promise<void>((resolve, reject) => {
        likePost.mutate({ postId, like }, { onSuccess: () => resolve(), onError: reject });
      }),
    [likePost],
  );

  const handleSave = useCallback(
    (postId: string, save: boolean) =>
      new Promise<void>((resolve, reject) => {
        savePost.mutate({ postId, save }, { onSuccess: () => resolve(), onError: reject });
      }),
    [savePost],
  );

  const openAuthor = useCallback(
    (username: string) => router.push(`/profile/${username}`),
    [router],
  );

  const openComment = useCallback((postId: string) => {
    const post = posts.find((p) => p.id === postId);
    setCommentsPost({ id: postId, title: post?.title });
  }, [posts]);

  const openPost = useCallback(
    (postId: string) => router.push(`/post/${postId}` as Href),
    [router],
  );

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
        {!isFiltering && retentionHome ? <RetentionHomePanel home={retentionHome} /> : null}
        {isFetching && !isLoading && posts.length > 0 ? (
          <View style={styles.fetchingBar}>
            <ActivityIndicator size="small" color={colors.text.secondary} />
          </View>
        ) : null}
      </View>
    ),
    [colors.text.secondary, isFetching, isLoading, isFiltering, posts.length, retentionHome, styles.fetchingBar],
  );

  const renderItem = useCallback(
    ({ item }: { item: FeedPost }) => (
      <FeedCard
        item={item}
        onAuthor={openAuthor}
        onComment={openComment}
        onOpenPost={openPost}
        onLike={handleLike}
        onSave={handleSave}
      />
    ),
    [openAuthor, openComment, openPost, handleLike, handleSave],
  );

  const keyExtractor = useCallback((item: FeedPost) => item.id, []);

  const handleEndReached = useCallback(() => {
    if (hasNextPage) void fetchNextPage();
  }, [hasNextPage, fetchNextPage]);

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
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          ListHeaderComponent={listHeader}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={colors.text.primary} />
          }
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.35}
          keyboardShouldPersistTaps="handled"
          {...FEED_LIST_PROPS}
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

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    screen: { flex: 1 },
    fetchingBar: {
      alignItems: 'center',
      paddingVertical: spacing.xs,
    },
    list: { paddingHorizontal: layout.space.lg, gap: layout.space.lg, paddingBottom: spacing['2xl'] },
  });
}
