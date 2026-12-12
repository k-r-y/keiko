import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ICON_DEFAULTS } from '@/lib/icons';

const VARIANT_CLASSES = {
  primary:
    'bg-primary text-primary-foreground shadow-sm hover:brightness-95 active:brightness-90',
  secondary:
    'bg-secondary text-secondary-foreground shadow-sm hover:opacity-90 active:opacity-85',
  accent:
    'bg-accent text-accent-foreground border border-border hover:brightness-95 active:brightness-90',
  outline:
    'bg-card text-card-foreground border border-input hover:bg-muted active:bg-muted/80',
  ghost:
    'bg-transparent text-foreground hover:bg-muted active:bg-muted/80',
  destructive:
    'bg-destructive text-[var(--theme-destructive-foreground)] shadow-sm hover:brightness-95 active:brightness-90',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-xs gap-1.5 rounded-md',
  md: 'h-11 px-5 text-sm gap-2 rounded-lg',
  lg: 'h-12 px-6 text-base gap-2.5 rounded-lg',
};

export function ActionButton({
  children = 'Submit App',
  variant = 'primary',
  size = 'md',
  icon: Icon = ArrowUpRight,
  showIcon = true,
  disabled = false,
  className,
  type = 'button',
  ...props
}) {
  const iconSize = size === 'sm' ? ICON_DEFAULTS.sizes.sm : size === 'lg' ? ICON_DEFAULTS.sizes.md : ICON_DEFAULTS.sizes.sm;

  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center font-sans font-semibold tracking-tight select-none cursor-pointer',
        'transition-all duration-[var(--theme-duration-fast)] ease-[var(--theme-ease-standard)]',
        'active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:pointer-events-none disabled:opacity-50',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {showIcon && Icon && (
        <Icon
          size={iconSize}
          strokeWidth={ICON_DEFAULTS.strokeWidth}
          aria-hidden="true"
          className="shrink-0"
        />
      )}
    </button>
  );
}

export default ActionButton;
