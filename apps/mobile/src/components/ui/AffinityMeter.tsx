import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { radius, typography, fonts, spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { ColorPalette } from '@/theme/palettes';

interface AffinityMeterProps {
  score: number;
  compact?: boolean;
  inverted?: boolean;
}

export function AffinityMeter({ score, compact, inverted }: AffinityMeterProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const clamped = Math.max(0, Math.min(100, score));

  return (
    <View style={[styles.container, compact && styles.compact]}>
      {!compact && <Text style={[styles.label, inverted && styles.labelInverted]}>Afinidad</Text>}
      <View style={[styles.track, inverted && styles.trackInverted]}>
        <View style={[styles.fill, inverted && styles.fillInverted, { width: `${clamped}%` }]} />
      </View>
      <Text style={[styles.score, inverted && styles.scoreInverted]}>{clamped}%</Text>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: { gap: spacing.sm },
    compact: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    label: { ...typography.label, color: colors.text.muted },
    labelInverted: { color: 'rgba(255,255,255,0.6)' },
    track: {
      height: 3,
      backgroundColor: colors.border.subtle,
      borderRadius: radius.full,
      overflow: 'hidden',
      flex: 1,
    },
    trackInverted: { backgroundColor: 'rgba(255,255,255,0.2)' },
    fill: {
      height: '100%',
      backgroundColor: colors.text.primary,
      borderRadius: radius.full,
    },
    fillInverted: { backgroundColor: colors.text.inverse },
    score: {
      ...typography.caption,
      fontFamily: fonts.medium,
      color: colors.text.secondary,
    },
    scoreInverted: { color: 'rgba(255,255,255,0.85)' },
  });
}
