import React, { useMemo, useCallback, useEffect, useRef } from 'react';
import { View, Image } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { impactAsync, Haptics } from '@shared/utils/haptics';
import { useExperience } from '@shared/hooks/useExperience';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ArtistSwipeCardProps } from './artistSwipeCardShared';
import { SWIPE_CARD_WIDTH } from './artistSwipeCardShared';
import { createDiscoverCardMediaStyles } from '@design-system/patterns';
import { ArtistSwipeCardBody } from './ArtistSwipeCardBody';

const SWIPE_THRESHOLD = SWIPE_CARD_WIDTH * 0.22;

function ArtistSwipeCardInner({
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
  const mediaStyles = useMemo(() => createDiscoverCardMediaStyles(theme), [theme]);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const videoRef = useRef<Video>(null);

  const artworkUri = card.coverUrl ?? card.avatarUrl ?? undefined;
  const hasVideo = Boolean(card.introVideoUrl);

  useEffect(() => {
    if (!hasVideo) return;
    if (isActive && autoplayVideos) {
      videoRef.current?.playAsync().catch(() => undefined);
    } else {
      videoRef.current?.pauseAsync().catch(() => undefined);
    }
  }, [isActive, card.id, hasVideo, autoplayVideos]);

  const resetCard = useCallback(() => {
    translateX.value = withSpring(0, preset.swipeSpring);
    translateY.value = withSpring(0, preset.swipeSpring);
  }, [translateX, translateY, preset.swipeSpring]);

  const triggerHaptic = useCallback((type: 'like' | 'interest') => {
    impactAsync(
      type === 'like' ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light,
    );
  }, []);

  const commitSwipeRight = useCallback(() => {
    triggerHaptic('like');
    onSwipeRight();
    resetCard();
  }, [onSwipeRight, resetCard, triggerHaptic]);

  const commitSwipeLeft = useCallback(() => {
    triggerHaptic('interest');
    onSwipeLeft();
    resetCard();
  }, [onSwipeLeft, resetCard, triggerHaptic]);

  const pan = Gesture.Pan()
    .activeOffsetX([-12, 12])
    .failOffsetY([-20, 20])
    .onUpdate((e) => {
      translateX.value = e.translationX;
      translateY.value = e.translationY * 0.04;
    })
    .onEnd((e) => {
      if (e.translationX > SWIPE_THRESHOLD) {
        runOnJS(commitSwipeRight)();
      } else if (e.translationX < -SWIPE_THRESHOLD) {
        runOnJS(commitSwipeLeft)();
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  const cardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-SWIPE_CARD_WIDTH, 0, SWIPE_CARD_WIDTH],
      [-1.2, 0, 1.2],
    );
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
    <Video
      ref={videoRef}
      source={{ uri: card.introVideoUrl! }}
      style={mediaStyles.media}
      resizeMode={ResizeMode.COVER}
      isLooping
      isMuted
      shouldPlay={isActive && autoplayVideos}
    />
  ) : artworkUri ? (
    <Image source={{ uri: artworkUri }} style={mediaStyles.media} resizeMode="cover" />
  ) : (
    <View style={[mediaStyles.media, mediaStyles.mediaEmpty]} />
  );

  return (
    <GestureDetector gesture={pan}>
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
      />
    </GestureDetector>
  );
}

export const ArtistSwipeCard = React.memo(ArtistSwipeCardInner);

export type { ArtistSwipeCardProps } from './artistSwipeCardShared';
