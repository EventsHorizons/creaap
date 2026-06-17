'use client';

import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { glowClasses } from '@/lib/glow';

export interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Merge with premium button styles externally */
  unstyled?: boolean;
}

export const GlowButton = forwardRef<HTMLButtonElement, GlowButtonProps>(function GlowButton(
  { className, unstyled, children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={cn(
        glowClasses({ variant: 'button' }),
        !unstyled &&
          'inline-flex items-center justify-center h-12 px-6 rounded-2xl font-semibold text-sm',
        !unstyled &&
          'bg-[#1e1f25] text-[#f6f2ec] border border-transparent',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});
