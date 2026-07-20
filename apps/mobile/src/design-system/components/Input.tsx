import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
  interpolateColor,
} from 'react-native-reanimated';
import { typography, layout } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
}

export function Input({ label, error, hint, style, onFocus, onBlur, ...props }: InputProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [focused, setFocused] = useState(false);
  const borderProgress = useSharedValue(0);

  const borderAnim = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      borderProgress.value,
      [0, 1],
      [colors.border.subtle, colors.border.focus],
    ),
  }));

  const handleFocus = (e: Parameters<NonNullable<TextInputProps['onFocus']>>[0]) => {
    setFocused(true);
    borderProgress.value = withTiming(1, { duration: 180 });
    onFocus?.(e);
  };

  const handleBlur = (e: Parameters<NonNullable<TextInputProps['onBlur']>>[0]) => {
    setFocused(false);
    borderProgress.value = withTiming(0, { duration: 180 });
    onBlur?.(e);
  };

  return (
    <View style={styles.container}>
      {label ? <Text style={[styles.label, focused && styles.labelFocused]}>{label}</Text> : null}
      <Animated.View style={[styles.inputWrap, borderAnim, error && styles.inputError]}>
        <TextInput
          placeholderTextColor={colors.text.tertiary}
          style={[styles.input, style]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
      </Animated.View>
      {error ? <Text style={styles.error}>{error}</Text> : hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: { gap: layout.space.sm },
    label: {
      ...typography.caption,
      fontFamily: typography.bodyMedium.fontFamily,
      color: colors.text.secondary,
    },
    labelFocused: {
      color: colors.text.primary,
    },
    inputWrap: {
      borderRadius: layout.radius.md,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
    },
    inputError: { borderColor: colors.semantic.error },
    input: {
      ...typography.body,
      paddingHorizontal: layout.space.lg,
      paddingVertical: 14,
      color: colors.text.primary,
      minHeight: 48,
    },
    error: { ...typography.caption, color: colors.semantic.error },
    hint: { ...typography.caption, color: colors.text.muted },
  });
}
