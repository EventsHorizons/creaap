import { useCallback, useMemo, useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  useWindowDimensions,
  Platform,
  ScrollView,
  Text,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { DiscoverCard, ProfileSummary } from '@creaap/types';
import { NAV } from '@/content/navigationCopy';
import { ASYNC_COPY, DISCOVER_STATES } from '@/content/screenStates';
import { ArtistSwipeCard } from '@/components/discover/ArtistSwipeCard';
import { MatchModal } from '@/components/discover/MatchModal';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { AsyncScreenBody } from '@/components/ui/AsyncScreenBody';
import { Screen } from '@/components/ui/ScreenHeader';
import { IconButton } from '@/components/ui/IconButton';
import { AppIcon, TabIcons } from '@/components/icons';
import { useDiscoverQueue, useSwipe, useDiscoverImpression } from '@/hooks/useDiscover';
import { useSaveToCollection } from '@/hooks/useCollections';
import { useLikePost } from '@/hooks/useFeed';
import { useStartConversation, useRequestCollaboration } from '@/hooks/useChatActions';
import { showInteractionFeedback } from '@/stores/interactionFeedbackStore';
import { useTheme } from '@/theme/ThemeContext';
import { layout } from '@/theme';
import { pointerEventsNone, pointerEventsBoxNone } from '@/theme/pointer-events';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useRetentionHome } from '@/hooks/useRetention';
import { useTabUnreadNotifications } from '@/components/tabs/TabDataProvider';
import { RetentionHomePanel, RetentionWelcomeBanner } from '@/components/retention/RetentionHomePanel';
import { DiscoverSwipeHint } from '@/components/discover/DiscoverSwipeHint';
import { shareContent } from '@/utils/shareContent';
import { useSettingsPreferencesStore } from '@/stores/settingsPreferencesStore';
import { useTabFocused } from '@/hooks/useTabFocused';
import { getDiscoverIndex, setDiscoverIndex } from '@/stores/discoverSessionStore';

export default function DiscoverScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { height: windowHeight } = useWindowDimensions();
  const pageHeight = windowHeight - insets.top - tabBarHeight;
  const screenStyles = useMemo(() => createStyles(theme, insets.top), [theme, insets.top]);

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

  const floatingSearch = (
    <View style={[screenStyles.topOverlay, pointerEventsBoxNone]}>
      {retentionHome && retentionHome.checkIn.streak > 1 ? (
        <View style={screenStyles.streakPill}>
          <AppIcon name={TabIcons.sparkles} size={12} color="#F6F2EC" />
          <Text style={screenStyles.streakText}>{retentionHome.checkIn.streak}</Text>
        </View>
      ) : null}
      <View style={screenStyles.topOverlayActions}>
        <IconButton
          onPress={() => router.push('/(tabs)/notifications')}
          accessibilityLabel="Notificaciones"
          style={screenStyles.topOverlayButton}
        >
          <AppIcon name="bell" size={17} color="#F6F2EC" />
          {unreadNotifications > 0 ? <View style={screenStyles.notifDot} /> : null}
        </IconButton>
        <IconButton
          onPress={() => router.push('/search')}
          accessibilityLabel="Buscar"
          style={screenStyles.topOverlayButton}
        >
          <AppIcon name={TabIcons.search} size={17} color="#F6F2EC" />
        </IconButton>
      </View>
    </View>
  );

  const asyncStatus =
    isLoading ? 'loading' : isError ? 'error' : cards.length === 0 ? 'empty' : 'ready';

  return (
    <AsyncScreenBody
      status={asyncStatus}
      loading={
        <Screen edges={['top']} style={screenStyles.screen}>
          {floatingSearch}
          <LoadingSkeleton variant="card" />
        </Screen>
      }
      error={
        <Screen edges={['top']} style={screenStyles.screen}>
          {floatingSearch}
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
          {floatingSearch}
          <ScrollView contentContainerStyle={screenStyles.emptyScroll}>
            {retentionHome ? (
              <>
                <RetentionWelcomeBanner home={retentionHome} compact />
                <RetentionHomePanel home={retentionHome} showWelcome={false} />
              </>
            ) : null}
            <EmptyState
              variant="empty"
              iconName={TabIcons.discover}
              title={DISCOVER_STATES.emptyTitle}
              description={DISCOVER_STATES.emptyDescription}
              actionLabel={NAV.goFeed}
              onAction={() => router.push('/(tabs)/feed')}
            />
          </ScrollView>
        </Screen>
      }
    >
    <Screen edges={['top']} style={screenStyles.screen}>
      {floatingSearch}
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

function createStyles(theme: import('@/theme/palettes').SemanticTheme, topInset: number) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      paddingBottom: 0,
      backgroundColor: theme.background,
    },
    searchFab: {
      position: 'absolute',
      top: topInset + layout.space.sm,
      right: layout.space.md,
      zIndex: 20,
    },
    topOverlay: {
      position: 'absolute',
      top: topInset + layout.space.sm,
      left: layout.space.md,
      right: layout.space.md,
      zIndex: 20,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    topOverlayActions: {
      flexDirection: 'row',
      gap: layout.space.sm,
      marginLeft: 'auto',
    },
    streakPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 999,
      backgroundColor: 'rgba(255, 255, 255, 0.08)',
    },
    streakText: {
      color: '#F6F2EC',
      fontSize: 12,
      fontWeight: '600',
    },
    notifDot: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 7,
      height: 7,
      borderRadius: 4,
      backgroundColor: '#E8A598',
    },
    welcomeOverlay: {
      position: 'absolute',
      top: topInset + 52,
      left: 0,
      right: 0,
      zIndex: 15,
    },
    emptyScroll: {
      paddingTop: layout.space['2xl'],
      paddingBottom: layout.space['2xl'],
    },
    topOverlayButton: {
      backgroundColor: 'rgba(255, 255, 255, 0.08)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.14)',
    },
  });
}
