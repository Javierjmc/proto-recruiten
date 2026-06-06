import { cn } from '@/lib/utils';

export interface ServiceOption {
  value: string;
  label: string;
  description: string;
  icon: string;
}

interface ServiceSelectorProps {
  options: ServiceOption[];
  value: string;
  onChange: (value: string) => void;
  name: string;
  required?: boolean;
}

export default function ServiceSelector({
  options,
  value,
  onChange,
  name,
  required = false,
}: ServiceSelectorProps) {
  return (
    <div
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      role="radiogroup"
      aria-label="Tipo de servicio"
    >
      {options.map((opt, idx) => {
        const selected = value === opt.value;
        const id = `${name}-${idx}`;
        return (
          <label
            key={opt.value}
            htmlFor={id}
            className={cn(
              'group relative flex cursor-pointer flex-col gap-2 rounded-[var(--radius-card)] border-2 p-4 transition-all',
              selected
                ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)] shadow-[var(--shadow-card)]'
                : 'border-[var(--color-border)] bg-white hover:border-[var(--color-primary)]/40 hover:shadow-[var(--shadow-card)]'
            )}
          >
            <input
              type="radio"
              id={id}
              name={name}
              value={opt.value}
              checked={selected}
              onChange={() => onChange(opt.value)}
              required={required}
              className="sr-only"
            />

            <div className="flex items-center justify-between">
              <span
                className={cn(
                  'inline-flex h-10 w-10 items-center justify-center rounded-lg text-2xl',
                  selected
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'bg-[var(--color-bg-alt)] text-[var(--color-muted)] group-hover:bg-[var(--color-primary-soft)] group-hover:text-[var(--color-primary)]'
                )}
              >
                {opt.icon}
              </span>
              {selected && (
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-primary)] text-[10px] font-bold text-white">
                  ✓
                </span>
              )}
            </div>

            <div>
              <p
                className={cn(
                  'text-sm font-bold',
                  selected ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'
                )}
              >
                {opt.label}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-[var(--color-muted)]">
                {opt.description}
              </p>
            </div>
          </label>
        );
      })}
    </div>
  );
}
