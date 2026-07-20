import 'react-native-gesture-handler';
import 'react-native-reanimated';
import { useEffect, useMemo } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Platform, StyleSheet, Text, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
} from '@expo-google-fonts/outfit';
import {
  JetBrainsMono_400Regular,
  JetBrainsMono_500Medium,
} from '@expo-google-fonts/jetbrains-mono';
import { useAuthStore, initAuthSessionHandler } from '@features/authentication/infrastructure/state/authStore';
import { preloadSupabaseAuthStatus } from '@/lib/supabase/authMode';
import { ensureSupabaseBootstrapped } from '@/lib/supabase/sessionBootstrap';
import { refreshSupabaseHostStatus } from '@/lib/supabase/client';
import { useSupabaseAuthListener } from '@features/authentication/infrastructure/queries/useSupabaseAuth';
import { useAuthDeepLink } from '@features/authentication/infrastructure/queries/useAuthDeepLink';
import { ThemeProvider, useTheme } from '@design-system/theme/ThemeContext';
import { ExperienceProvider } from '@/core/providers/ExperienceProvider';
import { ToastHost } from '@design-system/components/Toast';
import { useWebStackA11yFix } from '@shared/hooks/useWebStackA11yFix';
import React from 'react';

if (Platform.OS !== 'web') {
  SplashScreen.preventAutoHideAsync().catch(() => undefined);
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 60_000,
      gcTime: 10 * 60_000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
    },
  },
});

class RootErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#FAFAFA' }}>
          <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 12 }}>Error al cargar Creaap</Text>
          <Text style={{ fontSize: 14, color: '#555' }} selectable>
            {this.state.error.message}
          </Text>
        </View>
      );
    }
    return this.props.children;
  }
}

function RootNavigator() {
  const { colors, isDark } = useTheme();
  useWebStackA11yFix();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: { flex: 1, backgroundColor: colors.bg.primary },
        stack: { backgroundColor: colors.bg.primary },
      }),
    [colors],
  );

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, animation: 'fade', contentStyle: styles.stack }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="auth/callback" options={{ animation: 'fade' }} />
        <Stack.Screen name="auth/reset-password" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="create" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
        <Stack.Screen name="profile/[username]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="settings" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="premium" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="chat/[id]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="opportunities" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="collaborations" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="library" options={{ animation: 'slide_from_right', presentation: 'card' }} />
        <Stack.Screen name="post/[id]" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="search" options={{ animation: 'slide_from_right' }} />
        {__DEV__ ? <Stack.Screen name="storybook" options={{ animation: 'fade' }} /> : null}
      </Stack>
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  const hydrate = useAuthStore((s) => s.hydrate);
  const isHydrated = useAuthStore((s) => s.isHydrated);
  useSupabaseAuthListener();
  useAuthDeepLink();
  const [fontsLoaded, fontError] = useFonts({
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
    JetBrainsMono_400Regular,
    JetBrainsMono_500Medium,
  });

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const { reachable } = await ensureSupabaseBootstrapped();
      if (cancelled) return;
      await refreshSupabaseHostStatus();
      if (cancelled) return;
      initAuthSessionHandler();
      preloadSupabaseAuthStatus();
      await hydrate();
      if (!reachable && typeof console !== 'undefined') {
        console.warn(
          '[Creaap] Supabase Auth unreachable via API. Cleared local session. Restore/unpause the project, then reload.',
        );
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [hydrate]);

  useEffect(() => {
    if (!fontsLoaded && !fontError) return;
    SplashScreen.hideAsync().catch(() => undefined);
  }, [fontsLoaded, fontError]);

  useEffect(() => {
    if (!isHydrated) return;
    SplashScreen.hideAsync().catch(() => undefined);
  }, [isHydrated]);

  useEffect(() => {
    const ms = Platform.OS === 'web' ? 2_000 : 3_000;
    const id = setTimeout(() => {
      SplashScreen.hideAsync().catch(() => undefined);
    }, ms);
    return () => clearTimeout(id);
  }, []);

  return (
    <RootErrorBoundary>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <ExperienceProvider>
              <RootNavigator />
              <ToastHost />
            </ExperienceProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </RootErrorBoundary>
  );
}
