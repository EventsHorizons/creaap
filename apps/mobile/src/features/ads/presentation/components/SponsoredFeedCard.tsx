import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@design-system/theme/ThemeContext';
import { fonts, typography, hairlineWidth, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';
import { SponsoredLabel } from './SponsoredLabel';
import type { SponsoredFeedSlot } from './sponsored.constants';

type Props = {
  slot: SponsoredFeedSlot;
  onPress?: () => void;
};

/** Native editorial sponsored card — free tier only, never pay-to-win. */
export function SponsoredFeedCard({ slot, onPress }: Props) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`${slot.label}: ${slot.title}`}
    >
      <SponsoredLabel label={slot.label} />
      <Text style={styles.title}>{slot.title}</Text>
      <Text style={styles.subtitle}>{slot.subtitle}</Text>
      <Text style={styles.cta}>{slot.cta}</Text>
    </Pressable>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    card: {
      paddingVertical: layout.space.lg,
      paddingHorizontal: layout.space.md,
      borderBottomWidth: hairlineWidth,
      borderBottomColor: colors.border.subtle,
      gap: layout.space.xs,
    },
    pressed: { opacity: 0.85 },
    title: {
      ...typography.body,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
    },
    subtitle: {
      ...typography.caption,
      color: colors.text.secondary,
      lineHeight: 18,
    },
    cta: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
      marginTop: layout.space.sm,
    },
  });
}
