import { useMemo, ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Screen } from '@/components/ui/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { RegisterProgress } from './RegisterProgress';
import { STEP_HINTS, STEP_SUBTITLES, STEP_TITLES, getPhaseForStep } from './registerConstants';

interface RegisterStepShellProps {
  step: number;
  children: ReactNode;
  canContinue: boolean;
  continueLabel?: string;
  onContinue: () => void;
  onBack?: () => void;
  loading?: boolean;
  footerExtra?: ReactNode;
  headerExtra?: ReactNode;
}

export function RegisterStepShell({
  step,
  children,
  canContinue,
  continueLabel = 'Continuar',
  onContinue,
  onBack,
  loading,
  footerExtra,
  headerExtra,
}: RegisterStepShellProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const phase = getPhaseForStep(step);

  return (
    <Screen edges={['top', 'bottom']}>
      <RegisterProgress step={step} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.eyebrow}>{phase.label}</Text>
          <Text style={styles.title}>{STEP_TITLES[step]}</Text>
          <Text style={styles.subtitle}>{STEP_SUBTITLES[step]}</Text>
          <Text style={styles.hint}>{STEP_HINTS[step]}</Text>
          {headerExtra}
          <View style={styles.body}>{children}</View>
        </ScrollView>
        <View style={styles.footer}>
          {footerExtra}
          <View style={styles.footerRow}>
            {onBack ? (
              <Button title="Atrás" variant="ghost" onPress={onBack} style={styles.backBtn} />
            ) : (
              <View style={styles.backBtn} />
            )}
            <Button
              title={continueLabel}
              onPress={onContinue}
              loading={loading}
              disabled={!canContinue}
              variant="dark"
              style={styles.continueBtn}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    flex: { flex: 1 },
    content: {
      paddingHorizontal: spacing.xl,
      paddingBottom: spacing['2xl'],
      gap: spacing.xs,
    },
    eyebrow: {
      ...typography.caption,
      fontFamily: fonts.medium,
      color: colors.text.muted,
      marginTop: spacing.md,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
    },
    title: {
      ...typography.h1,
      color: colors.text.primary,
      marginTop: spacing.xs,
    },
    subtitle: {
      ...typography.body,
      color: colors.text.secondary,
      lineHeight: 22,
    },
    hint: {
      ...typography.caption,
      color: colors.text.muted,
      marginBottom: spacing.md,
      lineHeight: 18,
    },
    body: { gap: spacing.md },
    footer: {
      padding: spacing.xl,
      gap: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.border.subtle,
    },
    footerRow: { flexDirection: 'row', gap: spacing.sm, alignItems: 'center' },
    backBtn: { flex: 1 },
    continueBtn: { flex: 2 },
  });
}
