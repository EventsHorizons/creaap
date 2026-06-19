import { useMemo, useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
} from 'react-native';
import { useRouter, type Href } from 'expo-router';
import Constants from 'expo-constants';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Screen } from '@/components/ui/ScreenHeader';
import { BackButton } from '@/components/ui/BackButton';
import { Input } from '@/components/ui/Input';
import { PremiumHeroCta } from '@/components/ui/PremiumButton';
import { useAuthStore } from '@/stores/authStore';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, layout, fonts, hairlineWidth } from '@/theme';
import { pointerEventsNone } from '@/theme/pointer-events';
import type { ColorPalette } from '@/theme/palettes';
import { getSafeErrorMessage } from '@/utils/safeError';
import { API_URL } from '@/config/api';
import { checkApiReachable } from '@/lib/supabase/auth';
import { SocialAuthButtons } from '@/components/register/SocialAuthButtons';

const isDemoBuild = Constants.expoConfig?.extra?.demoMode === true;

export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [email, setEmail] = useState(isDemoBuild || __DEV__ ? 'demo@creaap.app' : '');
  const [password, setPassword] = useState(isDemoBuild || __DEV__ ? 'demo12345' : '');
  const [error, setError] = useState('');
  const [apiOk, setApiOk] = useState<boolean | null>(null);

  useEffect(() => {
    void checkApiReachable().then(setApiOk);
  }, []);

  const handleLogin = useCallback(async () => {
    setError('');
    if (!email.trim() || !password) {
      setError('Email y contraseña requeridos');
      return;
    }
    try {
      await login(email.trim(), password);
      router.replace('/');
    } catch (e) {
      const msg = getSafeErrorMessage(e, 'No pudimos iniciar sesión');
      setError(msg);
    }
  }, [email, password, login, router]);

  return (
    <Screen edges={['top', 'bottom']} style={styles.screen}>
      <View style={[styles.ambient, pointerEventsNone]}>
        <LinearGradient
          colors={[`${theme.interactiveGradient[0]}22`, `${theme.interactiveGradient[2]}08`, 'transparent']}
          start={{ x: 0.1, y: 0 }}
          end={{ x: 0.9, y: 1 }}
          style={styles.ambientGradient}
        />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.topBar}>
            <BackButton fallback="/(auth)/welcome" />
          </View>

          <Animated.View entering={FadeInDown.duration(420).springify()} style={styles.hero}>
            <View style={styles.logoRing}>
              <LinearGradient
                colors={[...theme.interactiveGradient]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFillObject}
              />
              <View style={styles.logoInner}>
                <Text style={styles.logoText}>C</Text>
              </View>
            </View>
            <Text style={styles.title}>Bienvenido de vuelta</Text>
            <Text style={styles.subtitle}>Accede a tu perfil creativo</Text>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(80).duration(420).springify()} style={styles.form}>
            <Input
              value={email}
              onChangeText={setEmail}
              placeholder="tu@email.com"
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="next"
            />
            <Input
              value={password}
              onChangeText={setPassword}
              placeholder="Contraseña"
              secureTextEntry
              autoComplete="password"
              textContentType="password"
              returnKeyType="go"
              onSubmitEditing={() => void handleLogin()}
            />

            {apiOk === false ? (
              <View style={styles.apiBanner} accessibilityRole="alert">
                <Text style={styles.apiBannerText}>
                  Servidor no disponible ({API_URL}). En el PC ejecuta pnpm dev:api y conecta el teléfono a la misma WiFi.
                </Text>
              </View>
            ) : null}

            {error ? (
              <View style={styles.errorBanner} accessibilityRole="alert">
                <Text style={styles.errorText}>{error}</Text>
                {error.toLowerCase().includes('confirma') && email.includes('@') ? (
                  <Pressable
                    onPress={() =>
                      router.push(`/(auth)/verify-email?email=${encodeURIComponent(email.trim())}` as Href)
                    }
                    style={styles.linkPress}
                  >
                    <Text style={styles.linkText}>Reenviar enlace de confirmación</Text>
                  </Pressable>
                ) : null}
              </View>
            ) : null}

            <PremiumHeroCta
              title="Entrar"
              onPress={() => void handleLogin()}
              loading={isLoading}
              showArrow={false}
              style={styles.primaryCta}
            />

            <SocialAuthButtons
              onSuccess={() => router.replace('/')}
              onError={setError}
            />

            <Pressable
              onPress={() => router.push('/(auth)/forgot-password' as Href)}
              style={styles.linkPress}
              accessibilityRole="link"
              accessibilityLabel="Recuperar contraseña"
            >
              <Text style={styles.linkText}>¿Olvidaste tu contraseña?</Text>
            </Pressable>
          </Animated.View>

          <Animated.View
            entering={FadeInUp.delay(160).duration(420).springify()}
            style={styles.footer}
          >
            <Text style={styles.footerMuted}>¿Primera vez?</Text>
            <Pressable
              onPress={() => router.push('/(auth)/register')}
              accessibilityRole="link"
              accessibilityLabel="Crear cuenta"
            >
              <Text style={styles.footerAction}>Crear cuenta</Text>
            </Pressable>
          </Animated.View>

          {__DEV__ ? (
            <Text style={styles.devHint}>Demo · demo@creaap.app</Text>
          ) : null}
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    screen: {
      backgroundColor: colors.bg.primary,
    },
    ambient: {
      ...StyleSheet.absoluteFillObject,
      overflow: 'hidden',
    },
    ambientGradient: {
      position: 'absolute',
      top: -40,
      left: -24,
      right: -24,
      height: 320,
      borderBottomLeftRadius: 120,
      borderBottomRightRadius: 120,
    },
    flex: { flex: 1 },
    scroll: {
      flexGrow: 1,
      paddingBottom: spacing['2xl'],
    },
    topBar: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.sm,
    },
    hero: {
      alignItems: 'center',
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.xl,
      paddingBottom: spacing['2xl'],
      gap: spacing.sm,
    },
    logoRing: {
      width: 64,
      height: 64,
      borderRadius: layout.radius.media,
      padding: 2,
      marginBottom: spacing.sm,
      overflow: 'hidden',
    },
    logoInner: {
      flex: 1,
      borderRadius: layout.radius.media - 2,
      backgroundColor: colors.bg.elevated,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoText: {
      fontSize: 30,
      fontFamily: fonts.sansBold,
      color: colors.text.primary,
      letterSpacing: -1,
    },
    title: {
      ...typography.title,
      color: colors.text.primary,
      textAlign: 'center',
      letterSpacing: -0.4,
    },
    subtitle: {
      ...typography.body,
      color: colors.text.secondary,
      textAlign: 'center',
    },
    form: {
      paddingHorizontal: spacing.xl,
      gap: spacing.lg,
    },
    apiBanner: {
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: layout.radius.md,
      backgroundColor: `${colors.semantic.warning ?? colors.semantic.error}12`,
      borderWidth: hairlineWidth,
      borderColor: `${colors.semantic.warning ?? colors.semantic.error}33`,
    },
    apiBannerText: {
      ...typography.caption,
      color: colors.text.secondary,
      textAlign: 'center',
    },
    errorBanner: {
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: layout.radius.md,
      backgroundColor: `${colors.semantic.error}12`,
      borderWidth: hairlineWidth,
      borderColor: `${colors.semantic.error}33`,
    },
    errorText: {
      ...typography.caption,
      color: colors.semantic.error,
      textAlign: 'center',
    },
    primaryCta: {
      marginTop: spacing.xs,
    },
    linkPress: {
      alignSelf: 'center',
      paddingVertical: spacing.sm,
    },
    linkText: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      marginTop: spacing['2xl'],
      paddingHorizontal: spacing.xl,
    },
    footerMuted: {
      ...typography.caption,
      color: colors.text.muted,
    },
    footerAction: {
      ...typography.caption,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
    },
    devHint: {
      ...typography.caption,
      color: colors.text.tertiary,
      textAlign: 'center',
      marginTop: spacing.lg,
    },
  });
}
