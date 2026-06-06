# SPEC 10 — ServiceSelector (radio cards)

## Objetivo

Reemplazar el `<Select>` actual de "¿Qué tipo de servicio buscas?" en `FormView` por un grid de radio cards visuales, una por cada categoría de asistente.

## Justificación del cambio de UX

Con 5-6 opciones, un `<select>` se queda corto: el visitante no sabe qué incluye cada servicio. Las radio cards:

- Son más visuales y modernas
- Comunican el scope de cada servicio (icono + título + descripción corta)
- Permiten al cliente identificar visualmente la opción correcta
- Mejoran el look del formulario público (cara de la marca)

## Servicios a mostrar

| Value | Título | Descripción | Ícono |
|---|---|---|---|
| `Asistente Administrativo` | Asistente Administrativo | Agenda, correos, tareas operativas | 📋 |
| `Asistente de Desarrollo Web` | Asistente de Desarrollo Web | Sitios, apps y mantenimiento | 💻 |
| `Asistente de Automatizaciones` | Asistente de Automatizaciones | Flujos IA y herramientas no-code | ⚙️ |
| `Asistente de Marketing` | Asistente de Marketing | Contenido, redes y campañas | 📣 |
| `Asistente de Ventas` | Asistente de Ventas | Prospección, CRM y seguimiento | 💼 |
| `Asistente de Diseño` | Asistente de Diseño | Branding, piezas y UX/UI | 🎨 |

## Archivos

- `src/components/forms/ServiceSelector.tsx` (nuevo)
- `src/routes/public/FormView.tsx` (modificado: reemplaza `Select` por `ServiceSelector`)

## Componente `ServiceSelector`

```ts
interface ServiceOption {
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
```

### Visual

- Grid 1 col mobile, 2 col tablet, 3 col desktop
- Cada card:
  - Borde default `var(--color-border)`
  - Hover: sombra + borde violeta suave
  - Seleccionada: borde `var(--color-primary)` 2px + fondo `var(--color-primary-soft)` + ícono dentro de IconBadge primary
  - No seleccionada: ícono dentro de IconBadge muted
- Layout interno: ícono grande (3xl) + título bold + descripción 2 líneas
- Toda la card es clickeable (`<label>` envuelve un `<input type="radio" class="sr-only">`)
- Focus visible accesible

## Cambios en FormView

- Quitar `SERVICE_OPTIONS` del FormView
- Importar `ServiceSelector` y pasar la nueva lista
- Cambiar initial state de `tipo_servicio` a `'Asistente de Desarrollo Web'` (default razonable)
- Cambiar reset en `handleSubmit` al mismo default
- Quitar el import de `Select` (ya no se usa en este archivo)

## Lógica intacta

- `handleChange` no cambia: sigue siendo `(e) => setFormData({...formData, [name]: value})` — `ServiceSelector` emite el `value` desde `onChange` directamente
- `nuevoLead.tipo_servicio` sigue guardando el value en `localStorage`
- Validación HTML5 `required` sigue funcionando (el primer radio del grupo lo tiene)

## Verificación

- `npm run build` limpio
- Click en cada card la marca como activa
- Submit guarda el `value` seleccionado en `localStorage.pipeline_reclutamiento[0].tipo_servicio`
- En `/leads` (admin), el badge "Tipo de servicio" refleja el value elegido
