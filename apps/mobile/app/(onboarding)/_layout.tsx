import { Stack } from 'expo-router';
import { RequireOnboarding } from '@features/authentication/presentation/components/RequireAuth';

export default function OnboardingLayout() {
  return (
    <RequireOnboarding>
      <Stack screenOptions={{ headerShown: false }} />
    </RequireOnboarding>
  );
}
