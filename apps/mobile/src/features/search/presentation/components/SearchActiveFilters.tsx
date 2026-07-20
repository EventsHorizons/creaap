import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon, TabIcons } from '@design-system/icons';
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
      paddingBottom: layout.space.sm,
    },
    rail: {
      paddingHorizontal: layout.space.lg,
      gap: layout.space.sm,
      alignItems: 'center',
    },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.xs,
      paddingHorizontal: layout.space.md,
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
      paddingHorizontal: layout.space.sm,
    },
  });
}
