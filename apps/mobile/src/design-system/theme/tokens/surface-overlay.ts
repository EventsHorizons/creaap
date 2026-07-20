import { primitive } from './color.primitive';

/**
 * Inverted / on-media overlay surfaces — Studio Silence.
 * Use in DS components; media card scrims live in patterns/overlay-tokens.
 */
export const surfaceOverlay = {
  chalkSoft: 'rgba(246, 242, 236, 0.88)',
  white10: 'rgba(255, 255, 255, 0.1)',
  white16: 'rgba(255, 255, 255, 0.16)',
  white20: 'rgba(255, 255, 255, 0.2)',
  white28: 'rgba(255, 255, 255, 0.28)',
  white60: 'rgba(255, 255, 255, 0.6)',
  white85: 'rgba(255, 255, 255, 0.85)',
  tabHairlineDark: 'rgba(255, 255, 255, 0.06)',
  tabHairlineLight: 'rgba(20, 21, 26, 0.06)',
  tabCapsuleFillDark: 'rgba(139, 116, 255, 0.12)',
  tabCapsuleFillLight: 'rgba(123, 97, 255, 0.1)',
  tabCapsuleBorderDark: 'rgba(139, 116, 255, 0.22)',
  tabCapsuleBorderLight: 'rgba(123, 97, 255, 0.18)',
  /** @deprecated Prefer zero-elevation; kept for legacy press helpers */
  shadowColorDark: primitive.ink[900],
  shadowColorLight: primitive.void[900],
} as const;
