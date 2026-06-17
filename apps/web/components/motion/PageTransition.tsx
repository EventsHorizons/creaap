'use client';

import { motion } from 'framer-motion';
import { pageVariants, MOTION_SPRING } from '@/lib/motion';

export interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

/** Wrap page content — fade + minimal vertical shift. */
export function PageTransition({ children, className }: PageTransitionProps) {
  return (
    <motion.main
      className={className}
      variants={pageVariants}
      initial="hidden"
      animate="enter"
      exit="exit"
      transition={MOTION_SPRING}
    >
      {children}
    </motion.main>
  );
}
