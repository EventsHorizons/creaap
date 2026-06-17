/** Creaap Glow System — TypeScript tokens */

export const GLOW_DURATION_MS = 280;
export const GLOW_EASE = [0.22, 1, 0.36, 1] as const;
export const GLOW_EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';

export type GlowVariant = 'button' | 'card' | 'input' | 'nav' | 'highlight';

export const GLOW_CSS_CLASS: Record<GlowVariant, string> = {
  button: 'glow-btn',
  card: 'glow-card',
  input: 'glow-input',
  nav: 'glow-nav',
  highlight: 'glow-highlight',
};

export const GLOW_SHADOW_VAR: Record<GlowVariant, { rest: string; hover: string }> = {
  button: { rest: '--glow-btn-rest', hover: '--glow-btn-hover' },
  card: { rest: '--glow-card-rest', hover: '--glow-card-hover' },
  input: { rest: '--glow-input-rest', hover: '--glow-input-focus' },
  nav: { rest: '--glow-nav-rest', hover: '--glow-nav-hover' },
  highlight: { rest: '--glow-highlight-rest', hover: '--glow-highlight-hover' },
};

/** Layer recipe for custom elements — blur 20–40px, low opacity */
export const GLOW_LAYERS = {
  ink: {
    soft: '0 2px 8px rgba(30, 31, 37, 0.05)',
    mid: '0 8px 24px rgba(30, 31, 37, 0.07)',
    deep: '0 20px 40px rgba(30, 31, 37, 0.09)',
  },
  accent: {
    soft: '0 12px 32px rgba(123, 97, 255, 0.06)',
    mid: '0 20px 40px rgba(123, 97, 255, 0.09)',
    focus: '0 16px 36px rgba(123, 97, 255, 0.08)',
  },
} as const;
