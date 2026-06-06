import IconBadge from '@/components/ui/IconBadge';
import Card from '@/components/ui/Card';
import type { ReactNode } from 'react';

interface MetricCardProps {
  icon: ReactNode;
  title: string;
  value?: string;
  tone?: 'primary' | 'info' | 'success' | 'warning';
}

export default function MetricCard({ icon, title, value = '—', tone = 'primary' }: MetricCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold text-[var(--color-text)]">{value}</p>
          <p className="mt-1 text-[11px] font-medium text-[var(--color-muted)]">
            Próximamente
          </p>
        </div>
        <IconBadge tone={tone}>{icon}</IconBadge>
      </div>
    </Card>
  );
}
