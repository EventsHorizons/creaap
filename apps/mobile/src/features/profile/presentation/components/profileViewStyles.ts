import { StyleSheet } from 'react-native';
import { typography, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

export function createProfileViewStyles(colors: ColorPalette, bottomPad: number) {
  return StyleSheet.create({
    scroll: {
      paddingBottom: bottomPad,
    },
    body: {
      paddingHorizontal: layout.space.xl,
      paddingTop: layout.space.lg,
      gap: layout.space.lg,
    },
    bio: {
      ...typography.body,
      color: colors.text.primary,
      lineHeight: 22,
    },
    bioPlaceholder: {
      ...typography.body,
      color: colors.text.muted,
      lineHeight: 22,
      fontStyle: 'italic',
    },
    errorBack: { margin: layout.space.xl },
    errorText: {
      ...typography.body,
      color: colors.text.secondary,
      textAlign: 'center',
      marginTop: layout.space['2xl'],
    },
  });
}

export type ProfileViewStyles = ReturnType<typeof createProfileViewStyles>;
