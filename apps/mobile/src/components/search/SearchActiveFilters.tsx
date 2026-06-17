import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { AppIcon, TabIcons } from '@/components/ui/Icon';
import { filterChipLabels, type SearchFilterState } from './searchFilters';

interface SearchActiveFiltersProps {
  filters: SearchFilterState;
  onRemove: (key: keyof SearchFilterState) => void;
  onClearAll: () => void;
}

export function SearchActiveFilters({ filters, onRemove, onClearAll }: SearchActiveFiltersProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const chips = filterChipLabels(filters);

  if (chips.length === 0) return null;

  return (
    <View style={styles.wrap}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.rail}
        keyboardShouldPersistTaps="handled"
      >
        {chips.map(({ key, label }) => (
          <Pressable
            key={key}
            style={styles.chip}
            onPress={() => onRemove(key)}
            accessibilityRole="button"
            accessibilityLabel={`Quitar filtro ${label}`}
          >
            <Text style={styles.chipText}>{label}</Text>
            <AppIcon name={TabIcons.close} size={12} color={colors.text.secondary} />
          </Pressable>
        ))}
        <Pressable onPress={onClearAll} hitSlop={8}>
          <Text style={styles.clearAll}>Limpiar</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      paddingBottom: spacing.sm,
    },
    rail: {
      paddingHorizontal: spacing.lg,
      gap: spacing.sm,
      alignItems: 'center',
    },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: 6,
      borderRadius: 999,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.strong,
    },
    chipText: {
      ...typography.caption,
      color: colors.text.primary,
    },
    clearAll: {
      ...typography.caption,
      color: colors.text.secondary,
      paddingHorizontal: spacing.sm,
    },
  });
}
