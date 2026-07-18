import React, { useEffect } from 'react';
import { ReduceMotion, ReducedMotionConfig } from 'react-native-reanimated';
import { IconoirProvider } from 'iconoir-react-native';
import { useExperience } from '@/hooks/useExperience';
import { useSettingsPreferencesStore } from '@/stores/settingsPreferencesStore';
import { InteractionFeedbackOverlay } from '@/components/ui/InteractionFeedbackOverlay';
import { ICON_STROKE } from '@/components/ui/icon-system';

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const hydrate = useSettingsPreferencesStore((s) => s.hydrate);
  const { reanimatedMode } = useExperience();

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <IconoirProvider iconProps={{ strokeWidth: ICON_STROKE }}>
      {reanimatedMode !== ReduceMotion.System ? (
        <ReducedMotionConfig mode={reanimatedMode} />
      ) : null}
      {children}
      <InteractionFeedbackOverlay />
    </IconoirProvider>
  );
}
