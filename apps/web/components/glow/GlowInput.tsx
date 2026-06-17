'use client';

import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { glowClasses } from '@/lib/glow';

export interface GlowInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const GlowInput = forwardRef<HTMLInputElement, GlowInputProps>(function GlowInput(
  { className, label, id, ...props },
  ref,
) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label htmlFor={inputId} className="text-sm font-medium text-[#6C6F7A]">
          {label}
        </label>
      ) : null}
      <input
        ref={ref}
        id={inputId}
        className={cn(
          glowClasses({ variant: 'input' }),
          'glow-input w-full h-12 px-4 rounded-xl',
          'bg-white border border-[#E4DDD4] text-ink text-sm',
          'placeholder:text-[#6C6F7A]/70',
          className,
        )}
        {...props}
      />
    </div>
  );
});
