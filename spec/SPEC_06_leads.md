# SPEC 06 — LeadsView

## Objetivo

Reescribir `src/routes/admin/LeadsView.tsx` migrando todo el styling inline a clases Tailwind y a los componentes UI, **sin tocar ningún handler, useState, useEffect, filtro, validación, alert, ni la persistencia en localStorage**.

## Archivos

- `src/routes/admin/LeadsView.tsx` (reescrito)

## Comportamiento

- Header con título "Bandeja Comercial (Ventas)" + subtítulo + botón "Registrar Cuenta Manual"
- **Sección 1:** "Solicitudes desde Formulario Web Público" en `Card`
  - Si vacía: `EmptyState` con texto "No hay solicitudes de clientes externos pendientes por calificar."
  - Si tiene: tabla con Empresa/Solicitante, Contacto, Mensaje/Perfil Solicitado, Acción
  - Botón "Calificar Requisito" en cada fila
- **Sección 2:** "¡Perfiles Listos para Presentación!" en `Card` con borde violeta
  - Si vacía: empty state
  - Si tiene: tabla con Empresa, Contacto Directo, Candidatos Asignados
  - Badge "2DO INTENTO" o "3RA PRESENTACIÓN" según intentos
  - Botón "Evaluar Candidatos"
- **3 modales preservados 1:1** (usando `Modal`):
  1. **Registro manual:** 6 campos en grid 2 cols + 2 botones (submit + cancelar)
  2. **Calificar requisito web:** muestra el mensaje del cliente + 4 campos + 2 botones
  3. **Evaluar terna:** lista de candidatos con botones "Aceptar"/"Rechazar" + feedback textarea si ninguno aprobado + 2 botones

## Lógica 100% intacta

- `cargarLeads`, `crearLeadComercial`, `guardarCalificacionWeb`, `actualizarDecisionCandidato`, `finalizarEvaluacionTerna`
- Validación de feedback obligatorio con `alert` (se mantiene el `alert` original)
- Lógica de descartes automáticos
- Reset de estados tras cada acción
- Filtros `leadsNuevosWeb` y `listosParaPresentar`
- 19 props de `styles` → migradas a clases Tailwind
