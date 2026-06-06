import { useState, type ChangeEvent, type FormEvent } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import ServiceSelector, { type ServiceOption } from '@/components/forms/ServiceSelector';
import heroImg from '@/assets/hero.png';

const SERVICE_OPTIONS: ServiceOption[] = [
  {
    value: 'Asistente Administrativo',
    label: 'Asistente Administrativo',
    description: 'Agenda, correos, tareas operativas y soporte al equipo',
    icon: '📋',
  },
  {
    value: 'Asistente de Desarrollo Web',
    label: 'Asistente de Desarrollo Web',
    description: 'Construcción y mantenimiento de sitios y aplicaciones',
    icon: '💻',
  },
  {
    value: 'Asistente de Automatizaciones',
    label: 'Asistente de Automatizaciones',
    description: 'Flujos con IA y herramientas no-code para automatizar procesos',
    icon: '⚙️',
  },
  {
    value: 'Asistente de Marketing',
    label: 'Asistente de Marketing',
    description: 'Contenido, redes sociales y campañas digitales',
    icon: '📣',
  },
  {
    value: 'Asistente de Ventas',
    label: 'Asistente de Ventas',
    description: 'Prospección, gestión de CRM y seguimiento comercial',
    icon: '💼',
  },
  {
    value: 'Asistente de Diseño',
    label: 'Asistente de Diseño',
    description: 'Branding, piezas gráficas y experiencia de usuario',
    icon: '🎨',
  },
];

const DEFAULT_SERVICE = 'Asistente de Desarrollo Web';

export default function FormView() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    empresa: '',
    tipo_servicio: DEFAULT_SERVICE,
    mensaje: ''
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nuevoLead = {
      id: Date.now(),
      cliente_nombre: formData.nombre,
      email: formData.email,
      telefono: formData.telefono,
      empresa: formData.empresa,
      tipo_servicio: formData.tipo_servicio,
      mensaje: formData.mensaje,
      estado: 'Nuevo Lead',
      candidatos: [],
      intentos: 1,
      presupuesto: '',
      skills_must: '',
      skills_nice: '',
      responsabilidades: ''
    };

    const pipelineActual = JSON.parse(localStorage.getItem('pipeline_reclutamiento') || '[]');
    localStorage.setItem('pipeline_reclutamiento', JSON.stringify([nuevoLead, ...pipelineActual]));

    setEnviado(true);
    setFormData({ nombre: '', email: '', telefono: '', empresa: '', tipo_servicio: DEFAULT_SERVICE, mensaje: '' });
  };

  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      <aside className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1a0b2e] via-[#3d1275] to-[#7e14ff] p-12 text-white lg:flex">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#aa3bff]/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-[#7e14ff]/40 blur-3xl" />

        <div className="relative z-10 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/80">
          <span className="inline-block h-2 w-2 rounded-full bg-white" />
          GTC · Recruiting Platform
        </div>

        <div className="relative z-10 flex flex-col items-center gap-8 text-center">
          <img
            src={heroImg}
            alt="GTC recruiting platform"
            className="h-56 w-56 drop-shadow-2xl"
          />
          <h1 className="text-4xl font-bold leading-tight">
            Encuentra el talento IT <br /> que tu empresa necesita
          </h1>
          <p className="max-w-md text-sm text-white/85">
            Déjanos las especificaciones del cargo y nuestro equipo comercial
            estructurará la terna ideal en menos de 72h.
          </p>
        </div>

        <ul className="relative z-10 space-y-2 text-sm text-white/85">
          <li className="flex items-start gap-2">
            <span className="mt-0.5 text-[#ede6ff]">✓</span>
            Equipo pre-validado con evaluación técnica continua
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 text-[#ede6ff]">✓</span>
            Onboarding contractual y legal gestionado por nosotros
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-0.5 text-[#ede6ff]">✓</span>
            Reemplazo garantizado durante los primeros 90 días
          </li>
        </ul>
      </aside>

      <main className="flex flex-1 items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-xl">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <img src={heroImg} alt="GTC" className="h-10 w-10" />
            <span className="text-sm font-bold uppercase tracking-widest text-[var(--color-primary)]">
              GTC Recruiting
            </span>
          </div>

          <Card className="p-8 sm:p-10">
            {enviado ? (
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-success-soft)] text-3xl text-[var(--color-success)]">
                  ✓
                </div>
                <h2 className="text-2xl font-bold text-[var(--color-text)]">
                  ¡Solicitud Recibida Correctamente!
                </h2>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  Un Solution Architect del equipo comercial se comunicará
                  contigo en los próximos minutos para calificar los
                  requerimientos e iniciar el reclutamiento.
                </p>
                <Button
                  variant="success"
                  size="lg"
                  fullWidth
                  className="mt-6"
                  onClick={() => setEnviado(false)}
                >
                  Enviar otra solicitud
                </Button>
              </div>
            ) : (
              <>
                <header className="mb-6">
                  <h2 className="text-2xl font-bold text-[var(--color-text)]">
                    Requerimiento de Talento IT
                  </h2>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    Déjanos las especificaciones del cargo y nuestro equipo
                    comercial estructurará la terna ideal.
                  </p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    label="Tu Nombre Completo *"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    type="text"
                    placeholder="Ej: Juan Pérez"
                    required
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Input
                      label="Correo Electrónico Corporativo *"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      type="email"
                      placeholder="juan@empresa.com"
                      required
                    />
                    <Input
                      label="Teléfono de Contacto *"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      type="text"
                      placeholder="Ej: +58412..."
                      required
                    />
                  </div>

                  <Input
                    label="Nombre de la Empresa *"
                    name="empresa"
                    value={formData.empresa}
                    onChange={handleChange}
                    type="text"
                    placeholder="Ej: Global Tech"
                    required
                  />

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[var(--color-text)]">
                      ¿Qué tipo de servicio buscas?
                    </label>
                    <ServiceSelector
                      name="tipo_servicio"
                      value={formData.tipo_servicio}
                      onChange={(value) =>
                        setFormData((prev) => ({ ...prev, tipo_servicio: value }))
                      }
                      options={SERVICE_OPTIONS}
                      required
                    />
                  </div>

                  <Textarea
                    label="Cuéntanos qué perfil necesitas *"
                    name="mensaje"
                    rows={4}
                    value={formData.mensaje}
                    onChange={handleChange}
                    placeholder="Ej: Busco un desarrollador frontend con experiencia en React y TypeScript..."
                    required
                  />

                  <Button type="submit" variant="primary" size="lg" fullWidth>
                    Enviar Requerimiento a Ventas
                  </Button>
                </form>
              </>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
}
