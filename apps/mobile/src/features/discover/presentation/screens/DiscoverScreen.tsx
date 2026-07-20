import { useCallback, useMemo, useState, useRef, useEffect } from 'react';
import { View, FlatList, useWindowDimensions, Platform } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { DiscoverCard, ProfileSummary } from '@creaap/types';
import { ASYNC_COPY, DISCOVER_STATES } from '@/content/screenStates';
import { ArtistSwipeCard } from '../components/ArtistSwipeCard';
import { MatchModal } from '../components/MatchModal';
import { DiscoverSwipeHint } from '../components/DiscoverSwipeHint';
import { DiscoverTopOverlay } from '../components/DiscoverTopOverlay';
import { DiscoverEmptyFeedContent } from '../components/DiscoverEmptyFeedContent';
import { LoadingSkeleton } from '@design-system/components/LoadingSkeleton';
import { EmptyState } from '@design-system/components/EmptyState';
import { AsyncScreenBody } from '@design-system/components/AsyncScreenBody';
import { Screen } from '@design-system/components/ScreenHeader';
import { TabIcons } from '@design-system/icons';
import {
  useDiscoverQueue,
  useSwipe,
  useDiscoverImpression,
} from '../../infrastructure/queries/use-discover';
import { useSaveToCollection } from '@features/library/infrastructure/queries/useCollections';
import { useLikePost } from '@features/feed/infrastructure/queries/useFeed';
import { useStartConversation, useRequestCollaboration } from '@features/connect/infrastructure/queries/useChatActions';
import { showInteractionFeedback } from '@shared/feedback/interactionFeedbackStore';
import { useTheme } from '@design-system/theme/ThemeContext';
import { pointerEventsNone } from '@design-system/theme/pointer-events';
import { createDiscoverScreenStyles } from './discoverScreenStyles';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useRetentionHome } from '@features/retention/infrastructure/queries/useRetention';
import { useTabUnreadNotifications } from '@core/providers/TabDataProvider';
import { RetentionWelcomeBanner } from '@features/retention/presentation/components/RetentionHomePanel';
import { shareContent } from '@shared/utils/shareContent';
import { useSettingsPreferencesStore } from '@features/settings/infrastructure/state/settingsPreferencesStore';
import { useTabFocused } from '@shared/hooks/useTabFocused';
import { getDiscoverIndex, setDiscoverIndex } from '../../infrastructure/state/discover-session.store';

