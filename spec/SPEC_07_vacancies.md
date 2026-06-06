# SPEC 07 — VacanciesView

## Objetivo

Reescribir `src/routes/admin/VacanciesView.tsx` con la misma estructura (2 secciones + modal) pero migrando todo el styling inline a clases Tailwind y a los componentes UI. **Lógica 100% intacta**.

## Archivos

- `src/routes/admin/VacanciesView.tsx` (reescrito)

## Comportamiento

- Header con título "🔍 Vacantes en Búsqueda Activa" + subtítulo
- **Sección 1 (rojo):** "⚠️ REINGRESO: Segundo Intento por Terna Rechazada" en Card con borde danger
  - Filas con Empresa (clickable, expande/colapsa detalles), Feedback del Cliente, Progreso (badge), Acción
  - Detalles expandidos: Presupuesto, Must, Nice, Responsabilidades
- **Sección 2 (default):** "📥 Flujos en Primer Intento" en Card
  - Filas similares sin feedback
  - Detalles expandidos: Nice, Responsabilidades
- **Modal de "Asignar Candidato":**
  - Header con nombre empresa + progreso
  - Info box: must + nice
  - Si hay feedback, box rojo con el texto
  - Lista de postulantes ya vinculados (o empty state mini)
  - Form: input nombre + input contacto + botones

## Lógica 100% intacta

- `cargarDatos`, filtros, `agregarCandidato`
- `useEffect` que sincroniza `leadAbierto` cuando cambian `procesos` (aunque tenga warning de lint)
- Cambio de estado a "Perfiles Listos" al llegar a 3
- `setLeadAbierto(null)` automático al completar terna
- Toggle expandir fila
- `localStorage.pipeline_reclutamiento` igual
