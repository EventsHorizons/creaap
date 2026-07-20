import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { layout, typography, fonts } from '@design-system/theme';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';
import { useToastStore, type ToastVariant } from './toastStore';

/** Mount once near app root — e.g. alongside ExperienceProvider */
export function ToastHost() {
  const message = useToastStore((s) => s.message);
  const variant = useToastStore((s) => s.variant);
  const hide = useToastStore((s) => s.hide);
  const { colors, theme } = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(colors, theme, variant), [colors, theme, variant]);

  if (!message) return null;

  return (
    <View
      style={[styles.host, { bottom: insets.bottom + layout.space.lg }]}
      pointerEvents="box-none"
    >
      <View style={styles.toast} accessibilityRole="alert" accessibilityLiveRegion="polite">
        <Text style={styles.text}>{message}</Text>
        <Text style={styles.dismiss} onPress={hide} accessibilityRole="button">
          Cerrar
        </Text>
      </View>
    </View>
  );
}

function createStyles(colors: ColorPalette, theme: ColorPalette['scheme'], variant: ToastVariant) {
  const accent =
    variant === 'success'
      ? theme.mint
      : variant === 'error'
        ? theme.destructive
        : theme.amethyst;

  return StyleSheet.create({
    host: {
      position: 'absolute',
      left: layout.space.lg,
      right: layout.space.lg,
      alignItems: 'center',
      zIndex: 9999,
      ...Platform.select({ web: { pointerEvents: 'none' as const }, default: {} }),
    },
    toast: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      maxWidth: 420,
      width: '100%',
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.md,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: accent,
    },
    text: {
      ...typography.body,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
      flex: 1,
    },
    dismiss: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}

export { showToast, useToastStore } from './toastStore';
