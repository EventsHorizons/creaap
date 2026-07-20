import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Chip } from '@design-system/components/Chip';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { FEED_DISCIPLINE_FILTERS, type FeedDisciplineFilter } from './constants';

interface FeedFilterRailProps {
  selected: FeedDisciplineFilter;
  onSelect: (filter: FeedDisciplineFilter) => void;
}

export function FeedFilterRail({ selected, onSelect }: FeedFilterRailProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const handleSelect = (filter: FeedDisciplineFilter) => {
    if (filter === selected) return;
    Haptics.selectionAsync().catch(() => undefined);
    onSelect(filter);
  };

  return (
    <View style={styles.wrap}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {FEED_DISCIPLINE_FILTERS.map((filter) => (
          <Chip
            key={filter}
            label={filter}
            selected={selected === filter}
            onPress={() => handleSelect(filter)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      paddingBottom: layout.space.sm,
    },
    content: {
      paddingHorizontal: layout.space.lg,
      gap: layout.space.sm,
      flexDirection: 'row',
      alignItems: 'center',
    },
  });
}
