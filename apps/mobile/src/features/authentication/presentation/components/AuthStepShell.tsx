import { useMemo, ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Screen } from '@design-system/components/ScreenHeader';
import { Button } from '@design-system/components/Button';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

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
              variant="primary"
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
    progress: { gap: layout.space.sm, paddingHorizontal: layout.space.xl, paddingTop: layout.space.lg },
    progressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    phase: { ...typography.label, fontFamily: fonts.sansSemiBold, color: colors.text.primary },
    stepCount: { ...typography.caption, color: colors.text.muted },
    track: {
      height: 2,
      borderRadius: layout.radius.pill,
      backgroundColor: colors.border.subtle,
      overflow: 'hidden',
    },
    fill: { height: '100%', backgroundColor: colors.text.primary },
    content: { paddingHorizontal: layout.space.xl, paddingBottom: layout.space['2xl'], gap: layout.space.xs },
    title: { ...typography.h1, color: colors.text.primary, marginTop: layout.space.md },
    subtitle: { ...typography.body, color: colors.text.secondary, lineHeight: 22 },
    hint: { ...typography.caption, color: colors.text.muted, marginBottom: layout.space.md },
    body: { gap: layout.space.md, marginTop: layout.space.md },
    footer: {
      padding: layout.space.xl,
      gap: layout.space.sm,
      borderTopWidth: 1,
      borderTopColor: colors.border.subtle,
    },
    footerRow: { flexDirection: 'row', gap: layout.space.sm, alignItems: 'center' },
    backBtn: { flex: 1 },
    continueBtn: { flex: 2 },
  });
}
