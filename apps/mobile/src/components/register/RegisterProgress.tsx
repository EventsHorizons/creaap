import { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import {
  REGISTER_TOTAL_STEPS,
  getPhaseForStep,
} from './registerConstants';

interface RegisterProgressProps {
  step: number;
}

export function RegisterProgress({ step }: RegisterProgressProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const phase = getPhaseForStep(step);

  return (
    <View
      style={styles.wrap}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: REGISTER_TOTAL_STEPS, now: step + 1 }}
    >
      <View style={styles.row}>
        <Text style={styles.phase}>{phase.label}</Text>
        <Text style={styles.stepText}>
          {step + 1}/{REGISTER_TOTAL_STEPS}
        </Text>
      </View>

      <View style={styles.dots}>
        {Array.from({ length: REGISTER_TOTAL_STEPS }, (_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index <= step && styles.dotActive,
              index === step && styles.dotCurrent,
            ]}
          />
        ))}
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${((step + 1) / REGISTER_TOTAL_STEPS) * 100}%` }]} />
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      gap: spacing.sm,
      paddingHorizontal: spacing.xl,
      paddingTop: spacing.lg,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    phase: {
      ...typography.label,
      fontFamily: fonts.semiBold,
      color: colors.text.primary,
    },
    stepText: {
      ...typography.caption,
      color: colors.text.muted,
    },
    dots: {
      flexDirection: 'row',
      gap: 6,
      justifyContent: 'center',
    },
    dot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: colors.border.subtle,
    },
    dotActive: {
      backgroundColor: colors.text.muted,
    },
    dotCurrent: {
      width: 18,
      backgroundColor: colors.text.primary,
    },
    track: {
      height: 2,
      borderRadius: radius.full,
      backgroundColor: colors.border.subtle,
      overflow: 'hidden',
    },
    fill: {
      height: '100%',
      borderRadius: radius.full,
      backgroundColor: colors.text.primary,
    },
  });
}
