import { StyleSheet } from 'react-native';
import { typography, hairlineWidth, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

export const searchSectionStyles = StyleSheet.create({
  wrap: { gap: layout.space.sm },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { ...typography.label },
  count: { ...typography.caption },
});

export const searchBadgeStyles = StyleSheet.create({
  wrap: {
    paddingHorizontal: layout.space.sm,
    paddingVertical: layout.space.xs,
    borderRadius: layout.radius.sm,
    borderWidth: hairlineWidth,
  },
  text: { ...typography.label, fontFamily: fonts.sansMedium },
});

export function createSearchRowStyles(colors: ColorPalette) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
      paddingVertical: layout.space.sm,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.xs,
      flexWrap: 'wrap',
    },
    thumb: {
      width: 48,
      height: 48,
      borderRadius: layout.radius.md,
      backgroundColor: colors.border.subtle,
      alignItems: 'center',
      justifyContent: 'center',
    },
    thumbRound: {
      width: 40,
      height: 40,
      borderRadius: layout.radius.pill,
      backgroundColor: colors.border.subtle,
    },
    thumbPh: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    meta: {
      flex: 1,
      gap: layout.space.xs,
    },
    title: {
      ...typography.bodyMedium,
      color: colors.text.primary,
      flexShrink: 1,
    },
    sub: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}

export function createSearchPanelStyles(colors: ColorPalette) {
  return StyleSheet.create({
    container: {
      paddingHorizontal: layout.space.xl,
      paddingBottom: layout.space['2xl'],
      gap: layout.space.xl,
    },
    summary: {
      ...typography.caption,
      color: colors.text.tertiary,
    },
    loading: {
      paddingVertical: layout.space['2xl'],
      alignItems: 'center',
    },
    empty: {
      alignItems: 'center',
      paddingHorizontal: layout.space.xl,
      paddingVertical: layout.space['2xl'],
      gap: layout.space.sm,
    },
    emptyTitle: {
      ...typography.h3,
      color: colors.text.primary,
    },
    emptySub: {
      ...typography.bodySmall,
      color: colors.text.secondary,
      textAlign: 'center',
    },
    emptyAction: {
      marginTop: layout.space.md,
      paddingHorizontal: layout.space.lg,
      paddingVertical: layout.space.sm,
    },
    emptyActionText: {
      ...typography.bodyMedium,
      color: colors.text.secondary,
    },
    tagRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: layout.space.sm,
    },
  });
}
