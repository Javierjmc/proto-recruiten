import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--color-border)] bg-[var(--color-bg)] py-10 px-6 text-center',
        className
      )}
    >
      {icon && <div className="text-3xl">{icon}</div>}
      <p className="text-sm font-semibold text-[var(--color-text)]">{title}</p>
      {description && (
        <p className="max-w-md text-xs text-[var(--color-muted)]">{description}</p>
      )}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
