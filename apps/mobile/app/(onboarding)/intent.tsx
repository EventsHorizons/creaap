import { IntentCalibrateFlow } from '@/components/onboarding/IntentCalibrateFlow';
import { isSceluFeatureEnabled } from '@/config/features';
import { Redirect } from 'expo-router';

/** Wizard CreativeDNA — requiere flag extendedOnboardingIntent. */
export default function IntentOnboardingScreen() {
  if (!isSceluFeatureEnabled('extendedOnboardingIntent')) {
    return <Redirect href="/(onboarding)" />;
  }
  return <IntentCalibrateFlow />;
}
