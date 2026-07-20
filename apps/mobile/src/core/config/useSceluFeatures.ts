import { useMemo } from 'react';
import {
  SCELU_FEATURES,
  getEnabledSceluFeatures,
  isSceluFeatureEnabled,
} from '@core/config/features';
import type { SceluFeatureFlags } from '@creaap/types';

/**
 * Hook para consumir feature flags Scelu 2.0 en componentes.
 * Mientras un flag esté apagado, el componente debe renderizar la UI actual.
 */
export function useSceluFeatures() {
  return useMemo(
    () => ({
      features: SCELU_FEATURES,
      isEnabled: isSceluFeatureEnabled,
      enabledKeys: getEnabledSceluFeatures(),
    }),
    [],
  );
}

export type UseSceluFeaturesResult = {
  features: SceluFeatureFlags;
  isEnabled: typeof isSceluFeatureEnabled;
  enabledKeys: (keyof SceluFeatureFlags)[];
};
