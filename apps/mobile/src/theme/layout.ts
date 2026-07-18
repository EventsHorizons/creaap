/** Cursor / Scelu layout — 4pt grid, clinical radii, zero elevation */

export const layout = {
  space: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    '2xl': 32,
    '3xl': 40,
    '4xl': 48,
  },
  radius: {
    sm: 6,
    md: 8,
    /** Portfolio cards — playlist tile rhythm */
    card: 10,
    /** Immersive media cards */
    media: 14,
    pill: 9999,
  },
} as const;

export type LayoutSpace = keyof typeof layout.space;
export type LayoutRadius = keyof typeof layout.radius;
