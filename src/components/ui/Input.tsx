import type { InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: ReactNode;
  error?: string;
  containerClassName?: string;
}

export default function Input({
  label,
  error,
  containerClassName,
  className,
  id,
  ...rest
}: InputProps) {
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
      <input
        id={inputId}
        className={cn(
          'input-base',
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
