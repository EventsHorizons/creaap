import { useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import { ReduceMotion } from 'react-native-reanimated';
import { useSettingsPreferencesStore } from '@features/settings/infrastructure/state/settingsPreferencesStore';
import {
  getMotionPreset,
  isReducedMotion,
  type AnimationSpeed,
  type MotionSpeedPreset,
} from '@design-system/theme/motion-system';

function readSystemReducedMotion(): boolean {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
}

export interface ExperienceContextValue {
  animationSpeed: AnimationSpeed;
  autoplayVideos: boolean;
  hapticsEnabled: boolean;
  systemReducedMotion: boolean;
  reduceMotion: boolean;
  preset: MotionSpeedPreset;
  reanimatedMode: ReduceMotion;
  setAnimationSpeed: (speed: AnimationSpeed) => void;
  setAutoplayVideos: (value: boolean) => void;
  setHapticsEnabled: (value: boolean) => void;
}

export function useExperience(): ExperienceContextValue {
  const animationSpeed = useSettingsPreferencesStore((s) => s.animationSpeed);
  const autoplayVideos = useSettingsPreferencesStore((s) => s.autoplayVideos);
  const hapticsEnabled = useSettingsPreferencesStore((s) => s.hapticsEnabled);
  const setAnimationSpeed = useSettingsPreferencesStore((s) => s.setAnimationSpeed);
  const setAutoplayVideos = useSettingsPreferencesStore((s) => s.setAutoplayVideos);
  const setHapticsEnabled = useSettingsPreferencesStore((s) => s.setHapticsEnabled);

  const [systemReducedMotion, setSystemReducedMotion] = useState(readSystemReducedMotion);

  useEffect(() => {
    if (Platform.OS === 'web') {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      const handler = () => setSystemReducedMotion(mq.matches);
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }

    AccessibilityInfo.isReduceMotionEnabled()
      .then(setSystemReducedMotion)
      .catch(() => undefined);

    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setSystemReducedMotion);
    return () => sub.remove();
  }, []);

  return useMemo(() => {
    const reduceMotion = isReducedMotion(animationSpeed, systemReducedMotion);
    const preset = getMotionPreset(reduceMotion ? 'calm' : animationSpeed);

    const reanimatedMode =
      reduceMotion
        ? ReduceMotion.Always
        : animationSpeed === 'fast'
          ? ReduceMotion.Never
          : ReduceMotion.System;

    return {
      animationSpeed,
      autoplayVideos,
      hapticsEnabled,
      systemReducedMotion,
      reduceMotion,
      preset,
      reanimatedMode,
      setAnimationSpeed,
      setAutoplayVideos,
      setHapticsEnabled,
    };
  }, [
    animationSpeed,
    autoplayVideos,
    hapticsEnabled,
    systemReducedMotion,
    setAnimationSpeed,
    setAutoplayVideos,
    setHapticsEnabled,
  ]);
}
