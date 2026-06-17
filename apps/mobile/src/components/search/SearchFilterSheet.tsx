import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TouchableWithoutFeedback,
} from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { AppModal } from '@/components/ui/AppModal';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, hairlineWidth, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { AppIcon, TabIcons } from '@/components/ui/Icon';
import {
  SEARCH_CONTENT_TYPES,
  SEARCH_DISCIPLINES,
  SEARCH_FORMATS,
  SEARCH_FORMAT_LABELS,
  SEARCH_LOCATIONS,
  SEARCH_STYLES,
  SEARCH_TIERS,
  type SearchFilterState,
} from './searchFilters';

interface SearchFilterSheetProps {
  visible: boolean;
  filters: SearchFilterState;
  onChange: (filters: SearchFilterState) => void;
  onClose: () => void;
  onApply: () => void;
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={{ gap: spacing.sm }}>
      <Text style={{ ...typography.label, color: colors.text.muted }}>{title}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>{children}</View>
    </View>
  );
}

export function SearchFilterSheet({
  visible,
  filters,
  onChange,
  onClose,
  onApply,
}: SearchFilterSheetProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const patch = (partial: Partial<SearchFilterState>) => onChange({ ...filters, ...partial });

  return (
    <AppModal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View entering={FadeIn.duration(180)} style={styles.backdrop} />
      </TouchableWithoutFeedback>
      <Animated.View entering={SlideInDown.duration(240)} style={styles.sheet}>
        <View style={styles.header}>
          <Text style={styles.title}>Filtros</Text>
          <IconButton onPress={onClose} accessibilityLabel="Cerrar">
            <AppIcon name={TabIcons.close} size={18} />
          </IconButton>
        </View>

        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          <FilterGroup title="Ordenar">
            <Chip
              label="Recientes"
              selected={filters.sortBy !== 'affinity'}
              onPress={() => patch({ sortBy: undefined })}
            />
            <Chip
              label="Alta afinidad"
              selected={filters.sortBy === 'affinity'}
              onPress={() => patch({ sortBy: 'affinity' })}
            />
          </FilterGroup>

          <FilterGroup title="Disciplina">
            {SEARCH_DISCIPLINES.map((d) => (
              <Chip
                key={d}
                label={d}
                selected={filters.discipline === d}
                onPress={() => patch({ discipline: filters.discipline === d ? undefined : d })}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Estilo">
            {SEARCH_STYLES.map((s) => (
              <Chip
                key={s}
                label={s}
                selected={filters.style === s}
                onPress={() => patch({ style: filters.style === s ? undefined : s })}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Formato">
            {SEARCH_FORMATS.map((f) => (
              <Chip
                key={f}
                label={SEARCH_FORMAT_LABELS[f] ?? f}
                selected={filters.format === f}
                onPress={() => patch({ format: filters.format === f ? undefined : f })}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Tipo de contenido">
            {SEARCH_CONTENT_TYPES.map((c) => (
              <Chip
                key={c.id}
                label={c.label}
                selected={filters.contentType === c.id}
                onPress={() =>
                  patch({ contentType: filters.contentType === c.id ? undefined : c.id })
                }
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Ubicación">
            {SEARCH_LOCATIONS.map((loc) => (
              <Chip
                key={loc}
                label={loc}
                selected={filters.location === loc}
                onPress={() => patch({ location: filters.location === loc ? undefined : loc })}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Experiencia">
            {SEARCH_TIERS.map((t) => (
              <Chip
                key={t.id}
                label={t.label}
                selected={filters.experienceTier === t.id}
                onPress={() =>
                  patch({ experienceTier: filters.experienceTier === t.id ? undefined : t.id })
                }
              />
            ))}
          </FilterGroup>
        </ScrollView>

        <View style={styles.footer}>
          <Pressable
            onPress={() => onChange({})}
            style={styles.secondaryBtn}
            accessibilityRole="button"
          >
            <Text style={styles.secondaryText}>Restablecer</Text>
          </Pressable>
          <Pressable onPress={onApply} style={styles.primaryBtn} accessibilityRole="button">
            <Text style={styles.primaryText}>Aplicar</Text>
          </Pressable>
        </View>
      </Animated.View>
    </AppModal>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.4)',
    },
    sheet: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      maxHeight: '88%',
      borderTopLeftRadius: radius['2xl'],
      borderTopRightRadius: radius['2xl'],
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: spacing.lg,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
    },
    title: { ...typography.h3, color: colors.text.primary },
    body: {
      padding: spacing.lg,
      gap: spacing.xl,
      paddingBottom: spacing['2xl'],
    },
    footer: {
      flexDirection: 'row',
      gap: spacing.md,
      padding: spacing.lg,
      borderTopWidth: hairlineWidth,
      borderTopColor: colors.border.subtle,
    },
    secondaryBtn: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: spacing.md,
      borderRadius: radius.lg,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    secondaryText: {
      ...typography.bodyMedium,
      color: colors.text.secondary,
    },
    primaryBtn: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: spacing.md,
      borderRadius: radius.lg,
      backgroundColor: colors.text.primary,
    },
    primaryText: {
      ...typography.bodyMedium,
      fontFamily: fonts.semiBold,
      color: colors.text.inverse,
    },
  });
}
