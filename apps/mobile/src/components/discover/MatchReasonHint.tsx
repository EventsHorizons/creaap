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

export function MatchReasonHint({ reasons, inverted = false }: MatchReasonHintProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme, inverted), [theme, inverted]);
  const primary = reasons?.find((r) => r.strength === 'primary') ?? reasons?.[0];
  if (!primary) return null;

  return (
    <View style={styles.wrap} accessibilityRole="text">
      <Text style={styles.label} numberOfLines={1}>
        {primary.label}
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
    label: {
      fontFamily: fonts.sansRegular,
      fontSize: 11,
      lineHeight: 14,
      letterSpacing: -0.05,
      color: inverted ? 'rgba(246, 242, 236, 0.82)' : theme.secondaryText,
    },
  });
}
