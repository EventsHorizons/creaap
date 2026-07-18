import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter, type Href } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Input } from '@/components/ui/Input';
import { ChipGrid } from '@/components/ui/Chip';
import { Button } from '@/components/ui/Button';
import { RegisterStepShell } from './RegisterStepShell';
import { AccountTypePicker } from './AccountTypePicker';
import { SocialAuthButtons } from './SocialAuthButtons';
import { UsageGoalPicker } from './UsageGoalPicker';
import { FormatPicker } from './FormatPicker';
import { RegisterConfirmSummary } from './RegisterConfirmSummary';
import {
  ACCOUNT_TYPES,
  CONTENT_FORMATS,
  PRIMARY_DISCIPLINES,
  CREATIVE_STYLES,
  USAGE_PREFERENCES,
  type AccountTypeId,
} from './registerConstants';
import { useRegisterDraftStore } from '@/stores/registerDraftStore';
import { useAuthStore } from '@/stores/authStore';
import { uploadMedia } from '@/services/upload';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { isSceluFeatureEnabled } from '@/config/features';
import { getSafeErrorMessage } from '@/utils/safeError';

interface RegisterFlowProps {
  minStep: number;
  maxStep: number;
  onExit?: () => void;
}

function toggleItem(list: string[], item: string, max?: number): string[] {
  if (list.includes(item)) return list.filter((i) => i !== item);
  if (max && list.length >= max) return list;
  return [...list, item];
}

function buildContentPreview(
  accountType: AccountTypeId | null,
  goalIds: string[],
  formatIds: string[],
): string {
  const typePreview = ACCOUNT_TYPES.find((t) => t.id === accountType)?.preview;
  const goalLabels = goalIds
    .map((id) => USAGE_PREFERENCES.find((g) => g.id === id)?.label)
    .filter(Boolean)
    .slice(0, 2);
  const formatLabels = formatIds
    .map((id) => CONTENT_FORMATS.find((f) => f.id === id)?.label)
    .filter(Boolean)
    .slice(0, 3);

  const parts = [
    typePreview,
    goalLabels.length ? `Enfocado en ${goalLabels.join(' y ').toLowerCase()}` : null,
    formatLabels.length ? `Contenido en ${formatLabels.join(', ').toLowerCase()}` : null,
  ].filter(Boolean);

  return parts.length ? `${parts.join('. ')}.` : 'Personalizado según tus respuestas.';
}

