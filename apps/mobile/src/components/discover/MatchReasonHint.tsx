import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { MatchReason } from '@creaap/types';
import { useTheme } from '@/theme/ThemeContext';
import { fonts, layout } from '@/theme';
import type { SemanticTheme } from '@/theme/palettes';

interface MatchReasonHintProps {
  reasons?: MatchReason[];
  inverted?: boolean;
}

function pickReason(reasons?: MatchReason[]): MatchReason | undefined {
  if (!reasons?.length) return undefined;
  // Prefer CreativeDNA seed tip when present (Entrega 06/07).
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
      paddingVertical: 4,
      borderRadius: layout.radius.sm,
      backgroundColor: inverted ? 'rgba(255, 255, 255, 0.1)' : theme.cardSurface,
      borderWidth: 1,
      borderColor: inverted ? 'rgba(255, 255, 255, 0.14)' : theme.hairlineBorder,
    },
    wrapDna: {
      borderColor: inverted ? 'rgba(246, 242, 236, 0.28)' : theme.chipBorder,
      backgroundColor: inverted ? 'rgba(255, 255, 255, 0.14)' : theme.chipSurface,
    },
    label: {
      fontFamily: fonts.sansRegular,
      fontSize: 11,
      lineHeight: 14,
      letterSpacing: -0.05,
      color: inverted ? 'rgba(246, 242, 236, 0.82)' : theme.secondaryText,
    },
    labelDna: {
      fontFamily: fonts.sansMedium,
      color: inverted ? 'rgba(246, 242, 236, 0.92)' : theme.primaryText,
    },
  });
}
