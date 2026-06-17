'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/cn';
import { hoverLiftVariants, MOTION_SPRING } from '@/lib/motion';
import { useMotionProps } from '@/hooks/useMotionProps';

export type HoverLiftProps = HTMLMotionProps<'div'> & {
  glow?: boolean;
};

/** Cursor-style hover: subtle lift + scale. */
export function HoverLift({ className, glow, children, ...props }: HoverLiftProps) {
  const motionProps = useMotionProps(hoverLiftVariants);

  return (
    <motion.div
      className={cn(
        'motion-transition',
        glow && 'shadow-[var(--motion-glow-rest)] hover:shadow-[var(--motion-glow-hover)]',
        className,
      )}
      initial="rest"
      {...motionProps}
      transition={MOTION_SPRING}
      {...props}
    >
      {children}
    </motion.div>
  );
}
