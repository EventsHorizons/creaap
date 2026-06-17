'use client';

import { forwardRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { buttonStyles, type ButtonSize, type ButtonVariant } from '@/components/ui/button/button-variants';
import { useMagneticHover, type UseMagneticHoverOptions } from '@/hooks/useMagneticHover';
import { MAGNETIC_SPRING } from '@/lib/motion/magnetic';

export interface MagneticButtonProps extends UseMagneticHoverOptions {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  href?: string;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}

/** Button styles without static shadow — magnetic motion drives boxShadow */
function magneticButtonStyles(options: Parameters<typeof buttonStyles>[0]) {
  return cn(buttonStyles(options), '!shadow-none');
}

export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  function MagneticButton(
    {
      children,
      variant = 'primary',
      size = 'md',
      fullWidth,
      href,
      className,
      disabled,
      onClick,
      maxX,
      maxY,
      factor,
      range,
    },
    forwardedRef,
  ) {
    const { setRef: bindMagneticRef, motion: magnetic, onMouseEnter, onMouseLeave } =
      useMagneticHover({
        maxX,
        maxY,
        factor,
        range,
        disabled,
      });

    const classes = magneticButtonStyles({
      variant,
      size,
      fullWidth,
      className: cn(className, disabled && 'pointer-events-none'),
    });

    const style = {
      x: magnetic.x,
      y: magnetic.y,
      scale: magnetic.scale,
      filter: magnetic.filter,
      boxShadow: magnetic.boxShadow,
    };

    const setRef = (node: HTMLButtonElement | null) => {
      bindMagneticRef(node);
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    if (href && !disabled) {
      return (
        <motion.a
          ref={bindMagneticRef}
          href={href}
          className={classes}
          style={style}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          whileTap={{ scale: 0.98, transition: MAGNETIC_SPRING }}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={setRef}
        type="button"
        disabled={disabled}
        onClick={onClick}
        className={classes}
        style={style}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        whileTap={disabled ? undefined : { scale: 0.98, transition: MAGNETIC_SPRING }}
      >
        {children}
      </motion.button>
    );
  },
);
