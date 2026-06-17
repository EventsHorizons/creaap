'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/cn';
import { pressScaleVariants, MOTION_SPRING } from '@/lib/motion';
import { useMotionProps } from '@/hooks/useMotionProps';

export type PressScaleProps = HTMLMotionProps<'div'>;

/** Press feedback only — scale 0.98, no hover lift. */
export function PressScale({ className, children, ...props }: PressScaleProps) {
  const motionProps = useMotionProps(pressScaleVariants);

  return (
    <motion.div
      className={cn('motion-transition', className)}
      initial="rest"
      {...motionProps}
      transition={MOTION_SPRING}
      {...props}
    >
      {children}
    </motion.div>
  );
}
