import React, { useEffect } from 'react';
import { ReducedMotionConfig } from 'react-native-reanimated';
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
      <ReducedMotionConfig mode={reanimatedMode} />
      {children}
    </>
  );
}
