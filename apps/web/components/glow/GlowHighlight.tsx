'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { glowClasses } from '@/lib/glow';

export type GlowHighlightProps = HTMLAttributes<HTMLDivElement> & {
  /** Keep rest glow visible without hover */
  persistent?: boolean;
};

/** Featured elements — badges, CTAs secundarios, pricing tiers. */
export const GlowHighlight = forwardRef<HTMLDivElement, GlowHighlightProps>(function GlowHighlight(
  { className, persistent, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        glowClasses({ variant: 'highlight', active: persistent }),
        'rounded-2xl border border-[#E4DDD4]/80 bg-gradient-to-b from-white to-[#FAF8F5]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
});
