import React, { useState, useMemo } from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import { layout } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';

interface PressableSurfaceProps {
  onPress?: () => void;
  selected?: boolean;
  children: React.ReactNode;
  style?: ViewStyle;
}

export function PressableSurface({ onPress, selected, children, style }: PressableSurfaceProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[styles.base, selected && styles.selected, pressed && styles.pressed, style]}
    >
      {children}
    </Pressable>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    base: {
      backgroundColor: colors.bg.elevated,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      borderRadius: layout.radius.md,
    },
    selected: {
      borderColor: colors.border.strong,
      backgroundColor: colors.bg.secondary,
    },
    pressed: {
      backgroundColor: colors.surface.pressed,
      borderColor: colors.border.default,
    },
  });
}
