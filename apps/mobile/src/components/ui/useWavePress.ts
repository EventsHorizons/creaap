import { useCallback } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { motion } from '@/theme';

interface WavePressLabelColors {
  idle: string;
  active: string;
  threshold?: number;
}

/** Shared wave-gradient press animation for premium buttons */
export function useWavePress(labelColors?: WavePressLabelColors) {
  const active = useSharedValue(0);

  const setActive = useCallback(
    (on: boolean) => {
      active.value = withTiming(on ? 1 : 0, {
        duration: on ? motion.normal : motion.slow,
      });
    },
    [active],
  );

  const gradientStyle = useAnimatedStyle(() => ({
    opacity: interpolate(active.value, [0, 1], [0, 1]),
    transform: [{ translateX: interpolate(active.value, [0, 1], [-48, 0]) }],
  }));

  const labelStyle = useAnimatedStyle(() => {
    if (!labelColors) return {};
    const threshold = labelColors.threshold ?? 0.35;
    return {
      color: active.value > threshold ? labelColors.active : labelColors.idle,
    };
  });

  return { active, setActive, gradientStyle, labelStyle };
}
