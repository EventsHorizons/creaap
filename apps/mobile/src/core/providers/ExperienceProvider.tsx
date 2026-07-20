import React, { useEffect } from 'react';
import { ReduceMotion, ReducedMotionConfig } from 'react-native-reanimated';
import { IconoirProvider } from 'iconoir-react-native';
import { useExperience } from '@shared/hooks/useExperience';
import { useSettingsPreferencesStore } from '@features/settings/infrastructure/state/settingsPreferencesStore';
import { InteractionFeedbackOverlay } from '@design-system/components/InteractionFeedbackOverlay';
import { ICON_STROKE } from '@design-system/components/icon-system';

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
