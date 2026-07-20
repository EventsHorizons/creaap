import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { typography, fonts, layout } from '@design-system/theme';
import { surfaceOverlay } from '@design-system/theme/tokens/surface-overlay';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';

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
    container: { gap: layout.space.sm },
    compact: { flexDirection: 'row', alignItems: 'center', gap: layout.space.md },
    label: { ...typography.label, color: colors.text.muted },
    labelInverted: { color: surfaceOverlay.white60 },
    track: {
      height: 3,
      backgroundColor: colors.border.subtle,
      borderRadius: layout.radius.pill,
      overflow: 'hidden',
      flex: 1,
    },
    trackInverted: { backgroundColor: surfaceOverlay.white20 },
    fill: {
      height: '100%',
      backgroundColor: colors.text.primary,
      borderRadius: layout.radius.pill,
    },
    fillInverted: { backgroundColor: colors.text.inverse },
    score: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
    },
    scoreInverted: { color: surfaceOverlay.white85 },
  });
}
