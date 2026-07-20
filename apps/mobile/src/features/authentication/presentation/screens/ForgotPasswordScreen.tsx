import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { Input } from '@design-system/components/Input';
import { Button } from '@design-system/components/Button';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { getSafeErrorMessage } from '@shared/utils/safeError';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';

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
      setError('Introduce un email v+ílido');
      return;
    }
    setLoading(true);
    try {
      const result = await useAuthStore.getState().forgotPassword(email.trim());
      setMessage('Si el email existe, recibir+ís instrucciones para restablecer tu contrase+¦a.');
      if (result.devResetToken) {
        setDevToken(result.devResetToken);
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
            title="Recuperar contrase+¦a"
            subtitle="Te enviaremos un enlace a tu correo si la cuenta existe"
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
            <Button title="Enviar enlace" onPress={handleSubmit} loading={loading} variant="primary" />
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
    content: { padding: layout.space.xl, gap: layout.space.lg },
    form: { gap: layout.space.md, marginTop: layout.space.lg },
    error: { ...typography.caption, color: colors.semantic.error },
    message: { ...typography.body, color: colors.text.secondary },
  });
}
