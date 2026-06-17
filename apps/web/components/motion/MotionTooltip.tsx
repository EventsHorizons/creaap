'use client';

import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';
import { tooltipVariants, MOTION_SPRING } from '@/lib/motion';

export interface MotionTooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: 'top' | 'bottom';
  className?: string;
}

/** Tooltip — fade + 4px rise, spring enter. */
export function MotionTooltip({ content, children, side = 'top', className }: MotionTooltipProps) {
  const [visible, setVisible] = useState(false);

  return (
    <span
      className={cn('relative inline-flex', className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      <AnimatePresence>
        {visible ? (
          <motion.span
            role="tooltip"
            className={cn(
              'absolute z-50 px-2.5 py-1.5 rounded-lg text-xs font-medium',
              'bg-ink text-ivory whitespace-nowrap pointer-events-none',
              'shadow-[var(--motion-glow-hover)]',
              side === 'top' ? 'bottom-full mb-2 left-1/2 -translate-x-1/2' : 'top-full mt-2 left-1/2 -translate-x-1/2',
            )}
            variants={tooltipVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={MOTION_SPRING}
          >
            {content}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
