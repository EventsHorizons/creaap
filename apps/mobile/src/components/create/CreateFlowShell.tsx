import { useMemo, ReactNode } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { Screen } from '@/components/ui/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { AppIcon } from '@/components/ui/Icon';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, fonts, radius, layout } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';

type CreateFlowShellProps = {
  step: number;
  totalSteps: number;
  title: string;
  subtitle?: string;
  children: ReactNode;
  primaryLabel: string;
  onPrimary: () => void;
  onBack?: () => void;
  onClose?: () => void;
  primaryDisabled?: boolean;
  loading?: boolean;
  secondaryLabel?: string;
  onSecondary?: () => void;
  footerExtra?: ReactNode;
};

export function CreateFlowShell({
  step,
  totalSteps,
  title,
  subtitle,
  children,
  primaryLabel,
  onPrimary,
  onBack,
  onClose,
  primaryDisabled,
  loading,
  secondaryLabel,
  onSecondary,
  footerExtra,
}: CreateFlowShellProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={styles.header}>
        {onClose ? (
          <Pressable onPress={onClose} hitSlop={12} accessibilityLabel="Cerrar">
            <AppIcon name="x" size={22} color={colors.text.primary} />
          </Pressable>
        ) : (
          <View style={styles.headerSpacer} />
        )}
        <Text style={styles.headerTitle}>Crear</Text>
        <Text style={styles.stepBadge}>
          {step + 1}/{totalSteps}
        </Text>
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${((step + 1) / totalSteps) * 100}%` }]} />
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
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          <View style={styles.body}>{children}</View>
        </ScrollView>

        <View style={styles.footer}>
          {footerExtra}
          {secondaryLabel && onSecondary ? (
            <Button title={secondaryLabel} variant="ghost" onPress={onSecondary} />
          ) : null}
          <View style={styles.footerRow}>
            {onBack ? (
              <Button title="Atrás" variant="outline" onPress={onBack} style={styles.backBtn} />
            ) : (
              <View style={styles.backBtn} />
            )}
            <Button
              title={primaryLabel}
              onPress={onPrimary}
              loading={loading}
              disabled={primaryDisabled}
              variant="dark"
              style={styles.primaryBtn}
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
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.md,
      paddingBottom: spacing.sm,
    },
    headerSpacer: { width: 22 },
    headerTitle: {
      ...typography.label,
      fontFamily: fonts.semiBold,
      color: colors.text.primary,
      letterSpacing: 0.4,
    },
    stepBadge: { ...typography.caption, color: colors.text.muted, minWidth: 32, textAlign: 'right' },
    track: {
      height: 2,
      marginHorizontal: spacing.xl,
      backgroundColor: colors.border.subtle,
      borderRadius: radius.full,
      overflow: 'hidden',
    },
    fill: { height: '100%', backgroundColor: colors.text.primary },
    content: { paddingHorizontal: spacing.xl, paddingBottom: spacing['2xl'] },
    title: { ...typography.h1, color: colors.text.primary, marginTop: spacing.lg },
    subtitle: {
      ...typography.body,
      color: colors.text.secondary,
      marginTop: spacing.xs,
      lineHeight: 22,
    },
    body: { marginTop: spacing.lg, gap: spacing.md },
    footer: {
      padding: spacing.xl,
      gap: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.border.subtle,
    },
    footerRow: { flexDirection: 'row', gap: spacing.sm },
    backBtn: { flex: 1 },
    primaryBtn: { flex: 2 },
  });
}
