import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import type { ContentVisibility } from '@/hooks/usePortfolio';

const OPTIONS: { value: ContentVisibility; label: string; hint: string }[] = [
  { value: 'PUBLIC', label: 'Público', hint: 'Visible en el feed y tu perfil' },
  { value: 'UNLISTED', label: 'Sin listar', hint: 'Solo con enlace directo' },
  { value: 'PRIVATE', label: 'Privado', hint: 'Solo tú lo ves' },
];

type Props = {
  value: ContentVisibility;
  onChange: (value: ContentVisibility) => void;
};

export function VisibilityPicker({ value, onChange }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Visibilidad</Text>
      <View style={styles.row}>
        {OPTIONS.map((opt) => {
          const selected = value === opt.value;
          return (
            <Pressable
              key={opt.value}
              onPress={() => onChange(opt.value)}
              style={[styles.chip, selected && styles.chipSelected]}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{opt.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.hint}>{OPTIONS.find((o) => o.value === value)?.hint}</Text>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: { gap: spacing.sm },
    label: { ...typography.label, color: colors.text.secondary },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
    chip: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: colors.border.default,
      backgroundColor: colors.bg.secondary,
    },
    chipSelected: {
      borderColor: colors.border.strong,
      backgroundColor: colors.bg.primary,
    },
    chipText: { ...typography.caption, color: colors.text.secondary },
    chipTextSelected: { color: colors.text.primary, fontWeight: '600' },
    hint: { ...typography.caption, color: colors.text.tertiary },
  });
}
