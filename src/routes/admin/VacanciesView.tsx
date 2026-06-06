import { useEffect, useState, type FormEvent } from 'react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';

export default function VacanciesView() {
  const [procesos, setProcesos] = useState<any[]>([]);
  const [leadAbierto, setLeadAbierto] = useState<any | null>(null);
  const [filaExpandida, setFilaExpandida] = useState<number | null>(null);

  const [nombreCand, setNombreCand] = useState('');
  const [contactoCand, setContactoCand] = useState('');

  const cargarDatos = () => {
    const datosLocales = localStorage.getItem('pipeline_reclutamiento');
    setProcesos(datosLocales ? JSON.parse(datosLocales) : []);
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  useEffect(() => {
    if (leadAbierto) {
      const leadSincronizado = procesos.find(p => p.id === leadAbierto.id);
      if (leadSincronizado) {
        setLeadAbierto(leadSincronizado);
      }
    }
  }, [procesos]);

  const toggleExpandir = (id: number) => {
    setFilaExpandida(filaExpandida === id ? null : id);
  };

  const vacantesPrimerIntento = procesos.filter((p) => p.estado === 'En Búsqueda');
  const vacantesSegundoIntento = procesos.filter((p) => p.estado === 'Reclutamiento - Segundo Intento');

  const agregarCandidato = (e: FormEvent, leadId: number) => {
    e.preventDefault();
    if (!nombreCand.trim() || !contactoCand.trim()) return;

    const pipelineActualizado = procesos.map((lead) => {
      if (lead.id === leadId) {
        const listaActualizada = [
          ...(lead.candidatos || []),
          {
            nombre: nombreCand,
            contacto: contactoCand,
            status_decision: 'pendiente'
          }
        ];

        const nuevoEstado = listaActualizada.length >= 3 ? 'Perfiles Listos' : lead.estado;

        return {
          ...lead,
          candidatos: listaActualizada,
          estado: nuevoEstado
        };
      }
      return lead;
    });

    localStorage.setItem('pipeline_reclutamiento', JSON.stringify(pipelineActualizado));

    setNombreCand('');
    setContactoCand('');
    setProcesos(pipelineActualizado);

    const leadRevisado = pipelineActualizado.find(l => l.id === leadId);
    if (leadRevisado && leadRevisado.candidatos.length >= 3) {
      setLeadAbierto(null);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[var(--color-text)]">🔍 Vacantes en Búsqueda Activa</h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Módulo Operacional. Haz clic en el nombre de cualquier empresa para auditar los requerimientos completos del comercial.
        </p>
      </header>

      <Card className="border-[var(--color-danger)]/30 p-6">
        <div className="mb-4 flex items-center gap-2">
          <h2 className="text-base font-bold text-[var(--color-danger)]">
            ⚠️ REINGRESO: Segundo Intento por Terna Rechazada
          </h2>
          <Badge variant="danger">{vacantesSegundoIntento.length}</Badge>
        </div>

        {vacantesSegundoIntento.length === 0 ? (
          <EmptyState
            icon="✅"
            title="Sin reingresos pendientes"
            description="No hay cuentas pendientes de re-reclutamiento."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-danger-soft)]/40 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-danger)]">
                  <th className="px-4 py-3">Empresa / Cuenta</th>
                  <th className="px-4 py-3">Feedback del Cliente</th>
                  <th className="px-4 py-3">Progreso</th>
                  <th className="px-4 py-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody>
                {vacantesSegundoIntento.map((lead) => {
                  const expandido = filaExpandida === lead.id;
                  return (
                    <tr key={lead.id} className="border-b border-[var(--color-danger)]/10 bg-[#fffafb] align-top last:border-0">
                      <td className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => toggleExpandir(lead.id)}
                          className="flex items-center gap-1 text-left text-sm font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline"
                        >
                          {lead.empresa} <span className="text-xs">{expandido ? '▲' : '▼'}</span>
                        </button>
                        <Badge variant="danger" className="mt-2">SEGUNDA BÚSQUEDA</Badge>

                        {expandido && (
                          <div className="mt-3 space-y-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-xs text-[var(--color-text)]">
                            <p><strong>💰 Presupuesto:</strong> ${lead.presupuesto}/mes</p>
                            <p className="text-[var(--color-danger)]"><strong>🛑 Requisitos Obligatorios:</strong> {lead.skills_must}</p>
                            <p className="text-[var(--color-muted)]"><strong>✨ Deseables (Nice to have):</strong> {lead.skills_nice || 'No especificado'}</p>
                            <p><strong>📋 Responsabilidades:</strong> {lead.responsabilidades || 'No especificadas'}</p>
                          </div>
                        )}
                      </td>
                      <td className="max-w-xs px-4 py-4">
                        <div className="rounded-md border-l-4 border-[var(--color-danger)] bg-[#fff5f5] p-2 text-xs text-[var(--color-danger)]">
                          <strong>Motivo:</strong> "{lead.feedback_comercial}"
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Badge variant="danger">
                          {lead.candidatos?.length || 0} de 3 perfiles
                        </Badge>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => setLeadAbierto(lead)}
                        >
                          👥 Recargar Terna
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card className="p-6">
        <div className="mb-4 flex items-center gap-2">
          <h2 className="text-base font-bold text-[var(--color-text)]">
            📥 Flujos en Primer Intento
          </h2>
          <Badge variant="primary">{vacantesPrimerIntento.length}</Badge>
        </div>

        {vacantesPrimerIntento.length === 0 ? (
          <EmptyState
            icon="📭"
            title="Sin vacantes en primer intento"
            description="No hay vacantes nuevas en primer intento."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg)] text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  <th className="px-4 py-3">Empresa / Requerimiento</th>
                  <th className="px-4 py-3">Presupuesto</th>
                  <th className="px-4 py-3">Progreso</th>
                  <th className="px-4 py-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody>
                {vacantesPrimerIntento.map((lead) => {
                  const expandido = filaExpandida === lead.id;
                  return (
                    <tr key={lead.id} className="border-b border-[var(--color-border)] align-top last:border-0">
                      <td className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => toggleExpandir(lead.id)}
                          className="flex items-center gap-1 text-left text-sm font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline"
                        >
                          {lead.empresa} <span className="text-xs">{expandido ? '▲' : '▼'}</span>
                        </button>
                        <p className="mt-1 text-xs font-semibold text-[var(--color-text)]">
                          Must: {lead.skills_must}
                        </p>

                        {expandido && (
                          <div className="mt-3 space-y-1 rounded-lg border border-[var(--color-success)]/30 bg-[var(--color-success-soft)]/30 p-3 text-xs">
                            <p className="text-[var(--color-success)]"><strong>✨ Deseables (Nice to have):</strong> {lead.skills_nice || 'No especificado'}</p>
                            <p className="text-[var(--color-text)]"><strong>📋 Responsabilidades del Rol:</strong> {lead.responsabilidades || 'No especificadas'}</p>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4 text-[var(--color-text)]">${lead.presupuesto}/mes</td>
                      <td className="px-4 py-4">
                        <Badge variant="default">
                          {lead.candidatos?.length || 0} de 3 perfiles
                        </Badge>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => setLeadAbierto(lead)}
                        >
                          👥 Gestionar Postulantes
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        open={!!leadAbierto}
        onClose={() => { setNombreCand(''); setContactoCand(''); setLeadAbierto(null); }}
        title={leadAbierto ? `Asignar Candidato a ${leadAbierto.empresa}` : ''}
        maxWidth="520px"
      >
        {leadAbierto && (
          <>
            <p className="mb-3 text-xs text-[var(--color-muted)]">
              Progreso de la terna: {leadAbierto.candidatos?.length || 0} de 3 cargados.
            </p>

            <div className="mb-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-xs text-[var(--color-text)]">
              <strong>📋 Info de Búsqueda:</strong> Must: <span className="font-semibold text-[var(--color-danger)]">{leadAbierto.skills_must}</span> | Nice: {leadAbierto.skills_nice || 'N/A'}
            </div>

            {leadAbierto.feedback_comercial && (
              <div className="mb-4 rounded-md border-l-4 border-[var(--color-danger)] bg-[#fff5f5] p-3 text-xs text-[var(--color-danger)]">
                <strong>⚠️ REQUERIMIENTO RE ENFOCADO:</strong><br />
                "{leadAbierto.feedback_comercial}"
              </div>
            )}

            <div className="mb-5">
              <h4 className="mb-2 text-xs font-semibold text-[var(--color-text)]">👥 Postulantes ya vinculados:</h4>
              {!leadAbierto.candidatos || leadAbierto.candidatos.length === 0 ? (
                <div className="rounded-md border border-dashed border-[var(--color-border)] py-4 text-center text-xs italic text-[var(--color-muted)]">
                  No has agregado ningún candidato todavía.
                </div>
              ) : (
                <div className="max-h-[120px] space-y-2 overflow-y-auto">
                  {leadAbierto.candidatos.map((cand: any, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-md border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[var(--color-text)]">{cand.nombre}</p>
                        <p className="text-[11px] text-[var(--color-muted)]">{cand.contacto}</p>
                      </div>
                      <span className="rounded-md bg-[var(--color-info-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-info)]">
                        Cargado
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <hr className="border-[var(--color-border)]" />

            <form onSubmit={(e) => agregarCandidato(e, leadAbierto.id)} className="mt-4 space-y-3">
              <h4 className="text-xs font-semibold text-[var(--color-text)]">➕ Vincular nuevo perfil:</h4>
              <Input
                label="Nombre del Profesional *"
                type="text"
                placeholder="Ej: Carlos Silva"
                value={nombreCand}
                onChange={(e) => setNombreCand(e.target.value)}
                required
              />
              <Input
                label="Datos de Contacto / Enlace *"
                type="text"
                placeholder="Ej: linkedin.com/in/..."
                value={contactoCand}
                onChange={(e) => setContactoCand(e.target.value)}
                required
              />
              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row">
                <Button
                  type="button"
                  variant="danger"
                  onClick={() => { setNombreCand(''); setContactoCand(''); setLeadAbierto(null); }}
                >
                  Cerrar
                </Button>
                <Button
                  type="submit"
                  variant={leadAbierto.estado === 'Reclutamiento - Segundo Intento' ? 'danger' : 'primary'}
                  fullWidth
                >
                  ➕ Agregar a la Terna
                </Button>
              </div>
            </form>
          </>
        )}
      </Modal>
    </div>
  );
}
