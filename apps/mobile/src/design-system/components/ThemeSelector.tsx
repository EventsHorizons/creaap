import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ThemePreference } from '@design-system/theme/themeStore';
import { typography, layout, fonts } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { Chip } from './Chip';

const OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
  { value: 'system', label: 'Sistema' },
  { value: 'highContrast', label: 'Alto contraste' },
];

export function ThemeSelector() {
  const { preference, setPreference, colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const hint = (() => {
    switch (preference) {
      case 'system':
        return 'Sigue la configuración de tu dispositivo.';
      case 'dark':
        return 'Interfaz oscura activa.';
      case 'highContrast':
        return 'Máximo contraste para accesibilidad.';
      default:
        return 'Interfaz clara activa.';
    }
  })();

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
      <Text style={styles.hint}>{hint}</Text>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: layout.space.sm },
    label: {
      ...typography.label,
      color: colors.text.muted,
      marginBottom: layout.space.xs,
    },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: layout.space.sm },
    hint: {
      ...typography.caption,
      fontFamily: fonts.sansRegular,
      color: colors.text.muted,
      marginTop: layout.space.xs,
    },
  });
}
