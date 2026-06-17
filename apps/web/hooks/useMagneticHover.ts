'use client';

import { useCallback, useEffect, useRef } from 'react';
import {
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  MAGNETIC_SPRING,
  MAGNETIC_SCALE_MAX,
  MAGNETIC_BRIGHTNESS_MAX,
  MAGNETIC_SHADOW,
  computeMagneticOffset,
} from '@/lib/motion/magnetic';

export interface UseMagneticHoverOptions {
  /** Max X displacement px */
  maxX?: number;
  /** Max Y displacement px */
  maxY?: number;
  /** Attraction factor 0–1 */
  factor?: number;
  /** Activation radius beyond bounds px */
  range?: number;
  /** Disable magnetic effect */
  disabled?: boolean;
}

export interface MagneticMotionStyle {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  filter: MotionValue<string>;
  boxShadow: MotionValue<string>;
}

export interface UseMagneticHoverReturn {
  setRef: (node: HTMLElement | null) => void;
  motion: MagneticMotionStyle;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function useMagneticHover(options: UseMagneticHoverOptions = {}): UseMagneticHoverReturn {
  const { maxX, maxY, factor, range, disabled } = options;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const tracking = useRef(false);

  const setRef = useCallback((node: HTMLElement | null) => {
    ref.current = node;
  }, []);

  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const strength = useMotionValue(0);

  const x = useSpring(offsetX, MAGNETIC_SPRING);
  const y = useSpring(offsetY, MAGNETIC_SPRING);
  const smoothStrength = useSpring(strength, MAGNETIC_SPRING);

  const scale = useTransform(smoothStrength, [0, 1], [1, MAGNETIC_SCALE_MAX]);
  const filter = useTransform(
    smoothStrength,
    [0, 1],
    ['brightness(1)', `brightness(${MAGNETIC_BRIGHTNESS_MAX})`],
  );
  const boxShadow = useTransform(
    smoothStrength,
    [0, 1],
    [MAGNETIC_SHADOW.rest, MAGNETIC_SHADOW.active],
  ) as MotionValue<string>;

  const reset = useCallback(() => {
    offsetX.set(0);
    offsetY.set(0);
    strength.set(0);
  }, [offsetX, offsetY, strength]);

  const handleMove = useCallback(
    (e: MouseEvent) => {
      const el = ref.current;
      if (!el || disabled || reduced) return;

      const rect = el.getBoundingClientRect();
      const result = computeMagneticOffset(rect, e.clientX, e.clientY, {
        maxX,
        maxY,
        factor,
        range,
      });

      offsetX.set(result.x);
      offsetY.set(result.y);
      strength.set(result.strength);
    },
    [disabled, reduced, maxX, maxY, factor, range, offsetX, offsetY, strength],
  );

  const onMouseEnter = useCallback(() => {
    if (disabled || reduced) return;
    tracking.current = true;
  }, [disabled, reduced]);

  const onMouseLeave = useCallback(() => {
    tracking.current = false;
    reset();
  }, [reset]);

  useEffect(() => {
    if (disabled || reduced) return;

    const onWindowMove = (e: MouseEvent) => {
      if (tracking.current) handleMove(e);
    };

    window.addEventListener('mousemove', onWindowMove);
    return () => window.removeEventListener('mousemove', onWindowMove);
  }, [disabled, reduced, handleMove]);

  return {
    setRef,
    motion: { x, y, scale, filter, boxShadow },
    onMouseEnter,
    onMouseLeave,
  };
}
