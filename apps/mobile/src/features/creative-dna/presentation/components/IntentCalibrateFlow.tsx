import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import type { CreativeIntentUpdate } from '@creaap/types';
import { Screen } from '@design-system/components/ScreenHeader';
import { Button } from '@design-system/components/Button';
import { ChipGrid } from '@design-system/components/Chip';
import { Icon } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, typography, fonts, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import {
  INDUSTRY_ROLES,
  EXPERIENCE_LEVELS,
  COLLABORATION_TYPES,
  COLLABORATION_AVAILABILITY,
  CAREER_AMBITIONS,
  NEGATIVE_SIGNALS,
  DESIRED_OPPORTUNITIES,
} from '@core/config/creativeIntent';
import { useUpsertCreativeIdentity } from '@features/creative-dna/infrastructure/queries/useCreativeIdentity';
import { useRegisterDraftStore } from '@features/authentication/infrastructure/state/registerDraftStore';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { showInteractionFeedback } from '@shared/feedback/interactionFeedbackStore';
import { getSafeErrorMessage } from '@shared/utils/safeError';
import { USAGE_PREFERENCES } from '@features/authentication/presentation/components/register/registerConstants';
import { uploadMedia } from '@core/api/upload';

const STEPS = [
  { id: 'role', title: 'Tu rol', subtitle: 'Cómo te defines en la industria' },
  { id: 'collab', title: 'Colaborar', subtitle: 'Qué tipo de proyectos buscas' },
  { id: 'ambition', title: 'Ambición', subtitle: 'Hasta dónde quieres llegar' },
  { id: 'calibrate', title: 'Afinar', subtitle: 'Qué preferirías ver menos' },
] as const;

/**
 * Wizard corto CreativeDNA — solo bajo `extendedOnboardingIntent`.
 * Visual / chips; sin formularios largos.
 */
