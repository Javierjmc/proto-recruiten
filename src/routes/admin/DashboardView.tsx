import { Link } from 'react-router';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import MetricCard from '@/components/dashboard/MetricCard';

export default function DashboardView() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-[var(--color-text)]">Dashboard</h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Resumen operativo del pipeline comercial y de reclutamiento.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard icon="📥" title="Leads activos" tone="primary" />
        <MetricCard icon="🔍" title="Vacantes en búsqueda" tone="info" />
        <MetricCard icon="✅" title="Tasa de contratación" tone="success" />
        <MetricCard icon="👤" title="Talentos en banco" tone="warning" />
      </div>

      <Card className="p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-2xl text-[var(--color-primary)]">
          📊
        </div>
        <h2 className="text-lg font-bold text-[var(--color-text)]">
          Aquí verás tus gráficos y métricas operacionales
        </h2>
        <p className="mx-auto mt-1 max-w-md text-sm text-[var(--color-muted)]">
          Estamos conectando las fuentes de datos del pipeline. Mientras tanto,
          revisa las bandejas operativas.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <Link to="/leads">
            <Button variant="primary">Ver leads entrantes</Button>
          </Link>
          <Link to="/vacancies">
            <Button variant="secondary">Ver vacantes en búsqueda</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
