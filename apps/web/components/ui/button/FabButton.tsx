'use client';

import { forwardRef, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useButtonMotion } from '@/hooks/useReducedMotion';
import { fabButtonStyles } from './button-variants';

export interface FabButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  icon: ReactNode;
  label: string;
  loading?: boolean;
}

export const FabButton = forwardRef<HTMLButtonElement, FabButtonProps>(function FabButton(
  { icon, label, loading, className, disabled, ...props },
  ref,
) {
  const isDisabled = disabled || loading;
  const motionProps = useButtonMotion(isDisabled);

  return (
    <motion.button
      ref={ref}
      type="button"
      disabled={isDisabled}
      aria-label={label}
      aria-busy={loading || undefined}
      className={cn(fabButtonStyles, className)}
      initial={false}
      {...motionProps}
      {...props}
    >
      {loading ? <Loader2 className="size-6 animate-spin" strokeWidth={2} aria-hidden /> : icon}
    </motion.button>
  );
});
