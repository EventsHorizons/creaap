import React, { useState, useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { AppIcon } from '@/components/icons';
import { useTheme } from '@/theme/ThemeContext';
import { layout, hairlineWidth } from '@/theme';
import type { SemanticTheme } from '@/theme/palettes';

interface SendButtonProps {
  onPress: () => void;
  disabled?: boolean;
}

export function SendButton({ onPress, disabled }: SendButtonProps) {
  const { theme, colors } = useTheme();
  const styles = useMemo(() => createStyles(theme, colors.surface.pressed), [theme, colors.surface.pressed]);
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      disabled={disabled}
      style={[styles.btn, pressed && !disabled && styles.btnPressed, disabled && styles.disabled]}
      accessibilityRole="button"
      accessibilityLabel="Enviar mensaje"
    >
      <AppIcon name="send" size={18} color={theme.primaryText} />
    </Pressable>
  );
}

function createStyles(theme: SemanticTheme, pressBg: string) {
  return StyleSheet.create({
    btn: {
      width: 36,
      height: 36,
      borderRadius: layout.radius.sm,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'transparent',
      borderWidth: hairlineWidth,
      borderColor: theme.hairlineBorder,
    },
    btnPressed: {
      backgroundColor: pressBg,
    },
    disabled: { opacity: 0.4 },
  });
}
