import React, { useMemo, useRef, useEffect } from 'react';
import { View, TextInput, StyleSheet, TextInputProps, Pressable } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, icon, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon, TabIcons } from '@design-system/icons';
import { SEARCH_PLACEHOLDER } from './constants';

interface SearchFieldProps extends Omit<TextInputProps, 'style'> {
  value: string;
  onChangeText: (text: string) => void;
  onClear?: () => void;
  autoFocus?: boolean;
}

export function SearchField({
  value,
  onChangeText,
  onClear,
  autoFocus = true,
  onFocus,
  onBlur,
  ...props
}: SearchFieldProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const inputRef = useRef<TextInput>(null);
  const borderProgress = useSharedValue(autoFocus ? 1 : 0);

  useEffect(() => {
    if (!autoFocus) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 120);
    return () => clearTimeout(timer);
  }, [autoFocus]);

  const borderAnim = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      borderProgress.value,
      [0, 1],
      [colors.border.subtle, colors.border.focus],
    ),
  }));

  const handleFocus: TextInputProps['onFocus'] = (e) => {
    borderProgress.value = withTiming(1, { duration: 180 });
    onFocus?.(e);
  };

  const handleBlur: TextInputProps['onBlur'] = (e) => {
    borderProgress.value = withTiming(value.length > 0 ? 1 : 0, { duration: 180 });
    onBlur?.(e);
  };

  return (
    <Animated.View style={[styles.wrap, borderAnim]}>
      <AppIcon name="search" size={icon.sm} color={colors.text.secondary} />
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChangeText}
        placeholder={SEARCH_PLACEHOLDER}
        placeholderTextColor={colors.text.tertiary}
        style={styles.input}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
        clearButtonMode="never"
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      />
      {value.length > 0 && onClear ? (
        <Pressable
          onPress={onClear}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Borrar búsqueda"
          style={styles.clearBtn}
        >
          <AppIcon name={TabIcons.close} size={16} color={colors.text.secondary} />
        </Pressable>
      ) : null}
    </Animated.View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.sm,
      minHeight: 44,
      paddingHorizontal: layout.space.md,
      borderRadius: layout.radius.md,
      borderWidth: 1,
      backgroundColor: colors.bg.elevated,
    },
    input: {
      flex: 1,
      ...typography.body,
      color: colors.text.primary,
      paddingVertical: layout.space.sm,
    },
    clearBtn: {
      padding: 2,
    },
  });
}
