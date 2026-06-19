import React, { useEffect } from 'react';
import { ReduceMotion, ReducedMotionConfig } from 'react-native-reanimated';
import { useExperience } from '@/hooks/useExperience';
import { useSettingsPreferencesStore } from '@/stores/settingsPreferencesStore';

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const hydrate = useSettingsPreferencesStore((s) => s.hydrate);
  const { reanimatedMode } = useExperience();

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <>
      {reanimatedMode !== ReduceMotion.System ? (
        <ReducedMotionConfig mode={reanimatedMode} />
      ) : null}
      {children}
    </>
  );
}
