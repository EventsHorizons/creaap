'use client';

import { forwardRef, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/cn';
import { useMagneticHover, type UseMagneticHoverOptions } from '@/hooks/useMagneticHover';
import { MAGNETIC_SPRING } from '@/lib/motion/magnetic';

export interface MagneticHoverProps
  extends Omit<HTMLMotionProps<'div'>, 'style'>,
    UseMagneticHoverOptions {
  children: React.ReactNode;
  pressable?: boolean;
}

/**
 * Cursor-style magnetic hover — wraps any content; drifts toward pointer, springs back.
 */
export const MagneticHover = forwardRef<HTMLDivElement, MagneticHoverProps>(function MagneticHover(
  {
    children,
    className,
    disabled,
    pressable = false,
    maxX,
    maxY,
    factor,
    range,
    ...props
  },
  forwardedRef,
) {
  const { setRef, motion: magnetic, onMouseEnter, onMouseLeave } = useMagneticHover({
    maxX,
    maxY,
    factor,
    range,
    disabled,
  });

  return (
    <motion.div
      ref={setRef}
      className={cn('inline-flex will-change-transform', className)}
      style={{
        x: magnetic.x,
        y: magnetic.y,
        scale: magnetic.scale,
        filter: magnetic.filter,
        boxShadow: magnetic.boxShadow,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      whileTap={
        pressable && !disabled
          ? { scale: 0.98, transition: MAGNETIC_SPRING }
          : undefined
      }
      {...props}
    >
      {children}
    </motion.div>
  );
});
