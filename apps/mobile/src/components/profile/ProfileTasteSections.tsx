import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, fonts, hairlineWidth } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';

interface ProfileTasteSectionsProps {
  disciplines: string[];
  interests: string[];
  preferredFormats: string[];
  goals: string[];
}

export function ProfileTasteSections({
  disciplines,
  interests,
  preferredFormats,
  goals,
}: ProfileTasteSectionsProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const gustos = [...interests, ...preferredFormats, ...goals]
    .filter(Boolean)
    .filter((tag, index, arr) => arr.indexOf(tag) === index)
    .slice(0, 10);

  const hasDisciplines = disciplines.length > 0;
  const hasGustos = gustos.length > 0;

  if (!hasDisciplines && !hasGustos) return null;

  return (
    <View style={styles.wrap}>
      {hasDisciplines ? (
        <View style={styles.block}>
          <Text style={styles.heading}>Disciplinas</Text>
          <View style={styles.chipRow}>
            {disciplines.map((item) => (
              <View key={item} style={[styles.chip, styles.chipPrimary]}>
                <Text style={[styles.chipText, styles.chipTextPrimary]}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      {hasGustos ? (
        <View style={styles.block}>
          <Text style={styles.heading}>Gustos</Text>
          <View style={styles.chipRow}>
            {gustos.map((item) => (
              <View key={item} style={styles.chip}>
                <Text style={styles.chipText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      gap: spacing.md,
    },
    block: {
      gap: spacing.sm,
    },
    heading: {
      ...typography.label,
      fontFamily: fonts.semiBold,
      fontSize: 11,
      letterSpacing: 0.4,
      textTransform: 'uppercase',
      color: colors.text.muted,
    },
    chipRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    chip: {
      paddingHorizontal: spacing.md,
      paddingVertical: 7,
      borderRadius: 999,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    chipPrimary: {
      backgroundColor: colors.bg.secondary,
      borderColor: colors.border.strong,
    },
    chipText: {
      ...typography.caption,
      fontFamily: fonts.medium,
      color: colors.text.secondary,
    },
    chipTextPrimary: {
      color: colors.text.primary,
    },
  });
}
