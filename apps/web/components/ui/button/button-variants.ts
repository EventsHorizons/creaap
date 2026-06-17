import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-[var(--btn-height-sm)] px-[var(--btn-padding-x-sm)] text-[length:var(--btn-font-size-sm)]',
  md: 'h-[var(--btn-height-md)] px-[var(--btn-padding-x-md)] text-[length:var(--btn-font-size-md)]',
  lg: 'h-[var(--btn-height-lg)] px-[var(--btn-padding-x-lg)] text-[length:var(--btn-font-size-lg)]',
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: cn(
    'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] border border-[var(--btn-primary-border)]',
    'shadow-[var(--btn-shadow-rest)]',
    'hover:bg-[var(--btn-primary-bg-hover)] hover:shadow-[var(--btn-shadow-primary-hover)]',
    'active:shadow-[var(--btn-shadow-active)]',
  ),
  secondary: cn(
    'bg-[var(--btn-secondary-bg)] text-[var(--btn-secondary-fg)] border border-[var(--btn-secondary-border)]',
    'shadow-[var(--btn-shadow-rest)]',
    'hover:bg-[var(--btn-secondary-bg-hover)] hover:shadow-[var(--btn-shadow-hover)]',
    'active:shadow-[var(--btn-shadow-active)]',
  ),
  outline: cn(
    'bg-[var(--btn-outline-bg)] text-[var(--btn-outline-fg)] border border-[var(--btn-outline-border)]',
    'hover:bg-[var(--btn-outline-bg-hover)] hover:border-[var(--btn-outline-border-hover)] hover:shadow-[var(--btn-shadow-hover)]',
    'active:shadow-[var(--btn-shadow-active)]',
  ),
  ghost: cn(
    'bg-[var(--btn-ghost-bg)] text-[var(--btn-ghost-fg)] border border-transparent',
    'hover:bg-[var(--btn-ghost-bg-hover)] hover:text-[var(--btn-ghost-fg-hover)]',
  ),
};

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  fullWidth,
  className,
}: ButtonStyleOptions = {}) {
  return cn(
    'relative inline-flex items-center justify-center gap-2',
    'rounded-[var(--btn-radius)]',
    'font-[family-name:var(--btn-font-family)] font-semibold tracking-[var(--btn-letter-spacing)]',
    'select-none whitespace-nowrap',
    'transition-[background-color,border-color,box-shadow,color,opacity,transform] duration-[var(--btn-duration)] ease-[var(--btn-ease)]',
    'focus-visible:outline-none focus-visible:shadow-[var(--btn-focus-ring)]',
    'disabled:pointer-events-none disabled:opacity-[var(--btn-disabled-opacity)]',
    sizeClasses[size],
    variantClasses[variant],
    fullWidth && 'w-full',
    className,
  );
}

export const heroButtonStyles = cn(
  'relative inline-flex items-center justify-center gap-2.5',
  'h-[var(--btn-height-hero)] px-[var(--btn-padding-x-hero)]',
  'rounded-[var(--btn-radius)]',
  'font-[family-name:var(--btn-font-family)] font-semibold text-[length:var(--btn-font-size-hero)] tracking-[var(--btn-letter-spacing)]',
  'bg-[var(--btn-hero-bg)] text-[var(--btn-hero-fg)]',
  'shadow-[var(--btn-shadow-hero-rest)]',
  'hover:bg-[var(--btn-hero-bg-hover)] hover:shadow-[var(--btn-shadow-hero-hover)]',
  'active:shadow-[var(--btn-shadow-active)]',
  'focus-visible:outline-none focus-visible:shadow-[var(--btn-focus-ring)]',
  'disabled:pointer-events-none disabled:opacity-[var(--btn-disabled-opacity)]',
);

export const iconButtonStyles = cn(
  'relative inline-flex items-center justify-center shrink-0',
  'size-[var(--btn-icon-size)] rounded-[var(--btn-radius-icon)]',
  'bg-[var(--btn-secondary-bg)] text-[var(--btn-secondary-fg)] border border-[var(--btn-secondary-border)]',
  'shadow-[var(--btn-shadow-rest)]',
  'hover:bg-[var(--btn-secondary-bg-hover)] hover:shadow-[var(--btn-shadow-hover)]',
  'active:shadow-[var(--btn-shadow-active)]',
  'focus-visible:outline-none focus-visible:shadow-[var(--btn-focus-ring)]',
  'disabled:pointer-events-none disabled:opacity-[var(--btn-disabled-opacity)]',
);

export const fabButtonStyles = cn(
  'relative inline-flex items-center justify-center shrink-0',
  'size-[var(--btn-fab-size)] rounded-[var(--btn-radius-fab)]',
  'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)]',
  'shadow-[var(--btn-shadow-fab)]',
  'hover:shadow-[var(--btn-shadow-fab-hover)]',
  'active:shadow-[var(--btn-shadow-active)]',
  'focus-visible:outline-none focus-visible:shadow-[var(--btn-focus-ring)]',
  'disabled:pointer-events-none disabled:opacity-[var(--btn-disabled-opacity)]',
);

export { BUTTON_MOTION, MOTION_SPRING } from '@/lib/motion';
