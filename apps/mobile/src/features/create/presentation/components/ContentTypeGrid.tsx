import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { AppIcon } from '@design-system/icons';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout, hairlineWidth } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import {
  CREATE_CONTENT_OPTIONS,
  type CreateContentKind,
} from './createContentTypes';

type ContentTypeGridProps = {
  selected: CreateContentKind | null;
  onSelect: (kind: CreateContentKind) => void;
};

export function ContentTypeGrid({ selected, onSelect }: ContentTypeGridProps) {
  const { colors, theme } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.grid}>
      {CREATE_CONTENT_OPTIONS.map((option, index) => {
        const active = selected === option.id;
        return (
          <Animated.View
            key={option.id}
            entering={FadeInDown.delay(index * 40).duration(320)}
            style={styles.cellWrap}
          >
            <Pressable
              onPress={() => onSelect(option.id)}
              style={[styles.cell, active && styles.cellActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              {active ? (
                <LinearGradient
                  colors={[`${theme.interactiveGradient[0]}18`, `${theme.interactiveGradient[2]}08`]}
                  style={StyleSheet.absoluteFillObject}
                />
              ) : null}
              <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
                <AppIcon
                  name={option.icon}
                  size={22}
                  color={active ? colors.text.primary : colors.text.secondary}
                />
              </View>
              <Text style={[styles.label, active && styles.labelActive]}>{option.label}</Text>
              <Text style={styles.hint} numberOfLines={1}>
                {option.subtitle}
              </Text>
            </Pressable>
          </Animated.View>
        );
      })}
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: layout.space.sm },
    cellWrap: { width: '31.5%' },
    cell: {
      borderRadius: layout.radius.card,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      paddingVertical: layout.space.md,
      paddingHorizontal: layout.space.sm,
      alignItems: 'center',
      gap: 4,
      overflow: 'hidden',
      minHeight: 108,
    },
    cellActive: { borderColor: colors.border.strong },
    iconWrap: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.secondary,
    },
    iconWrapActive: { backgroundColor: colors.bg.primary },
    label: {
      ...typography.bodyMedium,
      fontFamily: fonts.sansMedium,
      fontSize: 13,
      color: colors.text.secondary,
      textAlign: 'center',
    },
    labelActive: { color: colors.text.primary },
    hint: {
      ...typography.caption,
      fontSize: 10,
      color: colors.text.muted,
      textAlign: 'center',
    },
  });
}
