import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';

/** Theme-aware canvas — Ivory (light) / Ink (dark), content-first */
export function AppBackground() {
  const { theme } = useTheme();
  return (
    <View
      style={[styles.root, { backgroundColor: theme.background }]}
      pointerEvents="none"
    />
  );
}

/** @deprecated Use AppBackground */
export const AuroraBackground = AppBackground;

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
  },
});
