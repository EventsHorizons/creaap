import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolate,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { impactAsync, Haptics } from '@/utils/haptics';
import { LinearGradient } from 'expo-linear-gradient';
import type { DiscoverCard } from '@creaap/types';
import { SkillTags } from '@/components/ui/SkillTags';
import { radius, spacing, typography, shadow, fonts } from '@/theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;

interface CreativeProfileCardProps {
  card: DiscoverCard;
  isActive: boolean;
  onSwipeRight: () => void;
  onSwipeLeft: () => void;
  onTap: () => void;
  onLongPress: () => void;
}

export function CreativeProfileCard({
  card,
  isActive,
  onSwipeRight,
  onSwipeLeft,
  onTap,
  onLongPress,
}: CreativeProfileCardProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const videoRef = useRef<Video>(null);

  useEffect(() => {
    if (isActive) {
      videoRef.current?.playAsync().catch(() => undefined);
    } else {
      videoRef.current?.pauseAsync().catch(() => undefined);
    }
  }, [isActive, card.id]);

  const triggerHaptic = (type: 'like' | 'interest') => {
    impactAsync(
      type === 'like' ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light,
    );
  };

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
      translateY.value = e.translationY * 0.15;
    })
    .onEnd((e) => {
      if (e.translationX > SWIPE_THRESHOLD) {
        translateX.value = withSpring(SCREEN_WIDTH * 1.2, {}, () => {
          runOnJS(triggerHaptic)('like');
          runOnJS(onSwipeRight)();
        });
      } else if (e.translationX < -SWIPE_THRESHOLD) {
        translateX.value = withSpring(-SCREEN_WIDTH * 1.2, {}, () => {
          runOnJS(triggerHaptic)('interest');
          runOnJS(onSwipeLeft)();
        });
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  const tap = Gesture.Tap().onEnd(() => {
    runOnJS(onTap)();
  });

  const longPress = Gesture.LongPress()
    .minDuration(400)
    .onStart(() => {
      runOnJS(impactAsync)(Haptics.ImpactFeedbackStyle.Heavy);
      runOnJS(onLongPress)();
    });

  const composed = Gesture.Simultaneous(pan, Gesture.Exclusive(longPress, tap));

  const cardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(translateX.value, [-SCREEN_WIDTH, 0, SCREEN_WIDTH], [-6, 0, 6]);
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  const likeOverlay = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [0, SWIPE_THRESHOLD], [0, 1]),
  }));

  const interestOverlay = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-SWIPE_THRESHOLD, 0], [1, 0]),
  }));

  const hasVideo = !!card.introVideoUrl;

  return (
    <GestureDetector gesture={composed}>
      <Animated.View style={[styles.card, cardStyle]}>
        {hasVideo ? (
          <Video
            ref={videoRef}
            source={{ uri: card.introVideoUrl! }}
            style={styles.media}
            resizeMode={ResizeMode.COVER}
            isLooping
            isMuted
            shouldPlay={isActive}
          />
        ) : (
          <ImageBackground
            source={{ uri: card.coverUrl ?? card.avatarUrl ?? undefined }}
            style={styles.media}
            imageStyle={styles.mediaImage}
          >
            <View style={[styles.media, styles.mediaFallback]} />
          </ImageBackground>
        )}

        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.gradient} />

        <Animated.View style={[styles.overlayBadge, styles.likeBadge, likeOverlay]}>
          <Text style={styles.overlayText}>Me gusta</Text>
        </Animated.View>
        <Animated.View style={[styles.overlayBadge, styles.interestBadge, interestOverlay]}>
          <Text style={styles.overlayText}>Me inspira</Text>
        </Animated.View>

        <View style={styles.content}>
          <View style={styles.headerRow}>
            {card.avatarUrl ? (
              <Image source={{ uri: card.avatarUrl }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarPlaceholder]} />
            )}
            <View style={styles.headerText}>
              <Text style={styles.name}>{card.displayName}</Text>
              <Text style={styles.meta}>
                {card.disciplines[0] ?? 'Creativo'}
                {card.location ? ` · ${card.location}` : ''}
              </Text>
            </View>
          </View>

          {card.bio ? (
            <Text style={styles.bio} numberOfLines={2}>
              {card.bio}
            </Text>
          ) : null}

          <SkillTags tags={card.tags.length ? card.tags : card.disciplines} inverted />
        </View>
      </Animated.View>
    </GestureDetector>
  );
}

const CARD_HEIGHT = SCREEN_HEIGHT * 0.78;

const styles = StyleSheet.create({
  card: {
    width: SCREEN_WIDTH - spacing.xl * 2,
    height: CARD_HEIGHT,
    alignSelf: 'center',
    borderRadius: radius['2xl'],
    overflow: 'hidden',
    backgroundColor: '#0A0A0A',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    ...shadow.card,
  },
  media: { ...StyleSheet.absoluteFillObject },
  mediaImage: { borderRadius: radius['2xl'] },
  mediaFallback: { backgroundColor: '#0A0A0A' },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '55%',
  },
  overlayBadge: {
    position: 'absolute',
    top: 40,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1.5,
  },
  likeBadge: {
    right: spacing.xl,
    borderColor: 'rgba(255,255,255,0.85)',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  interestBadge: {
    left: spacing.xl,
    borderColor: 'rgba(255,255,255,0.85)',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  overlayText: {
    ...typography.label,
    fontFamily: fonts.semiBold,
    color: '#FFFFFF',
  },
  content: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.xl,
    gap: spacing.sm,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: '#fff' },
  avatarPlaceholder: { backgroundColor: 'rgba(255,255,255,0.12)' },
  headerText: { flex: 1 },
  name: { ...typography.h2, color: '#FFFFFF', fontSize: 22 },
  meta: { ...typography.caption, color: 'rgba(255,255,255,0.75)' },
  bio: { ...typography.body, color: 'rgba(255,255,255,0.85)', fontSize: 14 },
});
