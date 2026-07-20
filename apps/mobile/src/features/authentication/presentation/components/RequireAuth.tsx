import { Redirect } from 'expo-router';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { useTheme } from '@design-system/theme/ThemeContext';

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const onboardingCompleted = useAuthStore((s) => s.onboardingCompleted);
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const { colors } = useTheme();

  if (!isHydrated) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.bg.primary }]}>
        <ActivityIndicator size="large" color={colors.text.primary} />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/(auth)/welcome" />;
  }

  if (!onboardingCompleted) {
    return <Redirect href="/(onboarding)" />;
  }

  return <>{children}</>;
}

/** Redirect authenticated users away from login/register/welcome */
export function RequireGuest({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const onboardingCompleted = useAuthStore((s) => s.onboardingCompleted);
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const { colors } = useTheme();

  if (!isHydrated) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.bg.primary }]}>
        <ActivityIndicator size="large" color={colors.text.primary} />
      </View>
    );
  }

  if (user && !onboardingCompleted) {
    return <Redirect href="/(onboarding)" />;
  }

  if (user && onboardingCompleted) {
    return <Redirect href="/" />;
  }

  return <>{children}</>;
}

/** Onboarding only for authenticated users who have not completed it */
export function RequireOnboarding({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user);
  const onboardingCompleted = useAuthStore((s) => s.onboardingCompleted);
  const isHydrated = useAuthStore((s) => s.isHydrated);
  const { colors } = useTheme();

  if (!isHydrated) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.bg.primary }]}>
        <ActivityIndicator size="large" color={colors.text.primary} />
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/(auth)/welcome" />;
  }

  if (onboardingCompleted) {
    return <Redirect href="/" />;
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
