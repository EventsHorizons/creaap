import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import type { ThemePreference } from '@/stores/themeStore';
import { typography, spacing, radius, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { Chip } from './Chip';

const OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
  { value: 'system', label: 'Sistema' },
];

export function ThemeSelector() {
  const { preference, setPreference, colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Apariencia</Text>
      <View style={styles.row}>
        {OPTIONS.map((opt) => (
          <Chip
            key={opt.value}
            label={opt.label}
            selected={preference === opt.value}
            onPress={() => setPreference(opt.value)}
          />
        ))}
      </View>
      <Text style={styles.hint}>
        {preference === 'system'
          ? 'Sigue la configuración de tu dispositivo.'
          : preference === 'dark'
            ? 'Interfaz oscura activa.'
            : 'Interfaz clara activa.'}
      </Text>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: spacing.sm },
    label: {
      ...typography.label,
      color: colors.text.muted,
      marginBottom: spacing.xs,
    },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    hint: {
      ...typography.caption,
      fontFamily: fonts.regular,
      color: colors.text.muted,
      marginTop: spacing.xs,
    },
  });
}
