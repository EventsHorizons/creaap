import { StyleSheet } from 'react-native';
import { typography, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

export function createRegisterFlowStyles(colors: ColorPalette) {
  return StyleSheet.create({
    loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    error: { ...typography.caption, color: colors.semantic.error, textAlign: 'center' },
    validationHint: { ...typography.caption, color: colors.text.muted, textAlign: 'center' },
    avatarWrap: { alignSelf: 'center', marginBottom: layout.space.xs },
    avatar: { width: 96, height: 96, borderRadius: layout.radius.pill },
    avatarPlaceholder: {
      width: 96,
      height: 96,
      borderRadius: layout.radius.pill,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      borderStyle: 'dashed',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.bg.elevated,
      gap: 2,
    },
    avatarIcon: { fontSize: 28, color: colors.text.muted, fontFamily: fonts.sansRegular },
    avatarHint: { ...typography.caption, color: colors.text.muted },
    optionalNote: {
      ...typography.caption,
      color: colors.text.muted,
      textAlign: 'center',
      marginBottom: layout.space.sm,
    },
    sectionLabel: { ...typography.label, color: colors.text.primary },
    sectionHint: { ...typography.caption, color: colors.text.muted, marginBottom: layout.space.xs },
    optionalToggle: { alignSelf: 'flex-start', paddingVertical: layout.space.xs },
    optionalToggleText: {
      ...typography.caption,
      fontFamily: fonts.sansMedium,
      color: colors.text.secondary,
    },
    sectionSpacedMd: { marginTop: layout.space.md },
    sectionSpacedLg: { marginTop: layout.space.lg },
  });
}

export type RegisterFlowStyles = ReturnType<typeof createRegisterFlowStyles>;
