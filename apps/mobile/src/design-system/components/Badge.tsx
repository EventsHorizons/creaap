import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { layout, typography, fonts } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';

export type BadgeVariant = 'default' | 'accent' | 'success' | 'warning' | 'error';

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: StyleProp<ViewStyle>;
}

export function Badge({ label, variant = 'default', style }: BadgeProps) {
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(colors, theme, variant), [colors, theme, variant]);

  return (
    <View style={[styles.base, style]} accessibilityRole="text">
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

function createStyles(colors: ColorPalette, theme: ColorPalette['scheme'], variant: BadgeVariant) {
  const palette = (() => {
    switch (variant) {
      case 'accent':
        return { bg: `${theme.coral}22`, fg: theme.coral, border: `${theme.coral}44` };
      case 'success':
        return { bg: `${theme.mint}22`, fg: theme.mint, border: `${theme.mint}44` };
      case 'warning':
        return { bg: `${theme.rewardAmber}22`, fg: theme.rewardAmber, border: `${theme.rewardAmber}44` };
      case 'error':
        return { bg: `${theme.destructive}22`, fg: theme.destructive, border: `${theme.destructive}44` };
      default:
        return { bg: colors.bg.secondary, fg: colors.text.secondary, border: colors.border.subtle };
    }
  })();

  return StyleSheet.create({
    base: {
      alignSelf: 'flex-start',
      paddingHorizontal: layout.space.sm,
      paddingVertical: layout.space.xs,
      borderRadius: layout.radius.pill,
      backgroundColor: palette.bg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: palette.border,
    },
    label: {
      ...typography.label,
      fontFamily: fonts.monoMedium,
      textTransform: 'none' as const,
      letterSpacing: 0.2,
      color: palette.fg,
    },
  });
}
