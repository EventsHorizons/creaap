import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { Input } from '@design-system/components/Input';
import { Button } from '@design-system/components/Button';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { apiFetch } from '@core/api/api';
import { getSafeErrorMessage } from '@shared/utils/safeError';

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
      setError('Enlace inv+璱ido');
      return;
    }
    if (password.length < 8) {
      setError('La contrase+地 necesita al menos 8 caracteres');
      return;
    }
    if (password !== confirm) {
      setError('Las contrase+地s no coinciden');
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
      setError(getSafeErrorMessage(e, 'No se pudo restablecer la contrase+地'));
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
            title="Nueva contrase+地"
            subtitle={done ? 'Listo G⑷ ya puedes entrar' : 'Elige una contrase+地 segura'}
            showBack
            backFallback="/(auth)/login"
            large
          />
          {done ? (
            <Button title="Ir al login" variant="primary" onPress={() => router.replace('/(auth)/login')} />
          ) : (
            <View style={styles.form}>
              <Input
                label="Nueva contrase+地"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoComplete="password-new"
              />
              <Input
                label="Confirmar contrase+地"
                value={confirm}
                onChangeText={setConfirm}
                secureTextEntry
                autoComplete="password-new"
              />
              {error ? <Text style={styles.error}>{error}</Text> : null}
              <Button title="Guardar contrase+地" onPress={handleSubmit} loading={loading} variant="primary" />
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
    content: { padding: layout.space.xl, gap: layout.space.lg },
    form: { gap: layout.space.md, marginTop: layout.space.lg },
    error: { ...typography.caption, color: colors.semantic.error },
  });
}
