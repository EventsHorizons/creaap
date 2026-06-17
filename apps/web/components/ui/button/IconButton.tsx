'use client';

import { forwardRef, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useButtonMotion } from '@/hooks/useReducedMotion';
import { iconButtonStyles } from './button-variants';

export type IconButtonVariant = 'surface' | 'ghost' | 'outline';

const variantMap: Record<IconButtonVariant, string> = {
  surface: iconButtonStyles,
  ghost: cn(
    iconButtonStyles,
    'bg-transparent border-transparent shadow-none',
    'hover:bg-[var(--btn-ghost-bg-hover)] hover:shadow-none',
  ),
  outline: cn(
    iconButtonStyles,
    'bg-[var(--btn-outline-bg)] border-[var(--btn-outline-border)]',
    'hover:bg-[var(--btn-outline-bg-hover)]',
  ),
};

export interface IconButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  icon: ReactNode;
  label: string;
  variant?: IconButtonVariant;
  loading?: boolean;
  size?: number;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = 'surface', loading, size, className, disabled, ...props },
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
      className={cn(variantMap[variant], className)}
      style={size ? { width: size, height: size } : undefined}
      initial={false}
      {...motionProps}
      {...props}
    >
      {loading ? <Loader2 className="size-[18px] animate-spin" strokeWidth={2} aria-hidden /> : icon}
    </motion.button>
  );
});
