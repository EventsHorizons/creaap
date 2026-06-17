'use client';

import { forwardRef, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Loader2, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useButtonMotion } from '@/hooks/useReducedMotion';
import { buttonStyles, type ButtonSize, type ButtonVariant } from './button-variants';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  /** Cursor-style trailing arrow (secondary / outline CTAs) */
  showArrow?: boolean;
  children: ReactNode;
  href?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    fullWidth = false,
    leftIcon,
    rightIcon,
    showArrow,
    children,
    className,
    disabled,
    href,
    ...props
  },
  ref,
) {
  const isDisabled = disabled || loading;
  const classes = buttonStyles({ variant, size, fullWidth, className });
  const motionProps = useButtonMotion(isDisabled);

  const inner = loading ? (
    <>
      <Loader2
        className={cn('animate-spin', size === 'sm' ? 'size-4' : 'size-[18px]')}
        strokeWidth={2}
        aria-hidden
      />
      <span className="sr-only">{typeof children === 'string' ? children : 'Cargando'}</span>
    </>
  ) : (
    <>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
      {showArrow && !rightIcon ? (
        <ArrowRight className="size-[18px]" strokeWidth={1.75} aria-hidden />
      ) : null}
    </>
  );

  if (href && !isDisabled && !loading) {
    return (
      <motion.a href={href} className={classes} initial={false} {...motionProps}>
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-disabled={isDisabled || undefined}
      className={classes}
      {...motionProps}
      initial={false}
      {...props}
    >
      {inner}
    </motion.button>
  );
});
