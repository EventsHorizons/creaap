import { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, hairlineWidth, radius } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { Chip } from '@/components/ui/Chip';
import { AppIcon } from '@/components/ui/Icon';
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
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      gap: spacing.sm,
      alignItems: 'center',
    },
    filterBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.full,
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
