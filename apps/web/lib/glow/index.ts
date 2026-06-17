import { cn } from '@/lib/cn';
import { GLOW_CSS_CLASS, type GlowVariant } from './config';

export interface GlowClassOptions {
  variant: GlowVariant;
  active?: boolean;
  className?: string;
}

export function glowClasses({ variant, active, className }: GlowClassOptions) {
  return cn(GLOW_CSS_CLASS[variant], 'glow-transition', active && 'glow-active', className);
}

export { GLOW_CSS_CLASS, GLOW_SHADOW_VAR, GLOW_LAYERS, GLOW_DURATION_MS, GLOW_EASE_CSS } from './config';
export type { GlowVariant } from './config';
