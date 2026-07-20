/**
 * Creaap Icon System — Iconoir linear icons (https://iconoir.com)
 *
 * Single visual language: 24×24 viewBox, stroke 1.5, no mixed libraries.
 * Use `CursorIcon` / `AppIcon` only — never import iconoir-react-native directly.
 */

import { icon as iconTokens } from '@design-system/theme';
import { surfaceOverlay } from '@design-system/theme/tokens/surface-overlay';

/** Global stroke weight — matches Iconoir default optical size 24 */
export const ICON_STROKE = 1.5 as const;

/** Standard sizes (px) */
export const iconSizes = {
  xs: 14,
  sm: iconTokens.sm,
  md: iconTokens.md,
  lg: iconTokens.lg,
  tab: 18,
  action: 18,
  actionLarge: 20,
  empty: 32,
} as const;

/** Semantic map — action → icon name (CursorIconName) */
export const semanticIcons = {
  navigation: {
    discover: 'compass',
    feed: 'layers',
    connect: 'message-circle',
    library: 'archive',
    profile: 'user',
    create: 'sparkles',
    back: 'arrow-left',
    close: 'x',
    settings: 'settings',
    search: 'search',
  },
  social: {
    /** Obra / publicación — no persona */
    like: 'heart',
    /** Persona vía swipe — mismo glifo, distinta action en iconMap */
    likePerson: 'heart',
    save: 'bookmark',
    share: 'share',
    follow: 'user-plus',
    collaborate: 'handshake',
    message: 'message-circle',
    people: 'users',
  },
  content: {
    image: 'image',
    video: 'video',
    audio: 'play',
    document: 'file-text',
    project: 'briefcase',
  },
  state: {
    liked: 'heart',
    saved: 'bookmark-check',
    following: 'circle-check',
    /** Solo VerifiedBadge — nunca toast de éxito */
    verified: 'circle-check',
    success: 'sparkles',
    bookmarkFilled: 'bookmark-filled',
  },
} as const;

/** Usage rules by surface */
export const iconUsageRules = {
  tabBar: {
    size: iconSizes.tab,
    stroke: ICON_STROKE,
    activeColor: 'theme.amethyst',
    inactiveColor: 'theme.secondaryText',
  },
  actionRail: {
    size: iconSizes.action,
    stroke: ICON_STROKE,
    overlayIdle: surfaceOverlay.chalkSoft,
    activeAccent: 'theme.coral | theme.amethyst',
  },
  settingsRow: {
    size: iconSizes.md,
    stroke: ICON_STROKE,
    tone: 'secondary',
  },
  inline: {
    size: iconSizes.sm,
    stroke: ICON_STROKE,
  },
} as const;
