'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { glowClasses } from '@/lib/glow';

export type GlowCardProps = HTMLAttributes<HTMLElement>;

export const GlowCard = forwardRef<HTMLElement, GlowCardProps>(function GlowCard(
  { className, children, ...props },
  ref,
) {
  return (
    <article
      ref={ref}
      className={cn(
        glowClasses({ variant: 'card' }),
        'rounded-2xl border border-[#E4DDD4] bg-white/80 overflow-hidden',
        className,
      )}
      {...props}
    >
      {children}
    </article>
  );
});
