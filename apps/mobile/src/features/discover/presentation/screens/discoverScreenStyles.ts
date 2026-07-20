import { StyleSheet } from 'react-native';
import { layout, typography, fonts } from '@design-system/theme';
import { mediaOverlay } from '@design-system/patterns/overlay-tokens';
import { profileHeroControlStyle } from '@design-system/patterns/profile-hero-frame';
import type { SemanticTheme } from '@design-system/theme/palettes';

export function createDiscoverScreenStyles(theme: SemanticTheme, topInset: number) {
  const heroControl = profileHeroControlStyle();

  return StyleSheet.create({
    screen: {
      flex: 1,
      paddingBottom: 0,
      backgroundColor: theme.background,
    },
    topOverlay: {
      position: 'absolute',
      top: topInset + layout.space.sm,
      left: layout.space.md,
      right: layout.space.md,
      zIndex: 20,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    topOverlayActions: {
      flexDirection: 'row',
      gap: layout.space.sm,
      marginLeft: 'auto',
    },
    streakPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.xs,
      paddingHorizontal: layout.space.sm,
      paddingVertical: layout.space.xs,
      borderRadius: layout.radius.pill,
      backgroundColor: mediaOverlay.chipBg,
    },
    streakText: {
      ...typography.caption,
      fontFamily: fonts.sansSemiBold,
      color: mediaOverlay.textPrimary,
    },
    notifDot: {
      position: 'absolute',
      top: 6,
      right: 6,
      width: 7,
      height: 7,
      borderRadius: layout.radius.sm,
      backgroundColor: theme.coral,
    },
    welcomeOverlay: {
      position: 'absolute',
      top: topInset + 52,
      left: 0,
      right: 0,
      zIndex: 15,
    },
    emptyScroll: {
      paddingTop: layout.space['2xl'],
      paddingBottom: layout.space['2xl'],
    },
    topOverlayButton: heroControl,
  });
}

export type DiscoverScreenStyles = ReturnType<typeof createDiscoverScreenStyles>;
