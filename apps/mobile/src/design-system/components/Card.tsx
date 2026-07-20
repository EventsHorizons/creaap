import React, { useMemo } from 'react';
import { View, StyleSheet, ViewStyle, Pressable, PressableProps } from 'react-native';
import { layout, hairlineWidth } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';

interface CardProps extends PressableProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padded?: boolean;
  variant?: 'elevated' | 'flat' | 'outline' | 'media';
}

export function Card({
  children,
  style,
  padded = true,
  variant = 'outline',
  onPress,
  ...pressable
}: CardProps) {
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(colors, theme), [colors, theme]);

  const cardStyle = [
    styles.base,
    variant === 'elevated' && styles.elevated,
    variant === 'outline' && styles.outline,
    variant === 'flat' && styles.flat,
    variant === 'media' && styles.media,
    padded && styles.padded,
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [...cardStyle, pressed && styles.pressed]}
        {...pressable}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

function createStyles(colors: ColorPalette, theme: import('@design-system/theme/palettes').SemanticTheme) {
  return StyleSheet.create({
    base: {
      borderRadius: layout.radius.card,
      overflow: 'hidden',
    },
    outline: {
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    elevated: {
      backgroundColor: colors.bg.elevated,
    },
    flat: {
      backgroundColor: colors.bg.muted,
    },
    media: {
      backgroundColor: colors.bg.elevated,
      borderRadius: layout.radius.media,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    padded: { padding: layout.space.lg },
    pressed: {
      backgroundColor: colors.surface.pressed,
      borderColor: `${theme.amethyst}33`,
    },
  });
}
