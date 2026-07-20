import { useCallback } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { MOTION_SPEED_PRESETS } from '@design-system/theme/motion-system';
import { useExperience } from '@shared/hooks/useExperience';

interface WavePressLabelColors {
  idle: string;
  active: string;
  threshold?: number;
}

/** Shared wave-gradient press animation for premium buttons */
export function useWavePress(labelColors?: WavePressLabelColors) {
  const { animationSpeed } = useExperience();
  const preset = MOTION_SPEED_PRESETS.find((p) => p.id === animationSpeed) ?? MOTION_SPEED_PRESETS[1];
  const active = useSharedValue(0);

  const setActive = useCallback(
    (on: boolean) => {
      active.value = withTiming(on ? 1 : 0, {
        duration: on ? preset.durationMs : preset.enteringMs,
      });
    },
    [active, preset.durationMs, preset.enteringMs],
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
