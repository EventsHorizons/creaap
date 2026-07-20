import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { MatchReason } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout } from '@design-system/theme';
import { mediaOverlay } from './overlay-tokens';
import type { SemanticTheme } from '@design-system/theme/palettes';

export interface MatchReasonHintProps {
  reasons?: MatchReason[];
  inverted?: boolean;
}

function pickReason(reasons?: MatchReason[]): MatchReason | undefined {
  if (!reasons?.length) return undefined;
  const dna = reasons.find((r) => r.key === 'dna-seed');
  if (dna) return dna;
  return reasons.find((r) => r.strength === 'primary') ?? reasons[0];
}

export function MatchReasonHint({ reasons, inverted = false }: MatchReasonHintProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme, inverted), [theme, inverted]);
  const reason = pickReason(reasons);
  if (!reason) return null;

  const isDna = reason.key === 'dna-seed';

  return (
    <View
      style={[styles.wrap, isDna && styles.wrapDna]}
      accessibilityRole="text"
      accessibilityLabel={reason.label}
    >
      <Text style={[styles.label, isDna && styles.labelDna]} numberOfLines={1}>
        {reason.label}
      </Text>
    </View>
  );
}

function createStyles(theme: SemanticTheme, inverted: boolean) {
  return StyleSheet.create({
    wrap: {
      alignSelf: 'flex-start',
      maxWidth: '100%',
      paddingHorizontal: layout.space.sm,
      paddingVertical: layout.space.xs,
      borderRadius: layout.radius.sm,
      backgroundColor: inverted ? mediaOverlay.chipBg : theme.cardSurface,
      borderWidth: 1,
      borderColor: inverted ? mediaOverlay.chipBorder : theme.hairlineBorder,
    },
    wrapDna: {
      borderColor: inverted ? mediaOverlay.chipBorderStrong : theme.chipBorder,
      backgroundColor: inverted ? mediaOverlay.chipBgStrong : theme.chipSurface,
    },
    label: {
      ...typography.label,
      textTransform: 'none',
      letterSpacing: -0.05,
      color: inverted ? mediaOverlay.hintLabel : theme.secondaryText,
    },
    labelDna: {
      fontFamily: fonts.sansMedium,
      color: inverted ? mediaOverlay.hintLabelStrong : theme.primaryText,
    },
  });
}
