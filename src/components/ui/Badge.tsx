import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  default: 'bg-[var(--color-bg-alt)] text-[var(--color-muted)] border border-[var(--color-border)]',
  primary: 'bg-[var(--color-primary-soft)] text-[var(--color-primary)] border border-[var(--color-primary-soft)]',
  success: 'bg-[var(--color-success-soft)] text-[var(--color-success)] border border-transparent',
  warning: 'bg-[var(--color-warning-soft)] text-[var(--color-warning)] border border-transparent',
  danger: 'bg-[var(--color-danger-soft)] text-[var(--color-danger)] border border-transparent',
  info: 'bg-[var(--color-info-soft)] text-[var(--color-info)] border border-transparent',
};

export default function Badge({
  variant = 'default',
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-bold leading-5',
        variantClasses[variant],
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
