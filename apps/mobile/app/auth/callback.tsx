import { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import * as Linking from 'expo-linking';
import { Screen } from '@design-system/components/ScreenHeader';
import { Button } from '@design-system/components/Button';
import { useTheme } from '@design-system/theme/ThemeContext';
import { spacing, typography } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { handleAuthCallbackUrl } from '@/lib/supabase/authCallback';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';

/** Supabase email links land here (web + deep link). */
export default function AuthCallbackScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const hydrate = useAuthStore((s) => s.hydrate);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const run = async () => {
      const url =
        Platform.OS === 'web' && typeof window !== 'undefined'
          ? window.location.href
          : await Linking.getInitialURL();

      if (!url) {
        setError('Enlace inválido');
        return;
      }

      const result = await handleAuthCallbackUrl(url);
      if (result.status === 'error') {
        setError(result.message);
        return;
      }
      if (result.status === 'recovery') {
        router.replace('/auth/reset-password');
        return;
      }
      if (result.status === 'signed_in') {
        await hydrate();
        setDone(true);
        router.replace('/');
        return;
      }
      setError('No se pudo completar la verificación');
    };

    void run();
  }, [hydrate, router]);

  return (
    <Screen edges={['top', 'bottom']} style={styles.screen}>
      {!error && !done ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.text.primary} />
          <Text style={styles.text}>Verificando tu cuenta…</Text>
        </View>
      ) : null}
      {error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
          <Button title="Ir al login" variant="primary" onPress={() => router.replace('/(auth)/login')} />
        </View>
      ) : null}
    </Screen>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    screen: { flex: 1 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.md },
    text: { ...typography.body, color: colors.text.secondary, textAlign: 'center' },
    error: { ...typography.body, color: colors.semantic.error, textAlign: 'center' },
  });
}
