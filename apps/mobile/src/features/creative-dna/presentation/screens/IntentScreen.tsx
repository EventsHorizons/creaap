import { IntentCalibrateFlow } from '@features/creative-dna/presentation/components/IntentCalibrateFlow';
import { isSceluFeatureEnabled } from '@core/config/features';
import { Redirect } from 'expo-router';

/** Wizard CreativeDNA ΓÇö requiere flag extendedOnboardingIntent. */
export default function IntentOnboardingScreen() {
  if (!isSceluFeatureEnabled('extendedOnboardingIntent')) {
    return <Redirect href="/(onboarding)" />;
  }
  return <IntentCalibrateFlow />;
}
