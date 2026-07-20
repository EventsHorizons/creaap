import { useCallback } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { MOTION_EASE, MOTION_LIFT } from '@design-system/theme/motion-system';
import { surfaceOverlay } from '@design-system/theme/tokens/surface-overlay';
import { useExperience } from '@shared/hooks/useExperience';

const easing = Easing.bezier(MOTION_EASE[0], MOTION_EASE[1], MOTION_EASE[2], MOTION_EASE[3]);

/** Scale press feedback — respects animation speed preferences. */
export function usePremiumPress(disabled?: boolean) {
  const { preset, reduceMotion } = useExperience();
  const scale = useSharedValue(1);
  const duration = preset.durationMs;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const onPressIn = useCallback(() => {
    if (disabled || reduceMotion) return;
    scale.value = withTiming(MOTION_LIFT.pressScale, {
      duration: Math.max(duration, 80),
      easing,
    });
  }, [disabled, reduceMotion, duration, scale]);

  const onPressOut = useCallback(() => {
    if (reduceMotion) {
      scale.value = 1;
      return;
    }
    scale.value = withTiming(1, { duration: Math.max(duration, 80), easing });
  }, [reduceMotion, duration, scale]);

  return { animatedStyle, onPressIn, onPressOut };
}

/** Web hover is unavailable in RN — optional reduced-motion check for press. */
export function useReducedMotion(): boolean {
  const { reduceMotion } = useExperience();
  return reduceMotion;
}

export async function isReducedMotionEnabled(): Promise<boolean> {
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return await AccessibilityInfo.isReduceMotionEnabled();
  } catch {
    return false;
  }
}

export function premiumShadow(isDark: boolean, elevated = false) {
  const opacity = elevated ? 0.16 : 0.1;
  return Platform.select({
    ios: {
      shadowColor: isDark ? surfaceOverlay.shadowColorDark : surfaceOverlay.shadowColorLight,
      shadowOffset: { width: 0, height: elevated ? 8 : 4 },
      shadowOpacity: opacity,
      shadowRadius: elevated ? 16 : 10,
    },
    android: { elevation: elevated ? 6 : 3 },
    default: {},
  });
}
