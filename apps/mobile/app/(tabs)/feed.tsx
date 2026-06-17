import { useMemo, useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, RefreshControl, ActivityIndicator } from 'react-native';

import Animated, { FadeIn } from 'react-native-reanimated';

import { useRouter, type Href } from 'expo-router';

import { Screen } from '@/components/ui/ScreenHeader';

import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';

import { EmptyState } from '@/components/ui/EmptyState';

import { AppIcon, TabIcons } from '@/components/ui/Icon';

import { FeedTopBar } from '@/components/feed/FeedTopBar';

import { FeedFilterRail } from '@/components/feed/FeedFilterRail';
import type { FeedDisciplineFilter } from '@/components/feed/constants';
import { NAV } from '@/content/navigationCopy';

import { useFeed } from '@/hooks/useFeed';

import { useDebouncedValue } from '@/hooks/useDebouncedValue';

import { useNotifications } from '@/hooks/useNotifications';
import { useRetentionHome } from '@/hooks/useRetention';
import { RetentionHomePanel } from '@/components/retention/RetentionHomePanel';

import { useTheme } from '@/theme/ThemeContext';

import { spacing, typography, layout, hairlineWidth } from '@/theme';

import type { ColorPalette } from '@/theme/palettes';

import { FeedCard } from '@/components/feed/FeedCard';
import { PostCommentsSheet } from '@/components/social/PostCommentsSheet';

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
                onOpenPost={() => router.push(`/post/${item.id}` as Href)}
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

