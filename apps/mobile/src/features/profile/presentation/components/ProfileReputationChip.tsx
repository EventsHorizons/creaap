import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import type { ReputationTier } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon } from '@design-system/icons';
import { REPUTATION_TIER_LABELS } from './constants';

interface ProfileReputationChipProps {
  score: number;
  tier: ReputationTier;
}

export function ProfileReputationChip({ score, tier }: ProfileReputationChipProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const label = REPUTATION_TIER_LABELS[tier] ?? REPUTATION_TIER_LABELS.EMERGING;

  return (
    <View style={styles.chip} accessibilityLabel={`Reputación ${label}, ${score} puntos`}>
      <AppIcon name="sparkles" size={11} color={colors.text.secondary} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.dot} />
      <Text style={styles.score}>{score}</Text>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      paddingHorizontal: layout.space.sm,
      paddingVertical: 4,
      borderRadius: 999,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    label: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      fontSize: 11,
      color: colors.text.secondary,
    },
    dot: {
      width: 3,
      height: 3,
      borderRadius: 1.5,
      backgroundColor: colors.text.muted,
    },
    score: {
      ...typography.caption,
      fontFamily: fonts.sansSemiBold,
      fontSize: 11,
      color: colors.text.primary,
    },
  });
}
