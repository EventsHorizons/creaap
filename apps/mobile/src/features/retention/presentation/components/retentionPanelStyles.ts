import { StyleSheet } from 'react-native';
import { typography, hairlineWidth, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

export function createBannerStyles(colors: ColorPalette) {
  return StyleSheet.create({
    banner: {
      marginHorizontal: layout.space.lg,
      marginBottom: layout.space.md,
      padding: layout.space.md,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    bannerCompact: {
      marginHorizontal: layout.space.md,
      marginTop: layout.space.sm,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: layout.space.md,
    },
    textCol: { flex: 1, gap: layout.space.xs },
    message: {
      ...typography.bodyMedium,
      color: colors.text.primary,
      lineHeight: 22,
    },
    streak: {
      ...typography.caption,
      color: colors.text.secondary,
    },
    streakBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.xs,
      paddingHorizontal: layout.space.sm,
      paddingVertical: layout.space.xs,
      borderRadius: layout.radius.pill,
      backgroundColor: colors.bg.secondary,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    streakNum: {
      ...typography.caption,
      fontFamily: fonts.sansSemiBold,
      color: colors.text.primary,
    },
  });
}

export function createActionsStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: {
      paddingHorizontal: layout.space.lg,
      gap: layout.space.sm,
      paddingBottom: layout.space.md,
    },
    chip: {
      paddingHorizontal: layout.space.md,
      paddingVertical: layout.space.sm,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      maxWidth: 160,
    },
    chipLabel: {
      ...typography.bodyMedium,
      color: colors.text.primary,
    },
    chipReason: {
      ...typography.caption,
      color: colors.text.secondary,
      marginTop: 2,
    },
  });
}

export function createRailStyles(colors: ColorPalette) {
  return StyleSheet.create({
    section: {
      marginBottom: layout.space.lg,
    },
    header: {
      paddingHorizontal: layout.space.lg,
      marginBottom: layout.space.sm,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      paddingHorizontal: layout.space.lg,
      marginBottom: layout.space.sm,
    },
    title: {
      ...typography.h3,
      color: colors.text.primary,
    },
    subtitle: {
      ...typography.caption,
      color: colors.text.secondary,
      marginTop: 2,
    },
    link: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
    },
    scroll: {
      paddingHorizontal: layout.space.lg,
      gap: layout.space.sm,
    },
    profileCard: {
      width: 132,
      padding: layout.space.sm,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: layout.space.xs,
    },
    postCard: {
      width: 140,
      padding: layout.space.sm,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: layout.space.xs,
    },
    avatar: {
      width: 56,
      height: 56,
      borderRadius: 28,
      marginBottom: layout.space.xs,
    },
    avatarPh: {
      backgroundColor: colors.border.subtle,
      alignItems: 'center',
      justifyContent: 'center',
    },
    postThumb: {
      width: '100%',
      height: 88,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.secondary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    name: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
    },
    meta: {
      ...typography.label,
      color: colors.text.secondary,
    },
  });
}

export function createPulseStyles(colors: ColorPalette) {
  return StyleSheet.create({
    card: {
      marginHorizontal: layout.space.lg,
      marginBottom: layout.space.lg,
      padding: layout.space.md,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
    },
    title: {
      ...typography.bodyMedium,
      color: colors.text.primary,
      marginBottom: layout.space.sm,
    },
    stats: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    stat: { alignItems: 'center', flex: 1 },
    statValue: {
      ...typography.h3,
      color: colors.text.primary,
    },
    statLabel: {
      ...typography.label,
      color: colors.text.secondary,
      marginTop: 2,
    },
  });
}

export function createProgressStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      marginHorizontal: layout.space.lg,
      marginBottom: layout.space.md,
      padding: layout.space.md,
      borderRadius: layout.radius.md,
      backgroundColor: colors.bg.elevated,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      gap: layout.space.xs,
    },
    kicker: {
      ...typography.label,
      textTransform: 'uppercase',
      color: colors.text.secondary,
    },
    headline: {
      ...typography.bodyMedium,
      color: colors.text.primary,
      lineHeight: 22,
    },
    barTrack: {
      height: 4,
      borderRadius: layout.radius.sm,
      backgroundColor: colors.bg.secondary,
      overflow: 'hidden',
      marginTop: layout.space.xs,
    },
    barFill: {
      height: '100%',
      backgroundColor: colors.text.primary,
      borderRadius: layout.radius.sm,
    },
    score: {
      ...typography.caption,
      color: colors.text.secondary,
    },
    cta: {
      marginTop: layout.space.xs,
      gap: 2,
    },
    ctaLabel: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
      textDecorationLine: 'underline',
    },
    ctaDetail: {
      ...typography.caption,
      color: colors.text.secondary,
    },
  });
}

export function createDigestStyles(colors: ColorPalette) {
  return StyleSheet.create({
    wrap: {
      marginHorizontal: layout.space.lg,
      marginBottom: layout.space.md,
      padding: layout.space.md,
      borderRadius: layout.radius.md,
      borderWidth: hairlineWidth,
      borderColor: colors.border.subtle,
      backgroundColor: colors.bg.secondary,
      gap: layout.space.xs,
    },
    title: {
      ...typography.bodyMedium,
      color: colors.text.primary,
      marginBottom: layout.space.xs,
    },
    line: {
      ...typography.caption,
      color: colors.text.secondary,
      lineHeight: 18,
    },
    cta: {
      alignSelf: 'flex-start',
      marginTop: layout.space.sm,
      paddingVertical: layout.space.xs,
    },
    ctaLabel: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.primary,
      textDecorationLine: 'underline',
    },
  });
}
