import React, { useEffect, useRef, createElement } from 'react';
import { View, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { useWebCardGesture } from '@shared/hooks/useWebCardGesture';
import { useExperience } from '@shared/hooks/useExperience';
import { impactAsync, Haptics } from '@shared/utils/haptics';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ArtistSwipeCardProps } from './artistSwipeCardShared';
import { SWIPE_CARD_WIDTH } from './artistSwipeCardShared';
import { createDiscoverCardMediaStyles } from '@design-system/patterns';
import { ArtistSwipeCardBody } from './ArtistSwipeCardBody';

const SWIPE_THRESHOLD = SWIPE_CARD_WIDTH * 0.22;

function WebIntroVideo({ uri, isActive, autoplay }: { uri: string; isActive: boolean; autoplay: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (isActive && autoplay) {
      el.play().catch(() => undefined);
    } else {
      el.pause();
    }
  }, [isActive, uri, autoplay]);

  return createElement('video', {
    ref,
    src: uri,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
    },
    loop: true,
    muted: true,
    playsInline: true,
  });
}

/** Web discover card — pointer events only (no GestureDetector / findDOMNode). */
export function ArtistSwipeCard({
  card,
  isActive,
  onSwipeRight,
  onSwipeLeft,
  onTap,
  onLongPress,
  onLike,
  onSave,
  onShare,
  isSaved = false,
  isLiked = false,
  actionLoading,
}: ArtistSwipeCardProps) {
  const { theme } = useTheme();
  const { preset, autoplayVideos } = useExperience();
  const mediaStyles = createDiscoverCardMediaStyles(theme);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const artworkUri = card.coverUrl ?? card.avatarUrl ?? undefined;
  const hasVideo = Boolean(card.introVideoUrl);

  const resetCard = () => {
    translateX.value = withSpring(0, preset.swipeSpring);
    translateY.value = withSpring(0, preset.swipeSpring);
  };

  const triggerHaptic = (type: 'like' | 'interest') => {
    impactAsync(
      type === 'like' ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light,
    );
  };

  const commitSwipeRight = () => {
    triggerHaptic('like');
    onSwipeRight();
    resetCard();
  };

  const commitSwipeLeft = () => {
    triggerHaptic('interest');
    onSwipeLeft();
    resetCard();
  };

  const { pointerProps, pointerStyle } = useWebCardGesture({
    enabled: true,
    translateX,
    translateY,
    threshold: SWIPE_THRESHOLD,
    screenWidth: SWIPE_CARD_WIDTH,
    onSwipeRight: commitSwipeRight,
    onSwipeLeft: commitSwipeLeft,
    onTap,
    onLongPress,
    onLikeHaptic: () => triggerHaptic('like'),
    onInterestHaptic: () => triggerHaptic('interest'),
    resetAfterSwipe: true,
  });

  const cardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(translateX.value, [-SWIPE_CARD_WIDTH, 0, SWIPE_CARD_WIDTH], [-1.2, 0, 1.2]);
    return {
      transform: [
        { translateX: translateX.value * 0.35 },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  const likeEdge = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD * 0.5, SWIPE_THRESHOLD],
      [0, 0.35, 0.85],
      Extrapolation.CLAMP,
    ),
  }));

  const inspireEdge = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, -SWIPE_THRESHOLD * 0.5, 0],
      [0.85, 0.35, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const media = hasVideo ? (
    <WebIntroVideo uri={card.introVideoUrl!} isActive={isActive} autoplay={autoplayVideos} />
  ) : artworkUri ? (
    <Image source={{ uri: artworkUri }} style={mediaStyles.media} resizeMode="cover" />
  ) : (
    <View style={[mediaStyles.media, mediaStyles.mediaEmpty]} />
  );

  return (
    <ArtistSwipeCardBody
      card={card}
      onTap={onTap}
      onLongPress={onLongPress}
      onLike={onLike}
      onSave={onSave}
      onShare={onShare}
      isSaved={isSaved}
      isLiked={isLiked}
      actionLoading={actionLoading}
      media={media}
      shellStyle={cardStyle}
      likeEdgeStyle={likeEdge}
      inspireEdgeStyle={inspireEdge}
      pointerProps={pointerProps}
      pointerStyle={pointerStyle}
    />
  );
}

export type { ArtistSwipeCardProps } from './artistSwipeCardShared';
