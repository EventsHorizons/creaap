'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/cn';
import { floatVariants } from '@/lib/motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export type FloatingElementProps = HTMLMotionProps<'div'>;

/** Gentle vertical float — badges, FAB hints, empty states. */
export function FloatingElement({ className, children, ...props }: FloatingElementProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={cn(reduced ? '' : 'motion-float', className)}
      variants={reduced ? undefined : floatVariants}
      initial="initial"
      animate={reduced ? undefined : 'animate'}
      {...props}
    >
      {children}
    </motion.div>
  );
}
