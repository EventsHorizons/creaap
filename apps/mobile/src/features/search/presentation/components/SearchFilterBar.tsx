import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { Chip } from '@design-system/components/Chip';
import { AppIcon } from '@design-system/icons';
import { SEARCH_DISCIPLINES } from './searchFilters';
import type { SearchFilterState } from './searchFilters';

interface SearchFilterBarProps {
  filters: SearchFilterState;
  onChange: (patch: Partial<SearchFilterState>) => void;
  onOpenSheet: () => void;
}

export function SearchFilterBar({ filters, onChange, onOpenSheet }: SearchFilterBarProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.wrap}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.rail}
        keyboardShouldPersistTaps="handled"
      >
        <Pressable style={styles.filterBtn} onPress={onOpenSheet} accessibilityRole="button">
          <AppIcon name="layers" size={16} color={colors.text.primary} />
          <Text style={styles.filterBtnText}>Filtros</Text>
        </Pressable>
        <Chip
          label="Afinidad"
          selected={filters.sortBy === 'affinity'}
          onPress={() =>
            onChange({ sortBy: filters.sortBy === 'affinity' ? undefined : 'affinity' })
          }
        />
        {SEARCH_DISCIPLINES.slice(0, 6).map((d) => (
          <Chip
            key={d}
            label={d}
            selected={filters.discipline === d}
            onPress={() => onChange({ discipline: filters.discipline === d ? undefined : d })}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    rail: {
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.sm,
      gap: layout.space.sm,
      alignItems: 'center',
    },
    filterBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.xs,
      paddingHorizontal: layout.space.md,
      paddingVertical: layout.space.sm,
      borderRadius: layout.radius.pill,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    filterBtnText: {
      ...typography.caption,
      fontSize: 13,
      color: colors.text.primary,
    },
  });
}