export function RegisterFlow({ minStep, maxStep, onExit }: RegisterFlowProps) {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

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

  const accountTypeLabel = ACCOUNT_TYPES.find((t) => t.id === draft.accountType)?.title ?? '—';

  const goalLabels = draft.goals
    .map((id) => USAGE_PREFERENCES.find((g) => g.id === id)?.label)
    .filter(Boolean) as string[];

  const formatLabels = draft.formats
    .map((id) => CONTENT_FORMATS.find((f) => f.id === id)?.label)
    .filter(Boolean) as string[];

  const validationHint = useMemo(() => {
    switch (step) {
      case 0:
        return draft.accountType ? null : 'Elige un tipo de perfil para continuar';
      case 1:
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) return 'Introduce un email válido';
        if (password.length < 8) return 'La contraseña necesita al menos 8 caracteres';
        return null;
      case 2:
        if (draft.displayName.trim().length < 2) return 'Tu nombre debe tener al menos 2 caracteres';
        if (!/^[a-z0-9_]{3,30}$/.test(draft.username.trim().toLowerCase())) {
          return 'Usuario: 3–30 caracteres, solo letras minúsculas, números y _';
        }
        if (!draft.primaryDiscipline) return 'Elige tu disciplina principal';
        return null;
      case 3:
        return draft.disciplines.length === 0 ? 'Selecciona al menos una disciplina' : null;
      case 4:
        if (draft.goals.length === 0) return 'Marca al menos un objetivo';
        if (draft.formats.length === 0) return 'Elige al menos un formato';
        return null;
      default:
        return null;
    }
  }, [step, draft, password]);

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
      {step === 0 && (
        <AccountTypePicker
          value={draft.accountType}
          onChange={(id: AccountTypeId) => patch({ accountType: id })}
        />
      )}

      {step === 1 && (
        <>
          <Input
            label="Email"
            value={draft.email}
            onChangeText={(email) => patch({ email })}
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
          <SocialAuthButtons />
        </>
      )}

      {step === 2 && (
        <>
          <Pressable
            style={styles.avatarWrap}
            onPress={() => void pickAvatar()}
            accessibilityRole="button"
            accessibilityLabel="Elegir foto de perfil"
          >
            {draft.avatarUri ? (
              <Image source={{ uri: draft.avatarUri }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarIcon}>+</Text>
                <Text style={styles.avatarHint}>Añadir foto</Text>
              </View>
            )}
          </Pressable>
          <Text style={styles.optionalNote}>Opcional — puedes saltarlo</Text>

          <Input
            label="Nombre"
            value={draft.displayName}
            onChangeText={(displayName) => patch({ displayName })}
            placeholder="Cómo te llaman"
          />
          <Input
            label="Usuario"
            value={draft.username}
            onChangeText={(username) => patch({ username: username.toLowerCase() })}
            autoCapitalize="none"
            placeholder="tu_nombre"
          />

          <Text style={styles.sectionLabel}>Disciplina principal</Text>
          <ChipGrid
            items={PRIMARY_DISCIPLINES}
            selected={draft.primaryDiscipline ? [draft.primaryDiscipline] : []}
            onToggle={(d) => patch({ primaryDiscipline: draft.primaryDiscipline === d ? '' : d })}
            max={1}
          />

          <Pressable
            onPress={() => setShowOptionalDetails((v) => !v)}
            style={styles.optionalToggle}
            accessibilityRole="button"
          >
            <Text style={styles.optionalToggleText}>
              {showOptionalDetails ? 'Ocultar detalles opcionales' : 'Añadir ubicación y bio (opcional)'}
            </Text>
          </Pressable>

          {showOptionalDetails ? (
            <>
              <Input
                label="Ubicación"
                value={draft.location}
                onChangeText={(location) => patch({ location })}
                placeholder="Ciudad o país"
              />
              <Input
                label="Bio"
                value={draft.bio}
                onChangeText={(bio) => patch({ bio })}
                placeholder="Una línea sobre ti y tu trabajo"
                multiline
              />
            </>
          ) : null}
        </>
      )}

      {step === 3 && (
        <>
          <Text style={styles.sectionLabel}>Disciplinas</Text>
          <Text style={styles.sectionHint}>Elige hasta 5 que te representen</Text>
          <ChipGrid
            items={PRIMARY_DISCIPLINES}
            selected={draft.disciplines}
            onToggle={(d) => patch({ disciplines: toggleItem(draft.disciplines, d, 5) })}
            max={5}
          />
          <Text style={[styles.sectionLabel, { marginTop: spacing.md }]}>Estilos creativos</Text>
          <Text style={styles.sectionHint}>Marca los que resuenen contigo</Text>
          <ChipGrid
            items={CREATIVE_STYLES}
            selected={draft.styles}
            onToggle={(s) => patch({ styles: toggleItem(draft.styles, s) })}
          />
        </>
      )}

      {step === 4 && (
        <>
          <UsageGoalPicker selected={draft.goals} onChange={(goals) => patch({ goals })} />
          <Text style={[styles.sectionLabel, { marginTop: spacing.lg }]}>Formatos</Text>
          <Text style={styles.sectionHint}>Qué tipo de contenido quieres ver y crear</Text>
          <FormatPicker selected={draft.formats} onChange={(formats) => patch({ formats })} />
        </>
      )}

      {step === 5 && (
        <RegisterConfirmSummary
          avatarUri={draft.avatarUri}
          displayName={draft.displayName}
          username={draft.username}
          accountTypeLabel={accountTypeLabel}
          contentPreview={buildContentPreview(draft.accountType, draft.goals, draft.formats)}
          items={[
            {
              label: 'Disciplinas',
              value:
                [...new Set([draft.primaryDiscipline, ...draft.disciplines].filter(Boolean))].join(', ') ||
                '—',
              onEdit: () => setStep(3),
            },
            { label: 'Estilos', value: draft.styles.join(', ') || '—', onEdit: () => setStep(3) },
            {
              label: 'Objetivos y formatos',
              value: `${goalLabels.join(' · ') || '—'} · ${formatLabels.join(', ') || '—'}`,
              onEdit: () => setStep(4),
            },
            ...(draft.bio ? [{ label: 'Bio', value: draft.bio, onEdit: () => setStep(2) }] : []),
            ...(draft.location
              ? [{ label: 'Ubicación', value: draft.location, onEdit: () => setStep(2) }]
              : []),
          ]}
        />
      )}
    </RegisterStepShell>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    error: { ...typography.caption, color: colors.semantic.error, textAlign: 'center' },
    validationHint: { ...typography.caption, color: colors.text.muted, textAlign: 'center' },
    avatarWrap: { alignSelf: 'center', marginBottom: spacing.xs },
    avatar: { width: 96, height: 96, borderRadius: radius.full },
    avatarPlaceholder: {
      width: 96,
      height: 96,
      borderRadius: radius.full,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      borderStyle: 'dashed',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.elevated,
      gap: 2,
    },
    avatarIcon: { fontSize: 28, color: colors.text.muted, fontFamily: fonts.regular },
    avatarHint: { ...typography.caption, color: colors.text.muted },
    optionalNote: {
      ...typography.caption,
      color: colors.text.muted,
      textAlign: 'center',
      marginBottom: spacing.sm,
    },
    sectionLabel: { ...typography.label, color: colors.text.primary },
    sectionHint: { ...typography.caption, color: colors.text.muted, marginBottom: spacing.xs },
    optionalToggle: { alignSelf: 'flex-start', paddingVertical: spacing.xs },
    optionalToggleText: {
      ...typography.caption,
      fontFamily: fonts.medium,
      color: colors.text.secondary,
    },
  });
}
