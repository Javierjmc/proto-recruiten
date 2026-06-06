# SPEC 09 — ClientsView

## Objetivo

Reescribir `src/routes/admin/ClientsView.tsx` con Card + tabla + Badge. Lógica 100% intacta.

## Archivos

- `src/routes/admin/ClientsView.tsx` (reescrito)

## Comportamiento

- Header con título "💼 Clientes Activos Contratados" + subtítulo
- Card con tabla: Cuenta/Empresa, Contacto del Cliente, Asistente Asignado, Estatus
- Badge "Servicio Activo" en columna Estatus
- Empty state cuando no hay clientes contratados

## Lógica intacta

- `useEffect` que carga `pipeline_reclutamiento` y filtra `estado === 'Contratado'`
- Búsqueda del candidato con `status_decision === 'aprobado'` por cada cliente
- Fallback "Talento Asignado" si no hay aprobado
