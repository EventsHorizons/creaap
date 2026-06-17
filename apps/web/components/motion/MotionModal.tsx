'use client';

import { useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';
import { modalBackdropVariants, modalPanelVariants, MOTION_SPRING } from '@/lib/motion';

export interface MotionModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
}

/** Modal — backdrop fade + panel spring enter. */
export function MotionModal({ open, onClose, title, children, className }: MotionModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <motion.button
            type="button"
            aria-label="Cerrar"
            className="absolute inset-0 bg-[#1E1F25]/40 backdrop-blur-[2px]"
            variants={modalBackdropVariants}
            onClick={onClose}
          />
          <motion.div
            className={cn(
              'relative w-full max-w-md rounded-2xl border border-[#E4DDD4] bg-[#F7F4EE] p-6',
              'shadow-[var(--motion-glow-hover)]',
              className,
            )}
            variants={modalPanelVariants}
            transition={MOTION_SPRING}
          >
            {title ? (
              <h2 className="text-lg font-semibold text-ink mb-4 tracking-tight">{title}</h2>
            ) : null}
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
