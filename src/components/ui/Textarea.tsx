import type { TextareaHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  error?: string;
  containerClassName?: string;
}

export default function Textarea({
  label,
  error,
  containerClassName,
  className,
  id,
  rows = 4,
  ...rest
}: TextareaProps) {
  const inputId = id ?? rest.name;
  return (
    <div className={cn('w-full', containerClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-xs font-semibold text-[var(--color-text)]"
        >
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        rows={rows}
        className={cn(
          'input-base resize-y',
          error && 'border-[var(--color-danger)] focus:border-[var(--color-danger)]',
          className
        )}
        {...rest}
      />
      {error && (
        <p className="mt-1 text-xs text-[var(--color-danger)]">{error}</p>
      )}
    </div>
  );
}