export default function DiscoverScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { height: windowHeight } = useWindowDimensions();
  const pageHeight = windowHeight - insets.top - tabBarHeight;
  const screenStyles = useMemo(() => createDiscoverScreenStyles(theme, insets.top), [theme, insets.top]);

  const isFocused = useTabFocused();
  const { data, isLoading, refetch, isError } = useDiscoverQueue();
  const { data: retentionHome } = useRetentionHome(isFocused);
  const unreadNotifications = useTabUnreadNotifications();
  const hintSeen = useSettingsPreferencesStore((s) => s.discoverSwipeHintSeen);
  const setHintSeen = useSettingsPreferencesStore((s) => s.setDiscoverSwipeHintSeen);

  const swipeMutation = useSwipe();
  const impressionMutation = useDiscoverImpression();
  const saveToCollection = useSaveToCollection();
  const likePost = useLikePost();
  const startConversation = useStartConversation();
  const requestCollaboration = useRequestCollaboration();
  const [index, setIndex] = useState(() => getDiscoverIndex());
  const indexRef = useRef(index);
  indexRef.current = index;
  const [matchUser, setMatchUser] = useState<ProfileSummary | null>(null);
  const [showMatch, setShowMatch] = useState(false);
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set());
  const [likedPostIds, setLikedPostIds] = useState<Set<string>>(() => new Set());
  const listRef = useRef<FlatList<DiscoverCard>>(null);
  const cardsRef = useRef<DiscoverCard[]>([]);
  const activeCardRef = useRef<DiscoverCard | null>(null);
  const viewStartedAtRef = useRef(Date.now());

  const cards = data?.data ?? [];
  cardsRef.current = cards;
  const queueMetaRef = useRef({ hasMore: false, prefetchAt: 0 });

  useEffect(() => {
    queueMetaRef.current.hasMore = data?.hasMore ?? false;
  }, [data?.hasMore]);

  useEffect(() => {
    if (!cards.length) return;
    setSavedIds((prev) => {
      const next = new Set(prev);
      for (const card of cards) {
        if (card.isSaved) next.add(card.profileId);
      }
      return next;
    });
    setLikedPostIds((prev) => {
      const next = new Set(prev);
      for (const card of cards) {
        if (card.featuredPostId && card.isPostLiked) next.add(card.featuredPostId);
      }
      return next;
    });
  }, [cards]);

  const flushImpression = useCallback(
    (card: DiscoverCard | null, startedAt: number) => {
      if (!card) return;
      const dwellMs = Date.now() - startedAt;
      if (dwellMs >= 800) {
        impressionMutation.mutate({ profileId: card.profileId, dwellMs });
      }
    },
    [impressionMutation],
  );

  const getActiveDwellMs = useCallback(() => Date.now() - viewStartedAtRef.current, []);

  useFocusEffect(
    useCallback(() => {
      const saved = Math.min(getDiscoverIndex(), Math.max(cardsRef.current.length - 1, 0));
      setIndex(saved);
      activeCardRef.current = cardsRef.current[saved] ?? cardsRef.current[0] ?? null;
      viewStartedAtRef.current = Date.now();
      if (saved > 0 && cardsRef.current.length > saved) {
        requestAnimationFrame(() => {
          listRef.current?.scrollToIndex({ index: saved, animated: false });
        });
      }

      return () => {
        flushImpression(activeCardRef.current, viewStartedAtRef.current);
        setDiscoverIndex(indexRef.current);
      };
    }, [flushImpression]),
  );

  useEffect(() => {
    if (cards[0] && !activeCardRef.current) {
      activeCardRef.current = cards[0];
      viewStartedAtRef.current = Date.now();
    }
  }, [cards]);

  const registerSwipe = useCallback(
    async (card: DiscoverCard, direction: 'RIGHT_PROFILE_LIKE' | 'LEFT_CONTENT_INTEREST') => {
      const dwellMs = getActiveDwellMs();
      flushImpression(card, viewStartedAtRef.current);
      // Haptic lo dispara ArtistSwipeCard al confirmar el gesto (evitar doble feedback).
      try {
        const result = await swipeMutation.mutateAsync({
          targetId: card.profileId,
          targetType: 'PROFILE',
          direction,
          dwellMs,
        });
        if (result.isMatch) {
          setMatchUser({
            id: card.profileId,
            userId: card.userId,
            username: card.username,
            displayName: card.displayName,
            bio: card.bio,
            location: card.location,
            avatarUrl: card.avatarUrl,
            coverUrl: card.coverUrl,
            introVideoUrl: card.introVideoUrl,
            disciplines: card.disciplines,
            skills: [],
            reputationScore: 0,
            reputationTier: 'EMERGING',
            isVerified: false,
          });
          setShowMatch(true);
        }
      } catch {
        showInteractionFeedback(DISCOVER_STATES.swipeError, 'neutral');
      }
    },
    [swipeMutation, flushImpression, getActiveDwellMs],
  );

  const handleLike = useCallback(
    (card: DiscoverCard) => {
      if (!card.featuredPostId) {
        showInteractionFeedback('Entra al perfil para ver su obra', 'neutral');
        return;
      }
      const postId = card.featuredPostId;
      const already = likedPostIds.has(postId);
      const nextLike = !already;
      setLikedPostIds((prev) => {
        const next = new Set(prev);
        if (nextLike) next.add(postId);
        else next.delete(postId);
        return next;
      });
      likePost.mutate(
        { postId, like: nextLike },
        {
          onError: () => {
            setLikedPostIds((prev) => {
              const next = new Set(prev);
              if (already) next.add(postId);
              else next.delete(postId);
              return next;
            });
          },
        },
      );
    },
    [likedPostIds, likePost],
  );

  const handleSave = useCallback(
    (card: DiscoverCard) => {
      const already = savedIds.has(card.profileId);
      const nextSave = !already;
      setSavedIds((prev) => {
        const next = new Set(prev);
        if (nextSave) next.add(card.profileId);
        else next.delete(card.profileId);
        return next;
      });
      saveToCollection.mutate(
        {
          profileId: card.profileId,
          mediaUrl: card.coverUrl ?? card.avatarUrl ?? undefined,
          save: nextSave,
        },
        {
          onError: () => {
            setSavedIds((prev) => {
              const next = new Set(prev);
              if (already) next.add(card.profileId);
              else next.delete(card.profileId);
              return next;
            });
          },
        },
      );
    },
    [savedIds, saveToCollection],
  );

  const handleShare = useCallback(async (card: DiscoverCard) => {
    const discipline = card.disciplines[0] ?? 'creativo';
    await shareContent({
      title: `${card.displayName} · ${discipline} en Creaap`,
      url: `https://creaap.app/profile/${card.username}`,
    });
  }, []);

  const getCardActionLoading = useCallback(
    (card: DiscoverCard) => ({
      like:
        likePost.isPending && likePost.variables?.postId === card.featuredPostId,
      save:
        saveToCollection.isPending && saveToCollection.variables?.profileId === card.profileId,
    }),
    [likePost.isPending, likePost.variables, saveToCollection.isPending, saveToCollection.variables],
  );

  const handleMatchMessage = () => {
    if (!matchUser?.userId) {
      showInteractionFeedback(DISCOVER_STATES.matchChatUnavailable, 'neutral');
      setShowMatch(false);
      return;
    }
    setShowMatch(false);
    startConversation.mutate({
      otherUserId: matchUser.userId,
      displayName: matchUser.displayName,
    });
  };

  const handleMatchCollaborate = () => {
    if (!matchUser?.userId) {
      showInteractionFeedback(DISCOVER_STATES.matchCollabUnavailable, 'neutral');
      setShowMatch(false);
      return;
    }
    setShowMatch(false);
    requestCollaboration.mutate(matchUser.userId);
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: { index: number | null }[] }) => {
      const idx = viewableItems[0]?.index;
      if (idx == null) return;

      const nextCard = cardsRef.current[idx] ?? null;
      const prevCard = activeCardRef.current;
      if (prevCard && nextCard && prevCard.profileId !== nextCard.profileId) {
        const startedAt = viewStartedAtRef.current;
        const dwellMs = Date.now() - startedAt;
        if (dwellMs >= 800) {
          impressionMutation.mutate({ profileId: prevCard.profileId, dwellMs });
        }
      }

      if (nextCard) {
        activeCardRef.current = nextCard;
        viewStartedAtRef.current = Date.now();
      }

      setIndex(idx);
      setDiscoverIndex(idx);
      indexRef.current = idx;
      if (idx >= cardsRef.current.length - 2 && queueMetaRef.current.hasMore) {
        const now = Date.now();
        if (now - queueMetaRef.current.prefetchAt > 8_000) {
          queueMetaRef.current.prefetchAt = now;
          refetch();
        }
      }
    },
  ).current;

  const topOverlay = (
    <DiscoverTopOverlay
      styles={screenStyles}
      streak={retentionHome?.checkIn.streak}
      unreadNotifications={unreadNotifications}
      onNotifications={() => router.push('/(tabs)/notifications')}
      onSearch={() => router.push('/search')}
    />
  );

  const asyncStatus =
    isLoading ? 'loading' : isError ? 'error' : cards.length === 0 ? 'empty' : 'ready';

  return (
    <AsyncScreenBody
      status={asyncStatus}
      loading={
        <Screen edges={['top']} style={screenStyles.screen}>
          {topOverlay}
          <LoadingSkeleton variant="card" />
        </Screen>
      }
      error={
        <Screen edges={['top']} style={screenStyles.screen}>
          {topOverlay}
          <EmptyState
            variant="error"
            iconName={TabIcons.discover}
            title={ASYNC_COPY.errorTitle}
            description={DISCOVER_STATES.errorDescription}
            actionLabel={ASYNC_COPY.retryLabel}
            onAction={() => refetch()}
          />
        </Screen>
      }
      empty={
        <Screen edges={['top']} style={screenStyles.screen}>
          {topOverlay}
          <DiscoverEmptyFeedContent
            styles={screenStyles}
            retentionHome={retentionHome}
            onGoFeed={() => router.push('/(tabs)/feed')}
          />
        </Screen>
      }
    >
    <Screen edges={['top']} style={screenStyles.screen}>
      {topOverlay}
      {retentionHome?.checkIn.welcomeMessage ? (
        <View style={[screenStyles.welcomeOverlay, pointerEventsNone]}>
          <RetentionWelcomeBanner home={retentionHome} compact />
        </View>
      ) : null}

      {!hintSeen && cards.length > 0 ? (
        <DiscoverSwipeHint onDismiss={() => setHintSeen(true)} />
      ) : null}

      <FlatList
        ref={listRef}
        data={cards}
        keyExtractor={(item) => item.id}
        pagingEnabled
        snapToInterval={pageHeight}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 72 }}
        maxToRenderPerBatch={1}
        windowSize={2}
        removeClippedSubviews={Platform.OS !== 'web'}
        getItemLayout={(_, itemIndex) => ({
          length: pageHeight,
          offset: pageHeight * itemIndex,
          index: itemIndex,
        })}
        onScrollToIndexFailed={(info) => {
          listRef.current?.scrollToOffset({
            offset: info.averageItemLength * info.index,
            animated: true,
          });
        }}
        renderItem={({ item, index: itemIndex }) => (
          <View style={{ height: pageHeight }}>
            <ArtistSwipeCard
              card={item}
              isActive={itemIndex === index}
              onSwipeRight={() => registerSwipe(item, 'RIGHT_PROFILE_LIKE')}
              onSwipeLeft={() => registerSwipe(item, 'LEFT_CONTENT_INTEREST')}
              onTap={() => router.push(`/profile/${item.username}`)}
              onLongPress={() => router.push(`/profile/${item.username}`)}
              onLike={() => handleLike(item)}
              onSave={() => handleSave(item)}
              onShare={() => handleShare(item)}
              isSaved={savedIds.has(item.profileId)}
              isLiked={item.featuredPostId ? likedPostIds.has(item.featuredPostId) : false}
              actionLoading={getCardActionLoading(item)}
            />
          </View>
        )}
      />

      <MatchModal
        visible={showMatch}
        matchedUser={matchUser}
        onClose={() => setShowMatch(false)}
        onMessage={handleMatchMessage}
        onCollaborate={handleMatchCollaborate}
      />
    </Screen>
    </AsyncScreenBody>
  );
}
