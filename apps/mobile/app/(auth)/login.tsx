import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { Screen, ScreenHeader } from '@/components/ui/ScreenHeader';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/stores/authStore';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { getSafeErrorMessage } from '@/utils/safeError';

export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [email, setEmail] = useState(__DEV__ ? 'demo@creaap.app' : '');
  const [password, setPassword] = useState(__DEV__ ? 'demo12345' : '');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');
    if (!email.trim() || !password) {
      setError('Introduce email y contraseña');
      return;
    }
    try {
      await login(email.trim(), password);
      router.replace('/');
    } catch (e) {
      setError(getSafeErrorMessage(e, 'Error al iniciar sesión'));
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
            title="Bienvenido de vuelta"
            subtitle="Tus publicaciones y conexiones te esperan"
            showBack
            backFallback="/(auth)/welcome"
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
            <Input
              label="Contraseña"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="password"
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Button title="Entrar" onPress={handleLogin} loading={isLoading} variant="dark" />
            <Button
              title="¿Olvidaste tu contraseña?"
              variant="ghost"
              onPress={() => router.push('/(auth)/forgot-password' as Href)}
            />
            <Button
              title="Crear cuenta"
              variant="ghost"
              onPress={() => router.push('/(auth)/register')}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    flex: { flex: 1 },
    content: { paddingBottom: spacing['2xl'] },
    form: { gap: spacing.md, paddingHorizontal: spacing.xl, marginTop: spacing.lg },
    error: { ...typography.caption, color: colors.semantic.error },
  });
}
