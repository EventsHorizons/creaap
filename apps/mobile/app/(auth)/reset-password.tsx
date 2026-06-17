import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen, ScreenHeader } from '@/components/ui/ScreenHeader';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { apiFetch } from '@/services/api';
import { getSafeErrorMessage } from '@/utils/safeError';

export default function ResetPasswordScreen() {
  const router = useRouter();
  const { token } = useLocalSearchParams<{ token?: string }>();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = async () => {
    setError('');
    if (!token) {
      setError('Enlace inválido');
      return;
    }
    if (password.length < 8) {
      setError('La contraseña necesita al menos 8 caracteres');
      return;
    }
    if (password !== confirm) {
      setError('Las contraseñas no coinciden');
      return;
    }
    setLoading(true);
    try {
      await apiFetch('/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token, password }),
      }, false);
      setDone(true);
    } catch (e) {
      setError(getSafeErrorMessage(e, 'No se pudo restablecer la contraseña'));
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
            title="Nueva contraseña"
            subtitle={done ? 'Listo — ya puedes entrar' : 'Elige una contraseña segura'}
            showBack
            backFallback="/(auth)/login"
            large
          />
          {done ? (
            <Button title="Ir al login" variant="dark" onPress={() => router.replace('/(auth)/login')} />
          ) : (
            <View style={styles.form}>
              <Input
                label="Nueva contraseña"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoComplete="password-new"
              />
              <Input
                label="Confirmar contraseña"
                value={confirm}
                onChangeText={setConfirm}
                secureTextEntry
                autoComplete="password-new"
              />
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <Button title="Guardar contraseña" onPress={handleSubmit} loading={loading} variant="dark" />
            </View>
          )}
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
  });
}
