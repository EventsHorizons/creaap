import { useMemo, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { Button } from '@design-system/components/Button';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { resendConfirmationEmail } from '@/lib/supabase/auth';
import { getSafeErrorMessage } from '@shared/utils/safeError';

export default function VerifyEmailScreen() {
  const router = useRouter();
  const { email, error: linkError } = useLocalSearchParams<{ email?: string; error?: string }>();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(linkError ? decodeURIComponent(linkError) : '');
  const [loading, setLoading] = useState(false);

  const handleActivate = async () => {
    if (!email?.includes('@')) {
      setError('Email no disponible');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result = await resendConfirmationEmail(email);
      setMessage(result.message);
    } catch (e) {
      setError(getSafeErrorMessage(e, 'No se pudo activar la cuenta'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.content}>
        <ScreenHeader
          title="Activar cuenta"
          subtitle={
            email
              ? `Tu cuenta con ${email} puede entrar directo desde el login. No necesitas abrir el correo.`
              : 'Ve al login e entra con tu email y contrase+¦a.'
          }
          showBack
          backFallback="/(auth)/login"
          large
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {message ? <Text style={styles.message}>{message}</Text> : null}
        <Button title="Ir al login" onPress={() => router.replace('/(auth)/login')} variant="primary" />
        {email ? (
          <Button
            title="Activar cuenta en el servidor"
            onPress={handleActivate}
            loading={loading}
            variant="secondary"
          />
        ) : null}
      </View>
    </Screen>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    content: { flex: 1, padding: layout.space.xl, gap: layout.space.md },
    error: { ...typography.body, color: colors.semantic.error },
    message: { ...typography.body, color: colors.text.secondary },
  });
}
