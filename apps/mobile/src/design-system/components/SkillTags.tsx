import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { layout, typography, fonts, hairlineWidth } from '@design-system/theme';
import { surfaceOverlay } from '@design-system/theme/tokens/surface-overlay';
import { useTheme } from '@design-system/theme/ThemeContext';
import type { ColorPalette } from '@design-system/theme/palettes';

interface SkillTagsProps {
  tags: string[];
  maxVisible?: number;
  inverted?: boolean;
}

export function SkillTags({ tags, maxVisible = 4, inverted }: SkillTagsProps) {
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(colors, theme, inverted), [colors, theme, inverted]);
  const visible = tags.slice(0, maxVisible);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {visible.map((tag) => (
        <View key={tag} style={styles.chip}>
          <Text style={styles.chipText}>{tag}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

function createStyles(
  colors: ColorPalette,
  theme: import('@design-system/theme/palettes').SemanticTheme,
  inverted?: boolean,
) {
  return StyleSheet.create({
    row: { gap: layout.space.sm, paddingVertical: 2 },
    chip: {
      backgroundColor: inverted ? surfaceOverlay.white10 : theme.surfaceMuted,
      paddingHorizontal: layout.space.md,
      paddingVertical: 5,
      borderRadius: layout.radius.pill,
      borderWidth: inverted ? 0 : hairlineWidth,
      borderColor: inverted ? 'transparent' : colors.border.subtle,
    },
    chipText: {
      ...typography.mono,
      fontSize: typography.label.fontSize,
      fontFamily: fonts.monoMedium,
      letterSpacing: 0.4,
      textTransform: 'lowercase',
      color: inverted ? surfaceOverlay.chalkSoft : colors.text.secondary,
    },
  });
}

