import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { Screen, ScreenHeader } from '@/components/ui/ScreenHeader';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { apiFetch } from '@/services/api';
import { getSafeErrorMessage } from '@/utils/safeError';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [devToken, setDevToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');
    setMessage('');
    setDevToken('');
    if (!email.trim().includes('@')) {
      setError('Introduce un email válido');
      return;
    }
    setLoading(true);
    try {
      const res = await apiFetch<{ message: string; devResetToken?: string }>(
        '/auth/forgot-password',
        { method: 'POST', body: JSON.stringify({ email: email.trim() }) },
        false,
      );
      setMessage(res.message);
      if (res.devResetToken) {
        setDevToken(res.devResetToken);
      }
    } catch (e) {
      setError(getSafeErrorMessage(e, 'No se pudo procesar la solicitud'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <ScreenHeader
            title="Recuperar contraseña"
            subtitle="Te enviaremos un enlace si el email está registrado"
            showBack
            backFallback="/(auth)/login"
            large
          />
          <View style={styles.form}>
            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            {message ? <Text style={styles.message}>{message}</Text> : null}
            {devToken ? (
              <Button
                title="Continuar con enlace de prueba"
                variant="secondary"
                onPress={() =>
                  router.push(`/(auth)/reset-password?token=${encodeURIComponent(devToken)}` as Href)
                }
              />
            ) : null}
            <Button title="Enviar enlace" onPress={handleSubmit} loading={loading} variant="dark" />
            <Button title="Volver al login" variant="ghost" onPress={() => router.push('/(auth)/login')} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    flex: { flex: 1 },
    content: { padding: spacing.xl, gap: spacing.lg },
    form: { gap: spacing.md, marginTop: spacing.lg },
    error: { ...typography.caption, color: colors.semantic.error },
    message: { ...typography.body, color: colors.text.secondary },
  });
}
