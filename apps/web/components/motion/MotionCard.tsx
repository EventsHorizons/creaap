'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/cn';
import { cardVariants, MOTION_SPRING } from '@/lib/motion';
import { useMotionProps } from '@/hooks/useMotionProps';

export type MotionCardProps = HTMLMotionProps<'article'> & {
  interactive?: boolean;
  glow?: boolean;
};

/** Card enter + optional hover elevation. */
export function MotionCard({
  className,
  interactive = true,
  glow = true,
  children,
  ...props
}: MotionCardProps) {
  const motionProps = useMotionProps(cardVariants, interactive);

  return (
    <motion.article
      className={cn(
        'rounded-2xl border border-[#E4DDD4] bg-white/80 overflow-hidden',
        glow && 'shadow-[var(--motion-glow-rest)]',
        className,
      )}
      initial="hidden"
      animate="visible"
      {...motionProps}
      transition={MOTION_SPRING}
      {...props}
    >
      {children}
    </motion.article>
  );
}
