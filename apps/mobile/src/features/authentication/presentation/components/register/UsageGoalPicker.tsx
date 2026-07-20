import { useMemo } from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { typography, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { USAGE_PREFERENCES } from './registerConstants';

interface UsageGoalPickerProps {
  selected: string[];
  onChange: (goals: string[]) => void;
}

export function UsageGoalPicker({ selected, onChange }: UsageGoalPickerProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((g) => g !== id));
      return;
    }
    onChange([...selected, id]);
  };

  return (
    <View style={styles.list}>
      {USAGE_PREFERENCES.map((pref) => {
        const active = selected.includes(pref.id);
        return (
          <Pressable
            key={pref.id}
            style={[styles.card, active && styles.cardActive]}
            onPress={() => toggle(pref.id)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: active }}
          >
            <View style={styles.textWrap}>
              <Text style={[styles.label, active && styles.labelActive]}>{pref.label}</Text>
              <Text style={styles.description}>{pref.description}</Text>
            </View>
            <View style={[styles.check, active && styles.checkActive]}>
              {active ? <Text style={styles.checkMark}>✓</Text> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    list: { gap: layout.space.sm },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      padding: layout.space.lg,
      borderRadius: layout.radius.md,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.elevated,
    },
    cardActive: {
      borderColor: colors.border.strong,
      backgroundColor: colors.bg.secondary,
    },
    textWrap: { flex: 1, gap: 3 },
    label: {
      ...typography.body,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
    },
    labelActive: {
      color: colors.text.primary,
    },
    description: {
      ...typography.caption,
      color: colors.text.muted,
      lineHeight: 17,
    },
    check: {
      width: 22,
      height: 22,
      borderRadius: layout.radius.pill,
      borderWidth: 1.5,
      borderColor: colors.border.default,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkActive: {
      borderColor: colors.text.primary,
      backgroundColor: colors.text.primary,
    },
    checkMark: {
      fontSize: 12,
      color: colors.text.inverse,
      fontFamily: fonts.sansSemiBold,
    },
  });
}
