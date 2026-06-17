'use client';

import { forwardRef, type ElementType, type ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';
import { glowClasses, type GlowVariant } from '@/lib/glow';

export interface GlowSurfaceProps<T extends ElementType = 'div'> {
  as?: T;
  variant?: GlowVariant;
  /** Force highlight-rest glow persistently */
  active?: boolean;
  className?: string;
}

type PolymorphicProps<T extends ElementType> = GlowSurfaceProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof GlowSurfaceProps<T>>;

/** Base primitive — applies Cursor-style ambient glow by variant. */
export const GlowSurface = forwardRef(function GlowSurface<T extends ElementType = 'div'>(
  { as, variant = 'card', active, className, ...props }: PolymorphicProps<T>,
  ref: React.Ref<Element>,
) {
  const Component = (as ?? 'div') as ElementType;

  return (
    <Component
      ref={ref}
      data-glow={variant}
      className={glowClasses({ variant, active, className })}
      {...props}
    />
  );
}) as <T extends ElementType = 'div'>(
  props: PolymorphicProps<T> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
