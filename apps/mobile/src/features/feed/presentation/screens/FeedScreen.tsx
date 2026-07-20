import { useMemo, useState, useCallback, useEffect } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, ActivityIndicator } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { Screen } from '@design-system/components/ScreenHeader';
import { LoadingSkeleton } from '@design-system/components/LoadingSkeleton';
import { EmptyState } from '@design-system/components/EmptyState';
import { AsyncScreenBody } from '@design-system/components/AsyncScreenBody';
import { TabIcons } from '@design-system/icons';
import { FeedTopBar } from '@features/feed/presentation/components/FeedTopBar';
import { FeedFilterRail } from '@features/feed/presentation/components/FeedFilterRail';
import type { FeedDisciplineFilter } from '@features/feed/presentation/components/constants';
import { NAV } from '@/content/navigationCopy';
import { ASYNC_COPY, FEED_STATES } from '@/content/screenStates';
import { useFeed, useLikePost, useSavePost } from '@features/feed/infrastructure/queries/useFeed';
import { useDebouncedValue } from '@shared/hooks/useDebouncedValue';
import { useTabUnreadNotifications } from '@core/providers/TabDataProvider';
import { useRetentionHome } from '@features/retention/infrastructure/queries/useRetention';
import { useTabFocused } from '@shared/hooks/useTabFocused';
import { RetentionHomePanel } from '@features/retention/presentation/components/RetentionHomePanel';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { FeedCard } from '@features/feed/presentation/components/FeedCard';
import { PostCommentsSheet } from '@features/social/presentation/components/PostCommentsSheet';
import { SponsoredFeedCard } from '@features/ads/presentation/components/SponsoredFeedCard';
import {
  SPONSORED_LABEL,
  type SponsoredFeedSlot,
} from '@features/ads/presentation/components/sponsored.constants';
import { isSceluFeatureEnabled } from '@core/config/features';
import { apiFetch } from '@core/api/api';
import { FEED_LIST_PERFORMANCE_PROPS } from '@design-system/a11y/list-performance';
import type { FeedPost } from '@creaap/types';

const SPONSORED_RATIO = 20;

type FeedRow =
  | { kind: 'post'; post: FeedPost }
  | { kind: 'sponsored'; slot: SponsoredFeedSlot };

function interleaveSponsored(
  posts: FeedPost[],
  catalog: SponsoredFeedSlot[],
  enabled: boolean,
): FeedRow[] {
  if (!enabled || catalog.length === 0) {
    return posts.map((post) => ({ kind: 'post' as const, post }));
  }
  const rows: FeedRow[] = [];
  let organic = 0;
  for (const post of posts) {
    rows.push({ kind: 'post', post });
    organic += 1;
    if (organic % SPONSORED_RATIO === 0) {
      const slot = catalog[Math.floor(organic / SPONSORED_RATIO) % catalog.length];
      rows.push({ kind: 'sponsored', slot });
    }
  }
  return rows;
}

export default function FeedScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [query, setQuery] = useState('');
  const [discipline, setDiscipline] = useState<FeedDisciplineFilter>('Todos');
  const [commentsPost, setCommentsPost] = useState<{ id: string; title?: string | null } | null>(
    null,
  );
  const [sponsoredCatalog, setSponsoredCatalog] = useState<SponsoredFeedSlot[]>([]);
  const adsFlag = isSceluFeatureEnabled('feedNativeSponsored');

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

  useEffect(() => {
    if (!adsFlag || !isFocused) return;
    let cancelled = false;
    void (async () => {
      try {
        const res = await apiFetch<{
          enabled: boolean;
          catalog?: SponsoredFeedSlot[];
          label?: string;
        }>('/ads/feed-slots?after=0');
        if (!cancelled && res.enabled && res.catalog?.length) {
          setSponsoredCatalog(
            res.catalog.map((s) => ({ ...s, label: (s.label || SPONSORED_LABEL) as typeof SPONSORED_LABEL })),
          );
        }
      } catch {
        // flag may be on client but API off — keep empty
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [adsFlag, isFocused]);

  const rows = useMemo(
    () => interleaveSponsored(posts, sponsoredCatalog, adsFlag),
    [posts, sponsoredCatalog, adsFlag],
  );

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
    ({ item }: { item: FeedRow }) => {
      if (item.kind === 'sponsored') {
        return <SponsoredFeedCard slot={item.slot} onPress={() => router.push('/opportunities' as Href)} />;
      }
      return (
        <FeedCard
          item={item.post}
          onAuthor={openAuthor}
          onComment={openComment}
          onOpenPost={openPost}
          onLike={handleLike}
          onSave={handleSave}
        />
      );
    },
    [openAuthor, openComment, openPost, handleLike, handleSave, router],
  );

  const keyExtractor = useCallback(
    (item: FeedRow) => (item.kind === 'sponsored' ? `ad-${item.slot.id}` : item.post.id),
    [],
  );

  const handleEndReached = useCallback(() => {
    if (hasNextPage) void fetchNextPage();
  }, [hasNextPage, fetchNextPage]);

  const asyncStatus = isLoading ? 'loading' : isError ? 'error' : posts.length === 0 ? 'empty' : 'ready';

  const chrome = (
    <>
      <FeedTopBar
        query={query}
        onChangeQuery={setQuery}
        onOpenAdvancedSearch={openAdvancedSearch}
        onNotifications={openNotifications}
        unreadCount={unreadNotifications}
      />
      <FeedFilterRail selected={discipline} onSelect={setDiscipline} />
    </>
  );

  return (
    <Screen edges={['top']} style={styles.screen}>
      {chrome}
      <AsyncScreenBody
        status={asyncStatus}
        loading={<LoadingSkeleton variant="list" />}
        error={
          <EmptyState
            iconName={TabIcons.feed}
            title={ASYNC_COPY.errorTitle}
            description={FEED_STATES.errorDescription}
            actionLabel={ASYNC_COPY.retryLabel}
            onAction={() => refetch()}
          />
        }
        empty={
          <EmptyState
            iconName={TabIcons.feed}
            title={isFiltering ? FEED_STATES.emptyFilteredTitle : FEED_STATES.emptyTitle}
            description={
              isFiltering ? FEED_STATES.emptyFilteredDescription : FEED_STATES.emptyDescription
            }
            actionLabel={isFiltering ? FEED_STATES.clearFiltersLabel : NAV.publishWork}
            onAction={() => {
              if (isFiltering) {
                setQuery('');
                setDiscipline('Todos');
              } else {
                router.push('/create');
              }
            }}
          />
        }
      >
        <FlatList
          data={rows}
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
          {...FEED_LIST_PERFORMANCE_PROPS}
        />
      </AsyncScreenBody>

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
      paddingVertical: layout.space.xs,
    },
    list: {
      paddingHorizontal: layout.space.lg,
      gap: layout.space.lg,
      paddingBottom: layout.space['2xl'],
    },
  });
}
