import { useMemo } from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { AppIcon, type CursorIconName } from '@design-system/icons';
import { CONTENT_FORMATS } from './registerConstants';

const FORMAT_ICONS: Record<string, CursorIconName> = {
  video: 'video',
  imagen: 'image',
  audio: 'play',
  texto: 'file-text',
  proyecto: 'briefcase',
};

interface FormatPickerProps {
  selected: string[];
  onChange: (formats: string[]) => void;
}

export function FormatPicker({ selected, onChange }: FormatPickerProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((f) => f !== id));
      return;
    }
    onChange([...selected, id]);
  };

  return (
    <View style={styles.grid}>
      {CONTENT_FORMATS.map((format) => {
        const active = selected.includes(format.id);
        const icon = FORMAT_ICONS[format.id] ?? 'layers';
        return (
          <Pressable
            key={format.id}
            style={[styles.card, active && styles.cardActive]}
            onPress={() => toggle(format.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: active }}
          >
            <AppIcon
              name={icon}
              size={20}
              color={active ? colors.text.primary : colors.text.muted}
            />
            <Text style={[styles.label, active && styles.labelActive]}>{format.label}</Text>
            <Text style={styles.description} numberOfLines={2}>
              {format.description}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: layout.space.sm,
    },
    card: {
      width: '48%',
      flexGrow: 1,
      minWidth: 140,
      padding: layout.space.md,
      borderRadius: layout.radius.md,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
      gap: layout.space.xs,
    },
    cardActive: {
      borderColor: colors.border.strong,
      backgroundColor: colors.bg.secondary,
    },
    label: {
      ...typography.bodyMedium,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.secondary,
    },
    labelActive: {
      color: colors.text.primary,
    },
    description: {
      ...typography.caption,
      color: colors.text.muted,
      lineHeight: 16,
    },
  });
}
