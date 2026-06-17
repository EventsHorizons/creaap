'use client';

import { forwardRef, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useButtonMotion } from '@/hooks/useReducedMotion';
import { BUTTON_MOTION, heroButtonStyles } from './button-variants';

export interface HeroCtaButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
  loading?: boolean;
  showArrow?: boolean;
  fullWidth?: boolean;
  href?: string;
}

export const HeroCtaButton = forwardRef<HTMLButtonElement, HeroCtaButtonProps>(function HeroCtaButton(
  { children, loading, showArrow = true, fullWidth, className, disabled, href, ...props },
  ref,
) {
  const isDisabled = disabled || loading;
  const classes = cn(heroButtonStyles, fullWidth && 'w-full sm:w-auto min-w-[220px]', className);
  const motionProps = useButtonMotion(isDisabled);

  const content = loading ? (
    <Loader2 className="size-[18px] animate-spin" strokeWidth={2} aria-hidden />
  ) : (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowRight className="size-[18px]" strokeWidth={1.75} aria-hidden />
      ) : null}
    </>
  );

  if (href && !isDisabled) {
    return (
      <motion.a
        href={href}
        className={classes}
        aria-busy={loading || undefined}
        initial={false}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={classes}
      {...motionProps}
      {...props}
    >
      {content}
    </motion.button>
  );
});
