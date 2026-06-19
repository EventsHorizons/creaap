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
import { spacing, typography, fonts, radius } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';

type AuthStepShellProps = {
  step: number;
  totalSteps: number;
  phaseLabel?: string;
  title: string;
  subtitle: string;
  hint?: string;
  children: ReactNode;
  canContinue: boolean;
  continueLabel?: string;
  onContinue: () => void;
  onBack?: () => void;
  loading?: boolean;
  footerExtra?: ReactNode;
};

export function AuthStepShell({
  step,
  totalSteps,
  phaseLabel = 'Cuenta',
  title,
  subtitle,
  hint,
  children,
  canContinue,
  continueLabel = 'Continuar',
  onContinue,
  onBack,
  loading,
  footerExtra,
}: AuthStepShellProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.progress}>
        <View style={styles.progressRow}>
          <Text style={styles.phase}>{phaseLabel}</Text>
          <Text style={styles.stepCount}>
            {step + 1}/{totalSteps}
          </Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${((step + 1) / totalSteps) * 100}%` }]} />
        </View>
      </View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          {hint ? <Text style={styles.hint}>{hint}</Text> : null}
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
    progress: { gap: spacing.sm, paddingHorizontal: spacing.xl, paddingTop: spacing.lg },
    progressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    phase: { ...typography.label, fontFamily: fonts.semiBold, color: colors.text.primary },
    stepCount: { ...typography.caption, color: colors.text.muted },
    track: {
      height: 2,
      borderRadius: radius.full,
      backgroundColor: colors.border.subtle,
      overflow: 'hidden',
    },
    fill: { height: '100%', backgroundColor: colors.text.primary },
    content: { paddingHorizontal: spacing.xl, paddingBottom: spacing['2xl'], gap: spacing.xs },
    title: { ...typography.h1, color: colors.text.primary, marginTop: spacing.md },
    subtitle: { ...typography.body, color: colors.text.secondary, lineHeight: 22 },
    hint: { ...typography.caption, color: colors.text.muted, marginBottom: spacing.md },
    body: { gap: spacing.md, marginTop: spacing.md },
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
