import { useEffect, useState } from 'react';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import { fetchLeads } from '@/lib/leads';

export default function ClientsView() {
  const [clientes, setClientes] = useState<any[]>([]);

  useEffect(() => {
    const cargarClientes = async () => {
      const todos = await fetchLeads();
      setClientes(todos.filter((l: any) => l.estado === 'Contratado'));
    };
    cargarClientes();
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[var(--color-text)]">💼 Clientes Activos Contratados</h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Directorio comercial de las cuentas de la organización junto a su respectivo desarrollador asignado.
        </p>
      </header>

      <Card className="p-0">
        {clientes.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon="🏢"
              title="Sin cuentas bajo contrato activo"
              description="Cuando un cliente cierre la contratación de un candidato, aparecerá aquí."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg)] text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  <th className="px-4 py-3">Cuenta / Empresa</th>
                  <th className="px-4 py-3">Contacto del Cliente</th>
                  <th className="px-4 py-3">Asistente Asignado (Talento)</th>
                  <th className="px-4 py-3">Estatus Cuenta</th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((cliente) => {
                  const contratado = cliente.candidatos?.find((c: any) => c.status_decision === 'aprobado');
                  return (
                    <tr key={cliente.id} className="border-b border-[var(--color-border)] last:border-0">
                      <td className="px-4 py-4 font-semibold text-[var(--color-text)]">{cliente.empresa}</td>
                      <td className="px-4 py-4">
                        <p className="font-semibold text-[var(--color-text)]">{cliente.cliente_nombre}</p>
                        <p className="text-xs text-[var(--color-muted)]">📞 {cliente.telefono}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-semibold text-[var(--color-success)]">👤 {contratado?.nombre || 'Talento Asignado'}</p>
                        <p className="text-xs text-[var(--color-muted)]">📬 {contratado?.contacto}</p>
                      </td>
                      <td className="px-4 py-4">
                        <Badge variant="info">Servicio Activo</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
