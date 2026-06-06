import { useEffect, useState, type FormEvent } from 'react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import Textarea from '@/components/ui/Textarea';

export default function LeadsView() {
  const [leads, setLeads] = useState<any[]>([]);
  const [leadSeleccionado, setLeadSeleccionado] = useState<any | null>(null);
  const [leadParaCalificar, setLeadParaCalificar] = useState<any | null>(null);
  const [feedbackTexto, setFeedbackTexto] = useState('');

  const [mostrarModalManual, setMostrarModalManual] = useState(false);

  const [calificarPresupuesto, setCalificarPresupuesto] = useState('');
  const [calificarMust, setCalificarMust] = useState('');
  const [calificarNice, setCalificarNice] = useState('');
  const [calificarResponsabilidades, setCalificarResponsabilidades] = useState('');

  const [nuevaEmpresa, setNuevaEmpresa] = useState('');
  const [contactoCliente, setContactoCliente] = useState('');
  const [skillsMust, setSkillsMust] = useState('');
  const [skillsNice, setSkillsNice] = useState('');
  const [responsabilidades, setResponsabilidades] = useState('');
  const [presupuesto, setPresupuesto] = useState('');

  const cargarLeads = () => {
    const almacenados = localStorage.getItem('pipeline_reclutamiento');
    setLeads(almacenados ? JSON.parse(almacenados) : []);
  };

  useEffect(() => {
    cargarLeads();
  }, []);

  const crearLeadComercial = (e: FormEvent) => {
    e.preventDefault();
    if (!nuevaEmpresa || !contactoCliente || !skillsMust || !presupuesto) return;

    const nuevoRegistro = {
      id: Date.now(),
      empresa: nuevaEmpresa,
      cliente_nombre: 'Registro Manual',
      telefono: contactoCliente,
      email: '',
      tipo_servicio: 'Staff Augmentation',
      mensaje: 'Registrado internamente por el comercial.',
      skills_must: skillsMust,
      skills_nice: skillsNice,
      responsabilidades: responsabilidades,
      presupuesto: presupuesto,
      estado: 'En Búsqueda',
      intentos: 1,
      candidatos: []
    };

    const listaActualizada = [nuevoRegistro, ...leads];
    localStorage.setItem('pipeline_reclutamiento', JSON.stringify(listaActualizada));
    setLeads(listaActualizada);

    setNuevaEmpresa(''); setContactoCliente(''); setSkillsMust('');
    setSkillsNice(''); setResponsabilidades(''); setPresupuesto('');
    setMostrarModalManual(false);
  };

  const guardarCalificacionWeb = (e: FormEvent) => {
    e.preventDefault();
    if (!leadParaCalificar || !calificarPresupuesto || !calificarMust) return;

    const pipelineActualizado = leads.map((l) => {
      if (l.id === leadParaCalificar.id) {
        return {
          ...l,
          presupuesto: calificarPresupuesto,
          skills_must: calificarMust,
          skills_nice: calificarNice,
          responsabilidades: calificarResponsabilidades,
          estado: 'En Búsqueda',
          intentos: 1
        };
      }
      return l;
    });

    localStorage.setItem('pipeline_reclutamiento', JSON.stringify(pipelineActualizado));
    setLeads(pipelineActualizado);
    setLeadParaCalificar(null);
    setCalificarPresupuesto(''); setCalificarMust(''); setCalificarNice(''); setCalificarResponsabilidades('');
  };

  const actualizarDecisionCandidato = (candNombre: string, decision: 'aprobado' | 'rechazado') => {
    if (!leadSeleccionado) return;

    const candidatosActualizados = leadSeleccionado.candidatos.map((c: any) => {
      if (c.nombre === candNombre) {
        return { ...c, status_decision: decision };
      }
      return c;
    });

    setLeadSeleccionado({ ...leadSeleccionado, candidatos: candidatosActualizados });
  };

  const finalizarEvaluacionTerna = () => {
    if (!leadSeleccionado) return;

    const tieneAprobado = leadSeleccionado.candidatos.some((c: any) => c.status_decision === 'aprobado');

    if (!tieneAprobado && !feedbackTexto.trim()) {
      alert('🚨 Operación bloqueada: Es obligatorio dejar un feedback detallado del motivo de rechazo de la terna para que RRHH pueda buscar nuevos perfiles.');
      return;
    }

    const candidatosProcesados = leadSeleccionado.candidatos.map((c: any) => {
      if (tieneAprobado && c.status_decision !== 'aprobado') {
        return { ...c, status_decision: 'rechazado' };
      }
      if (!tieneAprobado && c.status_decision !== 'rechazado') {
        return { ...c, status_decision: 'rechazado' };
      }
      return c;
    });

    const pipelineActualizado = leads.map((l) => {
      if (l.id === leadSeleccionado.id) {
        if (tieneAprobado) {
          return {
            ...l,
            estado: 'Contratado',
            candidatos: candidatosProcesados
          };
        } else {
          return {
            ...l,
            estado: 'Reclutamiento - Segundo Intento',
            intentos: (l.intentos || 1) + 1,
            feedback_comercial: feedbackTexto,
            candidatos: []
          };
        }
      }
      return l;
    });

    if (!tieneAprobado) {
      const datosGlobalesLimpios = pipelineActualizado.map((leadItem) => {
        if (leadItem.id === leadSeleccionado.id) {
          return { ...leadItem, historico_candidatos_rechazados: candidatosProcesados };
        }
        return leadItem;
      });
      localStorage.setItem('pipeline_reclutamiento', JSON.stringify(datosGlobalesLimpios));
      setLeads(datosGlobalesLimpios);
    } else {
      localStorage.setItem('pipeline_reclutamiento', JSON.stringify(pipelineActualizado));
      setLeads(pipelineActualizado);
    }

    setFeedbackTexto('');
    setLeadSeleccionado(null);
  };

  const leadsNuevosWeb = leads.filter((l) => l.estado === 'Nuevo Lead');
  const listosParaPresentar = leads.filter((l) => l.candidatos && l.candidatos.length >= 3 && l.estado !== 'Contratado');

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Bandeja Comercial (Ventas)</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Gestiona las solicitudes entrantes y evalúa las respuestas de selección.
          </p>
        </div>
        <Button variant="primary" onClick={() => setMostrarModalManual(true)}>
          ➕ Registrar Cuenta Manual
        </Button>
      </header>

      <Card className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-[var(--color-text)]">
            🌐 Solicitudes desde Formulario Web Público
          </h2>
          <Badge variant="primary">{leadsNuevosWeb.length} pendientes</Badge>
        </div>

        {leadsNuevosWeb.length === 0 ? (
          <EmptyState
            icon="📭"
            title="Sin solicitudes pendientes"
            description="No hay solicitudes de clientes externos pendientes por calificar."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg)] text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  <th className="px-4 py-3">Empresa / Solicitante</th>
                  <th className="px-4 py-3">Contacto</th>
                  <th className="px-4 py-3">Mensaje / Perfil Solicitado</th>
                  <th className="px-4 py-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody>
                {leadsNuevosWeb.map((lead) => (
                  <tr key={lead.id} className="border-b border-[var(--color-border)] last:border-0">
                    <td className="px-4 py-4">
                      <p className="font-semibold text-[var(--color-text)]">{lead.empresa}</p>
                      <p className="text-xs text-[var(--color-muted)]">{lead.tipo_servicio}</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-[var(--color-text)]">{lead.cliente_nombre}</p>
                      <p className="text-xs text-[var(--color-muted)]">{lead.telefono || lead.email}</p>
                    </td>
                    <td className="max-w-xs px-4 py-4 text-xs text-[var(--color-muted)]">
                      "{lead.mensaje}"
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setLeadParaCalificar(lead)}
                      >
                        🛠️ Calificar Requisito
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Card className="border-[var(--color-primary)]/30 bg-gradient-to-br from-[var(--color-primary-soft)]/40 to-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[var(--color-primary)]">
              🔥 ¡Perfiles Listos para Presentación!
            </h2>
            <p className="text-xs text-[var(--color-muted)]">
              RRHH completó la terna. Llama al cliente y evalúa las decisiones de aceptación o rechazo.
            </p>
          </div>
          <Badge variant="primary">{listosParaPresentar.length} listas</Badge>
        </div>

        {listosParaPresentar.length === 0 ? (
          <EmptyState
            icon="⏳"
            title="Sin ternas completas"
            description="No hay ternas completas esperando resolución comercial."
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-primary)]/20 bg-white/60 text-left text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                  <th className="px-4 py-3">Empresa</th>
                  <th className="px-4 py-3">Contacto Directo</th>
                  <th className="px-4 py-3 text-right">Candidatos Asignados</th>
                </tr>
              </thead>
              <tbody>
                {listosParaPresentar.map((lead) => (
                  <tr key={lead.id} className="border-b border-[var(--color-primary)]/10 last:border-0">
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-[var(--color-text)]">{lead.empresa}</p>
                      {lead.intentos === 2 && <Badge variant="warning" className="mt-1">⏳ 2DO INTENTO</Badge>}
                      {lead.intentos > 2 && <Badge variant="danger" className="mt-1">🚨 {lead.intentos}RA PRESENTACIÓN</Badge>}
                    </td>
                    <td className="px-4 py-4 text-[var(--color-text)]">
                      {lead.contacto || lead.telefono || 'No registrado'}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <Button
                        size="sm"
                        variant="success"
                        onClick={() => setLeadSeleccionado(lead)}
                      >
                        Evaluar Candidatos
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        open={mostrarModalManual}
        onClose={() => setMostrarModalManual(false)}
        title="📥 Registrar Nueva Cuenta Manual"
        maxWidth="650px"
      >
        <p className="mb-5 text-sm text-[var(--color-muted)]">
          Estructura un requerimiento capturado de forma directa.
        </p>
        <form onSubmit={crearLeadComercial} className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              label="Empresa *"
              type="text"
              placeholder="Ej: Stylo10"
              value={nuevaEmpresa}
              onChange={(e) => setNuevaEmpresa(e.target.value)}
              required
            />
            <Input
              label="Contacto / Teléfono *"
              type="text"
              placeholder="Ej: +58414..."
              value={contactoCliente}
              onChange={(e) => setContactoCliente(e.target.value)}
              required
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              label="Must Have (Obligatorios) *"
              type="text"
              placeholder="Ej: Liquid, Tailwind CSS"
              value={skillsMust}
              onChange={(e) => setSkillsMust(e.target.value)}
              required
            />
            <Input
              label="Nice to Have (Deseables)"
              type="text"
              placeholder="Ej: Shopify Storefront API"
              value={skillsNice}
              onChange={(e) => setSkillsNice(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Input
              label="Presupuesto Estimado *"
              type="text"
              placeholder="Ej: $2800/mes"
              value={presupuesto}
              onChange={(e) => setPresupuesto(e.target.value)}
              required
            />
            <Input
              label="Responsabilidades Clave"
              type="text"
              placeholder="Ej: Creación de themes a medida"
              value={responsabilidades}
              onChange={(e) => setResponsabilidades(e.target.value)}
            />
          </div>
          <div className="flex flex-col-reverse gap-2 pt-3 sm:flex-row">
            <Button type="button" variant="secondary" onClick={() => setMostrarModalManual(false)}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary" fullWidth>
              🚀 Enviar Requerimiento a RRHH
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        open={!!leadParaCalificar}
        onClose={() => setLeadParaCalificar(null)}
        title={leadParaCalificar ? `Estructurar Solicitud: ${leadParaCalificar.empresa}` : ''}
      >
        {leadParaCalificar && (
          <>
            <div className="mb-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3 text-xs text-[var(--color-text)]">
              <strong>Mensaje del cliente:</strong> "{leadParaCalificar.mensaje}"
            </div>
            <form onSubmit={guardarCalificacionWeb} className="space-y-3">
              <Input
                label="Presupuesto Autorizado *"
                type="text"
                placeholder="Ej: $3200/mes"
                value={calificarPresupuesto}
                onChange={(e) => setCalificarPresupuesto(e.target.value)}
                required
              />
              <Input
                label="Tecnologías Excluyentes (Must Have) *"
                type="text"
                placeholder="Ej: Next.js, Supabase"
                value={calificarMust}
                onChange={(e) => setCalificarMust(e.target.value)}
                required
              />
              <Input
                label="Tecnologías Deseables (Nice to have)"
                type="text"
                placeholder="Ej: TypeScript, Tailwind"
                value={calificarNice}
                onChange={(e) => setCalificarNice(e.target.value)}
              />
              <Input
                label="Responsabilidades Básicas"
                type="text"
                placeholder="Ej: Core de base de datos"
                value={calificarResponsabilidades}
                onChange={(e) => setCalificarResponsabilidades(e.target.value)}
              />
              <div className="flex flex-col-reverse gap-2 pt-3 sm:flex-row">
                <Button type="button" variant="danger" onClick={() => setLeadParaCalificar(null)}>
                  Cerrar
                </Button>
                <Button type="submit" variant="success" fullWidth>
                  🚀 Liberar y Enviar a RRHH
                </Button>
              </div>
            </form>
          </>
        )}
      </Modal>

      <Modal
        open={!!leadSeleccionado}
        onClose={() => { setLeadSeleccionado(null); setFeedbackTexto(''); }}
        title={leadSeleccionado ? `Presentación: ${leadSeleccionado.empresa}` : ''}
        maxWidth="650px"
      >
        {leadSeleccionado && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs text-[var(--color-muted)]">
                Establece las decisiones. Al aceptar uno, los demás se marcarán como rechazados automáticamente.
              </p>
              {leadSeleccionado.intentos > 1 && (
                <Badge variant={leadSeleccionado.intentos === 2 ? 'warning' : 'danger'}>
                  Iteración N° {leadSeleccionado.intentos}
                </Badge>
              )}
            </div>

            <div className="space-y-3">
              {leadSeleccionado.candidatos?.map((cand: any, index: number) => {
                const esAprobado = cand.status_decision === 'aprobado';
                const esRechazado = cand.status_decision === 'rechazado';

                return (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-lg border border-[var(--color-border)] bg-white p-4 shadow-sm"
                  >
                    <div>
                      <p className="text-sm font-bold text-[var(--color-text)]">{cand.nombre}</p>
                      <p className="text-xs text-[var(--color-muted)]">{cand.contacto}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant={esAprobado ? 'success' : 'secondary'}
                        onClick={() => actualizarDecisionCandidato(cand.nombre, 'aprobado')}
                      >
                        👍 Aceptar
                      </Button>
                      <Button
                        size="sm"
                        variant={esRechazado ? 'danger' : 'secondary'}
                        onClick={() => actualizarDecisionCandidato(cand.nombre, 'rechazado')}
                      >
                        👎 Rechazar
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            {!leadSeleccionado.candidatos?.some((c: any) => c.status_decision === 'aprobado') && (
              <div className="mt-4">
                <label className="mb-1.5 block text-xs font-semibold text-[var(--color-danger)]">
                  🚨 Motivo de rechazo de la terna * (Obligatorio si se descartan todos)
                </label>
                <Textarea
                  placeholder="Explica detalladamente por qué los perfiles no aplican (Ej: Stack técnico bajo, desfase de presupuesto...)"
                  value={feedbackTexto}
                  onChange={(e) => setFeedbackTexto(e.target.value)}
                  rows={3}
                />
              </div>
            )}

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row">
              <Button
                type="button"
                variant="secondary"
                onClick={() => { setLeadSeleccionado(null); setFeedbackTexto(''); }}
              >
                Cancelar
              </Button>
              <Button variant="primary" fullWidth onClick={finalizarEvaluacionTerna}>
                💾 Guardar Resoluciones y Notificar
              </Button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