export function IntentCalibrateFlow() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const draft = useRegisterDraftStore();
  const completeOnboarding = useAuthStore((s) => s.completeOnboarding);
  const upsert = useUpsertCreativeIdentity();

  const [step, setStep] = useState(0);
  const [role, setRole] = useState('Artista');
  const [experience, setExperience] = useState('emerging');
  const [collabs, setCollabs] = useState<string[]>([]);
  const [availability, setAvailability] = useState('selective');
  const [ambition, setAmbition] = useState('regional');
  const [opps, setOpps] = useState<string[]>([]);
  const [negatives, setNegatives] = useState<string[]>([]);
  const [summary, setSummary] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  const toggle = (list: string[], item: string, max = 5) => {
    if (list.includes(item)) return list.filter((x) => x !== item);
    if (list.length >= max) return list;
    return [...list, item];
  };

  const buildIntent = (): CreativeIntentUpdate => ({
    primaryDiscipline: draft.primaryDiscipline || draft.disciplines[0] || 'Creativo',
    secondaryDisciplines: draft.disciplines.filter((d) => d !== draft.primaryDiscipline).slice(0, 5),
    industryRole: role,
    experienceLevel: experience,
    territory: draft.location.trim(),
    creativeStyles: draft.styles.slice(0, 8),
    producesFormats: draft.formats,
    consumesFormats: draft.formats,
    collaborationTypes: collabs,
    availability: availability as CreativeIntentUpdate['availability'],
    careerAmbition: ambition as CreativeIntentUpdate['careerAmbition'],
    desiredOpportunities: opps,
    negativeSignals: negatives,
    primaryGoal: 'collaborate',
    commercialIntent: 'side_project',
  });

  const finish = async () => {
    setSubmitting(true);
    setError('');
    try {
      const intent = buildIntent();
      // Preferir completar onboarding primero (arrays legacy) para no depender del JSON aún.
      if (!useAuthStore.getState().onboardingCompleted) {
        let avatarUrl: string | undefined;
        if (draft.avatarUri) {
          try {
            const uploaded = await uploadMedia(draft.avatarUri, 'IMAGE');
            avatarUrl = uploaded.url;
          } catch {
            // optional
          }
        }

        const disciplines = [
          ...(draft.primaryDiscipline ? [draft.primaryDiscipline] : []),
          ...draft.disciplines,
        ].filter((d, i, arr) => arr.indexOf(d) === i);

        const goalLabels = draft.goals
          .map((id) => USAGE_PREFERENCES.find((g) => g.id === id)?.label)
          .filter((x): x is string => Boolean(x));

        await completeOnboarding({
          disciplines,
          interests: [
            ...(draft.accountType ? [`account:${draft.accountType}`] : []),
            ...draft.styles,
          ],
          goals: goalLabels,
          preferredFormats: draft.formats,
          displayName: draft.displayName.trim() || undefined,
          username: draft.username.trim().toLowerCase() || undefined,
          bio: draft.bio.trim() || undefined,
          location: draft.location.trim() || undefined,
          avatarUrl,
        });
      }

      const result = await upsert.mutateAsync(intent);
      setSummary(result.summary);

      await draft.reset();
      showInteractionFeedback('Tu Creative DNA está listo');
      router.replace('/');
    } catch (e) {
      setError(getSafeErrorMessage(e, 'No se pudo guardar tu identidad creativa'));
    } finally {
      setSubmitting(false);
    }
  };

  const onContinue = async () => {
    if (isLast) {
      await finish();
      return;
    }
    setStep((s) => s + 1);
  };

  const onSkip = async () => {
    await finish();
  };

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Creative DNA</Text>
        <Text style={styles.title}>{current.title}</Text>
        <Text style={styles.subtitle}>{current.subtitle}</Text>
        <View style={styles.progressRow}>
          {STEPS.map((s, i) => (
            <View
              key={s.id}
              style={[styles.dot, i <= step && styles.dotActive]}
              accessibilityLabel={`Paso ${i + 1}`}
            />
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        {step === 0 ? (
          <>
            <Text style={styles.label}>Rol</Text>
            <ChipGrid
              items={[...INDUSTRY_ROLES]}
              selected={[role]}
              onToggle={(item) => setRole(item)}
              max={1}
            />
            <Text style={[styles.label, styles.labelSpaced]}>Experiencia</Text>
            <ChipGrid
              items={EXPERIENCE_LEVELS.map((e) => e.label)}
              selected={[
                EXPERIENCE_LEVELS.find((e) => e.id === experience)?.label ?? EXPERIENCE_LEVELS[0].label,
              ]}
              onToggle={(label) => {
                const found = EXPERIENCE_LEVELS.find((e) => e.label === label);
                if (found) setExperience(found.id);
              }}
              max={1}
            />
          </>
        ) : null}

        {step === 1 ? (
          <>
            <Text style={styles.label}>Tipos de colaboración</Text>
            <ChipGrid
              items={[...COLLABORATION_TYPES]}
              selected={collabs}
              onToggle={(item) => setCollabs((prev) => toggle(prev, item))}
            />
            <Text style={[styles.label, styles.labelSpaced]}>Disponibilidad</Text>
            <ChipGrid
              items={COLLABORATION_AVAILABILITY.map((a) => a.label)}
              selected={[
                COLLABORATION_AVAILABILITY.find((a) => a.id === availability)?.label ??
                  COLLABORATION_AVAILABILITY[1].label,
              ]}
              onToggle={(label) => {
                const found = COLLABORATION_AVAILABILITY.find((a) => a.label === label);
                if (found) setAvailability(found.id);
              }}
              max={1}
            />
          </>
        ) : null}

        {step === 2 ? (
          <>
            <Text style={styles.label}>Ambición</Text>
            <ChipGrid
              items={CAREER_AMBITIONS.map((a) => a.label)}
              selected={[
                CAREER_AMBITIONS.find((a) => a.id === ambition)?.label ?? CAREER_AMBITIONS[1].label,
              ]}
              onToggle={(label) => {
                const found = CAREER_AMBITIONS.find((a) => a.label === label);
                if (found) setAmbition(found.id);
              }}
              max={1}
            />
            <Text style={[styles.label, styles.labelSpaced]}>Oportunidades deseadas</Text>
            <ChipGrid
              items={[...DESIRED_OPPORTUNITIES]}
              selected={opps}
              onToggle={(item) => setOpps((prev) => toggle(prev, item, 6))}
            />
          </>
        ) : null}

        {step === 3 ? (
          <>
            <Text style={styles.label}>Preferirías ver menos</Text>
            <ChipGrid
              items={[...NEGATIVE_SIGNALS]}
              selected={negatives}
              onToggle={(item) => setNegatives((prev) => toggle(prev, item, 4))}
            />
            {summary ? (
              <View style={styles.reveal}>
                <Icon action="success" size={20} color={colors.semantic.success} />
                <Text style={styles.revealText}>{summary}</Text>
              </View>
            ) : null}
          </>
        ) : null}

        {error ? <Text style={styles.error}>{error}</Text> : null}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable onPress={onSkip} disabled={submitting} hitSlop={8}>
          <Text style={styles.skip}>Omitir por ahora</Text>
        </Pressable>
        <Button
          title={isLast ? 'Confirmar DNA' : 'Continuar'}
          onPress={() => void onContinue()}
          disabled={submitting}
        />
        {submitting ? <ActivityIndicator color={colors.text.secondary} /> : null}
      </View>
    </Screen>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    header: {
      paddingHorizontal: layout.space.xl,
      paddingTop: layout.space.lg,
      paddingBottom: layout.space.md,
      gap: layout.space.xs,
    },
    eyebrow: { ...typography.label, color: colors.text.muted },
    title: { ...typography.h1, color: colors.text.primary },
    subtitle: { ...typography.body, color: colors.text.secondary },
    progressRow: {
      flexDirection: 'row',
      gap: layout.space.sm,
      marginTop: layout.space.md,
    },
    dot: {
      flex: 1,
      height: 3,
      borderRadius: layout.radius.pill,
      backgroundColor: colors.border.subtle,
    },
    dotActive: { backgroundColor: colors.border.focus },
    body: {
      paddingHorizontal: layout.space.xl,
      paddingBottom: layout.space['2xl'],
      gap: layout.space.sm,
    },
    label: {
      ...typography.label,
      color: colors.text.muted,
      marginBottom: layout.space.sm,
    },
    labelSpaced: { marginTop: layout.space.lg },
    reveal: {
      marginTop: layout.space.xl,
      padding: layout.space.lg,
      borderRadius: layout.radius.md,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      gap: layout.space.sm,
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    revealText: { ...typography.body, color: colors.text.primary, flex: 1 },
    error: { ...typography.caption, color: colors.semantic.error, marginTop: layout.space.md },
    footer: {
      paddingHorizontal: layout.space.xl,
      paddingBottom: layout.space.xl,
      gap: layout.space.md,
    },
    skip: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
      textAlign: 'center',
    },
  });
}
