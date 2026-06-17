import { Stack } from 'expo-router';
import { RequireOnboarding } from '@/components/auth/RequireAuth';

export default function OnboardingLayout() {
  return (
    <RequireOnboarding>
      <Stack screenOptions={{ headerShown: false }} />
    </RequireOnboarding>
  );
}
