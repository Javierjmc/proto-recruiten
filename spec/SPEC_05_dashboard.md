# SPEC 05 — Dashboard

## Objetivo

Mejorar `DashboardView` con 4 cards placeholder de métricas futuras y copy de bienvenida. Sin estado, sin lógica nueva (visual only).

## Archivos

- `src/routes/admin/DashboardView.tsx` (reescrito)
- `src/components/dashboard/MetricCard.tsx` (nuevo, helper)

## Comportamiento

- Header con título "Dashboard" + subtítulo
- 4 cards en grid responsive (1 col mobile, 2 tablet, 4 desktop):
  - **Leads activos** (ícono 📥, tono primary)
  - **Vacantes en búsqueda** (ícono 🔍, tono info)
  - **Tasa de contratación** (ícono ✅, tono success)
  - **Talentos en banco** (ícono 👤, tono warning)
- Cada card:
  - `IconBadge` con el ícono
  - Título del métrico
  - Valor "—"
  - Label pequeño "Próximamente"
- Card inferior con copy "Aquí verás tus gráficos y métricas operacionales" y un mini-CTA "Ver leads entrantes" → `/leads`
