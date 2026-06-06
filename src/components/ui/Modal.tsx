import { useEffect, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children: ReactNode;
  maxWidth?: string;
  className?: string;
}

export default function Modal({
  open,
  onClose,
  title,
  children,
  maxWidth = '550px',
  className,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className={cn(
          'w-full rounded-[var(--radius-card)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-modal)]',
          'max-h-[90vh] overflow-y-auto',
          className
        )}
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {title && (
          <h3 className="mb-4 text-lg font-bold text-[var(--color-text)]">
            {title}
          </h3>
        )}
        {children}
      </div>
    </div>
  );
}
