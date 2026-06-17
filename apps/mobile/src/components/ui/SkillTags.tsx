import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { layout, typography, fonts, hairlineWidth } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { ColorPalette } from '@/theme/palettes';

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
  theme: import('@/theme/palettes').SemanticTheme,
  inverted?: boolean,
) {
  return StyleSheet.create({
    row: { gap: layout.space.sm, paddingVertical: 2 },
    chip: {
      backgroundColor: inverted ? 'rgba(255,255,255,0.1)' : theme.surfaceMuted,
      paddingHorizontal: layout.space.md,
      paddingVertical: 5,
      borderRadius: layout.radius.pill,
      borderWidth: inverted ? 0 : hairlineWidth,
      borderColor: inverted ? 'transparent' : colors.border.subtle,
    },
    chipText: {
      ...typography.mono,
      fontSize: 11,
      fontFamily: fonts.monoMedium,
      letterSpacing: 0.4,
      textTransform: 'lowercase',
      color: inverted ? 'rgba(246, 242, 236, 0.88)' : colors.text.secondary,
    },
  });
}
