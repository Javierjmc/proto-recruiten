# SPEC 04 — FormView público

## Objetivo

Reescribir `src/routes/public/FormView.tsx` con layout split 50/50 (panel decorativo violeta + card de formulario) y card de éxito rediseñada.

## Archivos

- `src/routes/public/FormView.tsx` (reescrito)

## Comportamiento

- Layout split 50/50 desktop, stack mobile (panel decorativo oculto en mobile)
- **Panel izquierdo** (decorativo):
  - Fondo gradiente violeta (mismo estilo que Login)
  - `hero.png` centrado
  - Headline "Encuentra el talento IT que tu empresa necesita"
  - Subtítulo y 3 bullets de valor
- **Panel derecho** (formulario):
  - Card blanca con el formulario actual migrado a componentes UI
  - Header con título "Requerimiento de Talento IT" + subtítulo
  - Grid 2 columnas para email + teléfono
  - Campos full width: nombre, empresa, select servicio, textarea mensaje
  - Botón "Enviar Requerimiento a Ventas" (primary, fullWidth, lg)
- **Card de éxito:**
  - Check verde grande
  - "¡Solicitud Recibida Correctamente!"
  - Mensaje original
  - Botón "Enviar otra solicitud" (success, fullWidth)

## Lógica intacta

- `useState` formData y enviado igual
- `handleChange` y `handleSubmit` sin cambios
- `localStorage.pipeline_reclutamiento` igual
- Reset del form tras éxito igual
