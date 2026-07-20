import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import type { ProfileSummary } from '@creaap/types';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { Chip } from '@design-system/components/Chip';
import { AppIcon, TabIcons } from '@design-system/icons';
import {
  SEARCH_CATEGORIES,
  SEARCH_POPULAR_TAGS,
  SEARCH_TRENDING,
} from './constants';

function SectionTitle({ label }: { label: string }) {
  const { colors } = useTheme();
  return <Text style={[stylesStatic.sectionTitle, { color: colors.text.muted }]}>{label}</Text>;
}

interface SearchDiscoverPanelProps {
  recent: string[];
  featured: ProfileSummary[];
  suggestions: string[];
  onSelectQuery: (query: string) => void;
  onRemoveRecent?: (query: string) => void;
  onClearRecent?: () => void;
  onProfile: (username: string) => void;
  onSelectCategory?: (discipline: string) => void;
}

export function SearchDiscoverPanel({
  recent,
  featured,
  suggestions,
  onSelectQuery,
  onRemoveRecent,
  onClearRecent,
  onProfile,
  onSelectCategory,
}: SearchDiscoverPanelProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const trending = suggestions.length > 0 ? suggestions.slice(0, 6) : [...SEARCH_TRENDING];

  return (
    <View style={styles.container}>
      {recent.length > 0 ? (
        <Animated.View entering={FadeInDown.duration(220)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <SectionTitle label="Recientes" />
            {onClearRecent ? (
              <Pressable onPress={onClearRecent} hitSlop={8}>
                <Text style={styles.clearLink}>Borrar todo</Text>
              </Pressable>
            ) : null}
          </View>
          {recent.map((item, index) => (
            <Animated.View key={item} entering={FadeInDown.duration(200).delay(index * 35)}>
              <Pressable
                style={styles.row}
                onPress={() => onSelectQuery(item)}
                accessibilityRole="button"
              >
                <AppIcon name="search" size={16} color={colors.text.secondary} />
                <Text style={styles.rowText} numberOfLines={1}>
                  {item}
                </Text>
                {onRemoveRecent ? (
                  <Pressable
                    onPress={() => onRemoveRecent(item)}
                    hitSlop={8}
                    accessibilityLabel={`Eliminar ${item}`}
                  >
                    <AppIcon name={TabIcons.close} size={14} color={colors.text.tertiary} />
                  </Pressable>
                ) : null}
              </Pressable>
            </Animated.View>
          ))}
        </Animated.View>
      ) : null}

      <Animated.View entering={FadeInDown.duration(220).delay(40)} style={styles.section}>
        <SectionTitle label="Tendencias" />
        <View style={styles.chipRow}>
          {trending.map((item) => (
            <Chip key={item} label={item} onPress={() => onSelectQuery(item)} />
          ))}
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(220).delay(80)} style={styles.section}>
        <SectionTitle label="Etiquetas populares" />
        <View style={styles.chipRow}>
          {(suggestions.length > 0 ? suggestions : SEARCH_POPULAR_TAGS).map((tag) => (
            <Chip key={tag} label={`#${tag.replace(/^#/, '')}`} onPress={() => onSelectQuery(tag)} />
          ))}
        </View>
      </Animated.View>

      {featured.length > 0 ? (
        <Animated.View entering={FadeInDown.duration(220).delay(120)} style={styles.section}>
          <SectionTitle label="Artistas destacados" />
          {featured.slice(0, 6).map((person, index) => (
            <Animated.View key={person.id} entering={FadeInDown.duration(200).delay(120 + index * 30)}>
              <Pressable
                style={styles.personRow}
                onPress={() => onProfile(person.username)}
                accessibilityRole="button"
              >
                {person.avatarUrl ? (
                  <Image source={{ uri: person.avatarUrl }} style={styles.avatar} />
                ) : (
                  <View style={[styles.avatar, styles.avatarPh]} />
                )}
                <View style={styles.personMeta}>
                  <Text style={styles.personName}>{person.displayName}</Text>
                  <Text style={styles.personSub} numberOfLines={1}>
                    @{person.username}
                    {person.disciplines[0] ? ` · ${person.disciplines[0]}` : ''}
                  </Text>
                </View>
                <AppIcon name="chevron-right" size={16} color={colors.text.tertiary} />
              </Pressable>
            </Animated.View>
          ))}
        </Animated.View>
      ) : null}

      <Animated.View entering={FadeInDown.duration(220).delay(160)} style={styles.section}>
        <SectionTitle label="Categorías creativas" />
        <View style={styles.chipRow}>
          {SEARCH_CATEGORIES.map((category) => (
            <Chip
              key={category}
              label={category}
              onPress={() =>
                onSelectCategory ? onSelectCategory(category) : onSelectQuery(category)
              }
            />
          ))}
        </View>
      </Animated.View>
    </View>
  );
}

const stylesStatic = StyleSheet.create({
  sectionTitle: {
    ...typography.label,
    marginBottom: layout.space.sm,
  },
});

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      paddingHorizontal: layout.space.xl,
      paddingBottom: layout.space['2xl'],
      gap: layout.space.xl,
    },
    section: {
      gap: layout.space.xs,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: layout.space.sm,
    },
    clearLink: {
      ...typography.caption,
      color: colors.text.secondary,
    },
    chipRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: layout.space.sm,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingVertical: layout.space.sm,
    },
    rowText: {
      ...typography.body,
      flex: 1,
      color: colors.text.primary,
    },
    personRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingVertical: layout.space.sm,
    },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
    },
    avatarPh: {
      backgroundColor: colors.border.subtle,
    },
    personMeta: {
      flex: 1,
      gap: 2,
    },
    personName: {
      ...typography.bodyMedium,
      color: colors.text.primary,
    },
    personSub: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}
