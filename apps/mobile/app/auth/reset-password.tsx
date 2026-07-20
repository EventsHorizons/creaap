import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenHeader } from '@design-system/components/ScreenHeader';
import { Input } from '@design-system/components/Input';
import { Button } from '@design-system/components/Button';
import { useTheme } from '@design-system/theme/ThemeContext';
import { spacing, typography } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { getSupabase } from '@/lib/supabase/client';
import { getSafeErrorMessage } from '@shared/utils/safeError';

/** Supabase recovery flow — user arrives here from email link with active session. */
export default function SupabaseResetPasswordScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = async () => {
    setError('');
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
      const { error: updateError } = await getSupabase().auth.updateUser({ password });
      if (updateError) throw updateError;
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
            <Button title="Ir al login" variant="primary" onPress={() => router.replace('/(auth)/login')} />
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
              <Button title="Guardar contraseña" onPress={handleSubmit} loading={loading} variant="primary" />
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
