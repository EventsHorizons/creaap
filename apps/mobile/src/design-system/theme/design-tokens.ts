/**
 * Scelu / Creaap Design Tokens — mapa semántico canónico (Entrega 03).
 *
 * Fuente de verdad de consumo en mobile:
 * - Colores: useTheme().colors / useTheme().theme (SemanticTheme)
 * - Espacio / radio: layout.space / layout.radius
 * - Tipo: typography + fonts
 * - Motion: motion-system.ts + getMotionPreset
 * - Iconos: icon-system.ts (Iconoir via AppIcon / CursorIcon)
 *
 * Deprecated (compat): spacing, radius, colors (static light), colorTokens, fonts.regular*
 */

import { brand } from './tokens';
import { layout } from './layout';

/** Alias semánticos del prompt 03 → tokens de implementación. */
export const DESIGN_TOKEN_MAP = {
  color: {
    primary: 'theme.amethyst / colors.border.focus',
    secondary: 'theme.violetBloom',
    accent: 'theme.coral',
    success: 'colors.semantic.success (mint)',
    warning: 'colors.semantic.warning (amber)',
    error: 'colors.semantic.error',
    info: 'theme.amethyst',
  },
  surface: {
    background: 'colors.bg.primary',
    primary: 'theme.cardSurface',
    secondary: 'colors.bg.secondary',
    elevated: 'colors.bg.elevated',
    overlay: 'colors.bg.overlay',
  },
  text: {
    primary: 'colors.text.primary',
    secondary: 'colors.text.secondary',
    tertiary: 'colors.text.tertiary',
    disabled: 'colors.text.muted @ 0.5 opacity (regla)',
    inverse: 'colors.text.inverse',
  },
  border: {
    default: 'colors.border.default',
    focus: 'colors.border.focus',
    active: 'theme.coral',
  },
  interactive: {
    primaryBg: 'colors.interactive.primaryBg / theme.buttonPrimaryBg',
    primaryFg: 'colors.interactive.primaryFg / theme.buttonPrimaryFg',
  },
  focus: {
    ring: 'theme.focusRing / colors.border.focus',
  },
  space: layout.space,
  radius: layout.radius,
  brand,
} as const;

/** Hit target mínimo accesible (pt). */
export const A11Y = {
  minTouchTarget: 44,
  contrastTarget: 'WCAG AA',
  preferReduceMotion: true,
} as const;
