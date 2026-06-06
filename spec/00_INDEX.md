# Índice de SPECs — Refactorización Visual

Roadmap maestro de la migración a Tailwind v4 + componentes UI propios, alineados al branding violeta del favicon.

## Reglas globales

- **Scope:** solo visual. NO se toca lógica, handlers, useState/useEffect, tipos existentes ni `localStorage`.
- **Branching:** un SPEC = una rama `feat/javier/spec-XX-nombre-corto` = un PR.
- **Verificación post-SPEC:** `npm run build` y `npm run lint` deben pasar limpios.
- **Credenciales de prueba del login:** `admin@gtc.com` / `admin123`.
- **Branding:** paleta violeta/morado del favicon (`#7e14ff`, `#aa3bff`, `#863bff`).

## Orden de ejecución

| # | SPEC | Estado | Bloquea a |
|---|------|--------|-----------|
| 00 | [Setup base](./SPEC_00_setup_base.md) | [x] en curso | 01+ |
| 01 | [Componentes UI base](./SPEC_01_ui_components.md) | [ ] | 02-09 |
| 02 | [Login](./SPEC_02_login.md) | [ ] | nada (entregable visible) |
| 03 | [AdminLayout](./SPEC_03_admin_layout.md) | [ ] | 05-09 |
| 04 | [Form público](./SPEC_04_form_public.md) | [ ] | nada |
| 05 | [Dashboard](./SPEC_05_dashboard.md) | [ ] | nada |
| 06 | [Leads (3 modales)](./SPEC_06_leads.md) | [ ] | nada |
| 07 | [Vacancies](./SPEC_07_vacancies.md) | [ ] | nada |
| 08 | [Talent Pool](./SPEC_08_talent_pool.md) | [ ] | nada |
| 09 | [Clients](./SPEC_09_clients.md) | [ ] | nada |

## Smoke test final (post-SPEC 09)

1. `npm run build` limpio
2. `npm run lint` limpio
3. Flujo manual end-to-end:
   - `/` → enviar lead
   - `/login` con `admin@gtc.com / admin123` → entra
   - `/leads` → ver el nuevo lead
   - Calificar → enviar a RRHH
   - `/vacancies` → ver el nuevo proceso
   - Logout desde sidebar
   - Intentar `/dashboard` directo → redirige a `/login`

## Convenciones

- Path alias `@/` → `./src`
- Componentes UI en `src/components/ui/`
- `cn()` helper en `src/lib/utils.ts`
- Tokens semánticos en `@theme` de `src/index.css` (nunca colores hardcoded en componentes)
