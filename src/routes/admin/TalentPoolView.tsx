import { useEffect, useState } from 'react';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import { fetchLeads } from '@/lib/leads';

export default function TalentPoolView() {
  const [bancoTalento, setBancoTalento] = useState<any[]>([]);

  useEffect(() => {
    const cargarBancoTalento = async () => {
      const todosLosLeads = await fetchLeads();
      const descartadosAcumulados: any[] = [];

      todosLosLeads.forEach((lead: any) => {
        if (lead.candidatos) {
          lead.candidatos.forEach((cand: any) => {
            if (cand.status_decision === 'rechazado') {
              descartadosAcumulados.push({
                ...cand,
                origen_empresa: lead.empresa,
                skills_must: lead.skills_must || 'General Stack / No especificado'
              });
            }
          });
        }
      });
      setBancoTalento(descartadosAcumulados);
    };
    cargarBancoTalento();
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[var(--color-text)]">👤 Banco de Talentos Reutilizables</h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Talento calificado y evaluado previamente por operaciones, disponible para reasignación inmediata en nuevas vacantes.
        </p>
      </header>

      <Card className="p-0">
        {bancoTalento.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon="🌱"
              title="El banco de talento está vacío"
              description="Cuando los candidatos sean evaluados y descartados, aparecerán aquí para reasignación."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg)] text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  <th className="px-4 py-3">Nombre del Postulante</th>
                  <th className="px-4 py-3">Datos de Contacto</th>
                  <th className="px-4 py-3">Skills Validadas</th>
                  <th className="px-4 py-3">Proceso de Origen</th>
                </tr>
              </thead>
              <tbody>
                {bancoTalento.map((talento, idx) => (
                  <tr key={idx} className="border-b border-[var(--color-border)] last:border-0">
                    <td className="px-4 py-4 font-semibold text-[var(--color-text)]">👤 {talento.nombre}</td>
                    <td className="px-4 py-4 text-[var(--color-text)]">{talento.contacto}</td>
                    <td className="px-4 py-4">
                      <Badge variant="primary">{talento.skills_must}</Badge>
                    </td>
                    <td className="px-4 py-4 text-xs text-[var(--color-muted)]">
                      Presentado inicialmente en <strong className="text-[var(--color-text)]">{talento.origen_empresa}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
