# SPEC 08 — TalentPoolView

## Objetivo

Reescribir `src/routes/admin/TalentPoolView.tsx` con Card + tabla + Badge. Lógica 100% intacta.

## Archivos

- `src/routes/admin/TalentPoolView.tsx` (reescrito)

## Comportamiento

- Header con título "👤 Banco de Talentos Reutilizables" + subtítulo
- Card con tabla: Nombre, Datos de Contacto, Skills Validadas (Badge), Proceso de Origen
- Empty state cuando `bancoTalento.length === 0`

## Lógica intacta

- `useEffect` que carga `pipeline_reclutamiento` y filtra candidatos con `status_decision === 'rechazado'`
- Inyección de `origen_empresa` y `skills_must` fallback
