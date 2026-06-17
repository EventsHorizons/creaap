import React, { useMemo } from 'react';
import { Pressable, Text, StyleSheet, View, ViewStyle } from 'react-native';
import { layout, typography, fonts, hairlineWidth } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { ColorPalette } from '@/theme/palettes';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export function Chip({ label, selected, onPress }: ChipProps) {
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(colors, theme), [colors, theme]);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.chipSelected,
        pressed && !selected && styles.chipPressed,
      ]}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <Text
        style={[
          styles.text,
          selected && styles.textSelected,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function ChipGrid({
  items,
  selected,
  onToggle,
  max,
}: {
  items: string[];
  selected: string[];
  onToggle: (item: string) => void;
  max?: number;
}) {
  return (
    <View style={gridStyles.wrap}>
      {items.map((item) => (
        <Chip
          key={item}
          label={item}
          selected={selected.includes(item)}
          onPress={() => {
            if (max && !selected.includes(item) && selected.length >= max) return;
            onToggle(item);
          }}
        />
      ))}
    </View>
  );
}

function createStyles(colors: ColorPalette, theme: import('@/theme/palettes').SemanticTheme) {
  return StyleSheet.create({
    chip: {
      paddingHorizontal: layout.space.lg,
      paddingVertical: 8,
      borderRadius: layout.radius.pill,
      backgroundColor: theme.chipSurface,
      borderWidth: hairlineWidth,
      borderColor: theme.chipBorder,
    },
    chipPressed: {
      backgroundColor: colors.surface.pressed,
    },
    chipSelected: {
      backgroundColor: `${theme.amethyst}14`,
      borderColor: `${theme.amethyst}55`,
    },
    text: {
      ...typography.body,
      fontSize: 13,
      fontFamily: fonts.sansMedium,
      letterSpacing: -0.05,
      color: colors.text.secondary,
    },
    textSelected: {
      color: theme.amethyst,
      fontFamily: fonts.sansSemiBold,
    },
  });
}

const gridStyles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: layout.space.sm },
});
