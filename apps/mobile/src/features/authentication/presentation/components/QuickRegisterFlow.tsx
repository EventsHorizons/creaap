import { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Image, Alert } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Input } from '@design-system/components/Input';
import { AuthStepShell } from '@features/authentication/presentation/components/AuthStepShell';
import { SocialAuthButtons } from '@features/authentication/presentation/components/register/SocialAuthButtons';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { getSafeErrorMessage } from '@shared/utils/safeError';

const STEPS = 2;

export function QuickRegisterFlow({ onExit }: { onExit?: () => void }) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { register, isLoading } = useAuthStore();

  const [step, setStep] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [avatarUri, setAvatarUri] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validationHint = useMemo(() => {
    if (step === 0) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Email válido requerido';
      if (password.length < 8) return 'Mínimo 8 caracteres';
      return null;
    }
    if (displayName.trim().length < 2) return 'Nombre de al menos 2 letras';
    if (!/^[a-z0-9_]{3,30}$/.test(username.trim().toLowerCase())) {
      return 'Usuario: 3–30 caracteres, minúsculas, números y _';
    }
    return null;
  }, [step, email, password, displayName, username]);

  const pickAvatar = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso necesario', 'Necesitamos acceso a tus fotos.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      setAvatarUri(result.assets[0].uri);
    }
  };

  const finishRegister = useCallback(async () => {
    setError('');
    setSubmitting(true);
    try {
      const result = await register({
        email: email.trim(),
        password,
        displayName: displayName.trim(),
        username: username.trim().toLowerCase(),
      });

      if (result?.needsOtpVerification) {
        router.replace(`/(auth)/verify-otp?email=${encodeURIComponent(result.email)}` as Href);
        return;
      }

      router.replace('/');
    } catch (e) {
      setError(getSafeErrorMessage(e, 'No se pudo crear la cuenta'));
    } finally {
      setSubmitting(false);
    }
  }, [displayName, email, password, register, router, username]);

  const titles = ['Tu acceso', 'Tu perfil'];
  const subtitles = [
    'Email y contraseña. Rápido y seguro.',
    'Así te verán otros creativos.',
  ];

  return (
    <AuthStepShell
      step={step}
      totalSteps={STEPS}
      title={titles[step]}
      subtitle={subtitles[step]}
      hint={step === 0 ? 'Mínimo 8 caracteres.' : 'El usuario no se puede cambiar después.'}
      canContinue={validationHint === null}
      continueLabel={step === STEPS - 1 ? 'Crear cuenta' : 'Continuar'}
      onContinue={() => {
        if (validationHint) {
          setError(validationHint);
          return;
        }
        setError('');
        if (step < STEPS - 1) setStep(step + 1);
        else void finishRegister();
      }}
      onBack={step === 0 ? onExit : () => setStep(step - 1)}
      loading={isLoading || submitting}
      footerExtra={error ? <Text style={styles.error}>{error}</Text> : null}
    >
      {step === 0 ? (
        <>
          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="tu@email.com"
          />
          <Input
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Mínimo 8 caracteres"
          />
          <SocialAuthButtons
            onSuccess={() => router.replace('/')}
            onError={setError}
          />
        </>
      ) : (
        <>
          <Pressable style={styles.avatarWrap} onPress={() => void pickAvatar()}>
            {avatarUri ? (
              <Image source={{ uri: avatarUri }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarHint}>+ Foto (opcional)</Text>
              </View>
            )}
          </Pressable>
          <Input
            label="Nombre"
            value={displayName}
            onChangeText={setDisplayName}
            placeholder="Tu nombre"
          />
          <Input
            label="Usuario"
            value={username}
            onChangeText={(v) => setUsername(v.toLowerCase())}
            autoCapitalize="none"
            placeholder="tu_nombre"
          />
        </>
      )}
    </AuthStepShell>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    error: { ...typography.caption, color: colors.semantic.error, textAlign: 'center' },
    avatarWrap: { alignSelf: 'center', marginBottom: layout.space.sm },
    avatar: { width: 88, height: 88, borderRadius: 44 },
    avatarPlaceholder: {
      width: 88,
      height: 88,
      borderRadius: 44,
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: colors.border.subtle,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.elevated,
    },
    avatarHint: { ...typography.caption, color: colors.text.muted },
  });
}
