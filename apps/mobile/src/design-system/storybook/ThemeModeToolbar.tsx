import React, { useCallback } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ThemePreference } from '@design-system/theme/themeStore';
import { layout, typography, fonts, hairlineWidth } from '@design-system/theme';

const MODES: { id: ThemePreference; label: string }[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'highContrast', label: 'HC' },
];

/** Theme switcher for Storybook / DS catalog */
export function ThemeModeToolbar() {
  const { colors, preference, setPreference } = useTheme();
  const styles = createStyles(colors);

  const select = useCallback(
    (mode: ThemePreference) => {
      void setPreference(mode);
    },
    [setPreference],
  );

  return (
    <View style={styles.bar}>
      <Text style={styles.label}>Theme</Text>
      <View style={styles.row}>
        {MODES.map((mode) => {
          const active = preference === mode.id;
          return (
            <Pressable
              key={mode.id}
              onPress={() => select(mode.id)}
              style={[styles.chip, active && styles.chipActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`Tema ${mode.label}`}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>{mode.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useTheme>['colors']) {
  return StyleSheet.create({
    bar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.sm,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      gap: layout.space.md,
    },
    label: {
      ...typography.caption,
      fontFamily: fonts.monoMedium,
      color: colors.text.secondary,
      textTransform: 'uppercase',
      letterSpacing: 0.6,
    },
    row: {
      flexDirection: 'row',
      gap: layout.space.xs,
    },
    chip: {
      paddingHorizontal: layout.space.sm,
      paddingVertical: 6,
      borderRadius: layout.radius.sm,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      minWidth: 44,
      alignItems: 'center',
    },
    chipActive: {
      backgroundColor: colors.interactive.primaryBg,
      borderColor: colors.interactive.primaryBg,
    },
    chipText: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
    },
    chipTextActive: {
      color: colors.interactive.primaryFg,
    },
  });
}
