import { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, ActivityIndicator, Alert } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Button } from '@design-system/components/Button';
import { RegisterStepShell } from './RegisterStepShell';
import { RegisterStepContent } from './RegisterStepContent';
import { USAGE_PREFERENCES, CONTENT_FORMATS } from './registerConstants';
import { getRegisterValidationHint } from './registerFlowUtils';
import { createRegisterFlowStyles } from './registerFlowStyles';
import { useRegisterDraftStore } from '@features/authentication/infrastructure/state/registerDraftStore';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { uploadMedia } from '@core/api/upload';
import { useTheme } from '@design-system/theme/ThemeContext';
import { isSceluFeatureEnabled } from '@core/config/features';
import { getSafeErrorMessage } from '@shared/utils/safeError';

interface RegisterFlowProps {
  minStep: number;
  maxStep: number;
  onExit?: () => void;
}

export function RegisterFlow({ minStep, maxStep, onExit }: RegisterFlowProps) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createRegisterFlowStyles(colors), [colors]);

  const { user, register, completeOnboarding, isLoading } = useAuthStore();
  const draft = useRegisterDraftStore();
  const { hydrated, hydrate, patch, setStep, reset } = draft;

  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);

  const step = Math.min(Math.max(draft.step, minStep), maxStep);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!hydrated) return;
    if (step !== draft.step) setStep(step);
  }, [hydrated, step, draft.step, setStep]);

  const goalLabels = draft.goals
    .map((id) => USAGE_PREFERENCES.find((g) => g.id === id)?.label)
    .filter(Boolean) as string[];

  const validationHint = useMemo(
    () => getRegisterValidationHint(step, draft, password),
    [step, draft, password],
  );

  const canContinue = validationHint === null;

  const handleBack = useCallback(() => {
    setError('');
    if (step <= minStep) {
      onExit?.();
      return;
    }
    if (step === 3 && user) {
      setStep(2);
      return;
    }
    setStep(step - 1);
  }, [step, minStep, onExit, setStep, user]);

  const pickAvatar = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso necesario', 'Necesitamos acceso a tus fotos para la imagen de perfil.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      patch({ avatarUri: result.assets[0].uri });
    }
  };

  const handleRegister = async () => {
    const result = await register({
      email: draft.email.trim(),
      password,
      displayName: draft.displayName.trim(),
      username: draft.username.trim().toLowerCase(),
    });
    if (result && 'needsOtpVerification' in result && result.needsOtpVerification) {
      router.replace(`/(auth)/verify-otp?email=${encodeURIComponent(result.email)}` as Href);
      return;
    }
    patch({ step: 3 });
  };

  const handleFinish = async () => {
    setSubmitting(true);
    setError('');
    try {
      if (isSceluFeatureEnabled('extendedOnboardingIntent')) {
        router.replace('/(onboarding)/intent' as Href);
        return;
      }

      let avatarUrl: string | undefined;
      if (draft.avatarUri) {
        try {
          const uploaded = await uploadMedia(draft.avatarUri, 'IMAGE');
          avatarUrl = uploaded.url;
        } catch {
          // Avatar optional
        }
      }

      const disciplines = [
        ...(draft.primaryDiscipline ? [draft.primaryDiscipline] : []),
        ...draft.disciplines,
      ].filter((d, i, arr) => arr.indexOf(d) === i);

      const interests = [
        ...(draft.accountType ? [`account:${draft.accountType}`] : []),
        ...draft.styles,
      ];

      await completeOnboarding({
        disciplines,
        interests,
        goals: goalLabels,
        preferredFormats: draft.formats,
        displayName: draft.displayName.trim(),
        username: draft.username.trim().toLowerCase(),
        bio: draft.bio.trim() || undefined,
        location: draft.location.trim() || undefined,
        avatarUrl,
      });

      await reset();
      router.replace('/');
    } catch (e) {
      setError(getSafeErrorMessage(e, 'No se pudo completar el registro'));
    } finally {
      setSubmitting(false);
    }
  };

  const handleContinue = async () => {
    setError('');
    if (!canContinue) {
      setError(validationHint ?? 'Completa los campos requeridos');
      return;
    }

    if (step === 2 && !user) {
      setSubmitting(true);
      try {
        await handleRegister();
      } catch (e) {
        setError(getSafeErrorMessage(e, 'Error al crear la cuenta'));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (step === maxStep) {
      await handleFinish();
      return;
    }

    setStep(step + 1);
  };

  if (!hydrated) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.text.primary} />
      </View>
    );
  }

  const continueLabel =
    step === maxStep
      ? 'Empezar en Creaap'
      : step === 2 && !user
        ? 'Crear cuenta y continuar'
        : 'Continuar';

  const loginLink =
    step === 1 ? (
      <Button
        title="¿Ya tienes cuenta? Inicia sesión"
        variant="ghost"
        onPress={() => router.push('/(auth)/login')}
      />
    ) : null;

  return (
    <RegisterStepShell
      step={step}
      canContinue={canContinue}
      continueLabel={continueLabel}
      onContinue={() => void handleContinue()}
      onBack={step > minStep || onExit ? handleBack : undefined}
      loading={isLoading || submitting}
      footerExtra={
        <>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          {!error && validationHint && step !== maxStep ? (
            <Text style={styles.validationHint}>{validationHint}</Text>
          ) : null}
          {loginLink}
        </>
      }
    >
      <RegisterStepContent
        step={step}
        styles={styles}
        draft={draft}
        password={password}
        onPasswordChange={setPassword}
        showOptionalDetails={showOptionalDetails}
        onToggleOptionalDetails={() => setShowOptionalDetails((v) => !v)}
        onPickAvatar={() => void pickAvatar()}
        onGoToStep={setStep}
        patch={patch}
      />
    </RegisterStepShell>
  );
}
