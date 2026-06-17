'use client';

import { useReducedMotion } from './useReducedMotion';
import type { Variants } from 'framer-motion';

/** Returns Framer Motion interaction props respecting reduced-motion. */
export function useMotionProps(
  variants: Variants,
  interactive = true,
) {
  const reduced = useReducedMotion();

  if (reduced || !interactive) {
    return {
      variants,
      whileHover: undefined,
      whileTap: undefined,
    };
  }

  return {
    variants,
    whileHover: 'hover' as const,
    whileTap: 'tap' as const,
  };
}

/** Hover + press props for buttons and interactive elements. */
export function useInteractiveMotion(disabled?: boolean) {
  const reduced = useReducedMotion();

  if (disabled || reduced) {
    return {
      whileHover: undefined,
      whileTap: undefined,
    };
  }

  return {
    whileHover: { scale: 1.02, y: -2 },
    whileTap: { scale: 0.98, y: 0 },
  };
}
