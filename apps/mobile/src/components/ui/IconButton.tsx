import React, { useMemo } from 'react';
import { Pressable, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { layout, hairlineWidth, iconButtonSizes, type IconButtonSize } from '@/theme';
import type { SemanticTheme } from '@/theme/palettes';
import { wrapPressForWeb } from '@/utils/webA11y';

export type IconButtonVariant = 'ghost' | 'outline';

interface IconButtonProps {
  onPress?: () => void;
  children: React.ReactNode;
  size?: number | IconButtonSize;
  variant?: IconButtonVariant;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  disabled?: boolean;
}

export function IconButton({
  onPress,
  children,
  size = 'md',
  variant = 'ghost',
  style,
  accessibilityLabel,
  disabled,
}: IconButtonProps) {
  const { theme, colors } = useTheme();
  const dimension = typeof size === 'number' ? size : iconButtonSizes[size];
  const styles = useMemo(
    () => createStyles(theme, colors.surface.pressed, dimension, variant),
    [theme, colors.surface.pressed, dimension, variant],
  );

  return (
    <Pressable
      onPress={onPress ? wrapPressForWeb(onPress) : undefined}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.base,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}

function createStyles(
  theme: SemanticTheme,
  ghostPressBg: string,
  size: number,
  variant: IconButtonVariant,
) {
  return StyleSheet.create({
    base: {
      width: size,
      height: size,
      borderRadius: layout.radius.sm,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'transparent',
      borderWidth: variant === 'outline' ? hairlineWidth : 0,
      borderColor: theme.hairlineBorder,
    },
    pressed: {
      backgroundColor: ghostPressBg,
    },
    disabled: {
      opacity: 0.45,
    },
  });
}
