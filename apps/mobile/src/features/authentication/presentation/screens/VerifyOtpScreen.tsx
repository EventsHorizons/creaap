import { useMemo, useState, useCallback, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Screen } from '@design-system/components/ScreenHeader';
import { Button } from '@design-system/components/Button';
import { OtpCodeInput } from '@features/authentication/presentation/components/OtpCodeInput';
import { VerifiedBadge } from '@design-system/components/VerifiedBadge';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { sendOtpEmail, verifyOtpEmail } from '@/lib/supabase/auth';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { getSafeErrorMessage } from '@shared/utils/safeError';

const RESEND_SECONDS = 45;

export default function VerifyOtpScreen() {
  const router = useRouter();
  const { email } = useLocalSearchParams<{ email?: string }>();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const setUser = useAuthStore((s) => s.setUser);

  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleVerify = useCallback(
    async (otp: string) => {
      if (!email?.includes('@')) {
        setError('Email no disponible');
        return;
      }
      setLoading(true);
      setError('');
      try {
        const result = await verifyOtpEmail(email, otp);
        setUser(result.user, result.user.onboardingCompleted ?? true);
        setDone(true);
        setMessage('-ÌCuenta verificada!');
        setTimeout(() => router.replace('/'), 800);
      } catch (e) {
        setError(getSafeErrorMessage(e, 'C+¶digo incorrecto'));
        setCode('');
      } finally {
        setLoading(false);
      }
    },
    [email, router, setUser],
  );

  const handleResend = async () => {
    if (!email?.includes('@') || cooldown > 0) return;
    setError('');
    try {
      const result = await sendOtpEmail(email);
      setMessage(result.message);
      setCooldown(RESEND_SECONDS);
    } catch (e) {
      setError(getSafeErrorMessage(e, 'No se pudo reenviar'));
    }
  };

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.content}>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.hero}>
          {done ? <VerifiedBadge account size={28} /> : null}
          <Text style={styles.title}>{done ? '-ÌListo!' : 'Verifica tu email'}</Text>
          <Text style={styles.subtitle}>
            {email
              ? `Introduce el c+¶digo de 6 d+°gitos que enviamos a ${email}`
              : 'Introduce el c+¶digo de 6 d+°gitos'}
          </Text>
        </Animated.View>

        {!done ? (
          <>
            <OtpCodeInput
              value={code}
              onChange={setCode}
              onComplete={(c) => void handleVerify(c)}
              disabled={loading}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            {message ? <Text style={styles.message}>{message}</Text> : null}
            <Button
              title="Verificar"
              onPress={() => void handleVerify(code)}
              loading={loading}
              disabled={code.length !== 6}
              variant="primary"
            />
            <Button
              title={cooldown > 0 ? `Reenviar en ${cooldown}s` : 'Reenviar c+¶digo'}
              onPress={() => void handleResend()}
              variant="ghost"
              disabled={cooldown > 0}
            />
          </>
        ) : (
          <Text style={styles.message}>{message}</Text>
        )}

        <Button title="Volver al login" variant="secondary" onPress={() => router.replace('/(auth)/login')} />
      </View>
    </Screen>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    content: {
      flex: 1,
      padding: layout.space.xl,
      gap: layout.space.lg,
      justifyContent: 'center',
    },
    hero: { alignItems: 'center', gap: layout.space.sm, marginBottom: layout.space.md },
    title: { ...typography.h1, color: colors.text.primary, textAlign: 'center' },
    subtitle: {
      ...typography.body,
      color: colors.text.secondary,
      textAlign: 'center',
      lineHeight: 22,
      maxWidth: 320,
    },
    error: { ...typography.caption, color: colors.semantic.error, textAlign: 'center' },
    message: { ...typography.body, color: colors.text.secondary, textAlign: 'center' },
  });
}
