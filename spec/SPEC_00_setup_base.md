# SPEC 00 — Setup base

## Objetivo

Dejar el proyecto listo para que los SPECs 01-09 solo peguen clases Tailwind. Instalar Tailwind v4 con su plugin oficial de Vite, definir los design tokens semánticos violeta en `@theme`, configurar el path alias `@/` y reescribir `src/index.css`.

## Dependencias a instalar

```bash
npm install -D tailwindcss @tailwindcss/vite
```

## Archivos a modificar/crear

### 1. `vite.config.ts`

Añadir el plugin `tailwindcss()` y configurar el alias `@/`.

### 2. `src/index.css`

Reemplazar el archivo vacío por:
- `@import "tailwindcss";`
- `@theme { ... }` con tokens semánticos
- Estilos base (reset, scrollbar, etc.)

### 3. `tsconfig.app.json`

Añadir el alias `paths` y `baseUrl`.

### 4. `src/lib/utils.ts`

Crear helper `cn()`.

## Design tokens (paleta violeta)

```
--color-primary: #7e14ff        // violeta profundo (CTAs, sidebar)
--color-primary-hover: #6a0ee0
--color-primary-soft: #ede6ff   // fondos suaves
--color-accent: #aa3bff         // violeta medio (énfasis)
--color-accent-soft: #f3e8ff
--color-surface: #ffffff
--color-bg: #faf7ff             // bg admin con tinte violeta sutil
--color-bg-alt: #f5f0ff
--color-text: #0f0a1f           // texto principal casi-negro violáceo
--color-muted: #6b6483          // texto secundario
--color-border: #e5e0f0
--color-sidebar-bg: #1a0b2e     // sidebar violeta oscuro
--color-sidebar-text: #c4b5fd
--color-sidebar-active: #7e14ff
--color-danger: #dc2626
--color-danger-soft: #fee2e2
--color-success: #16a34a
--color-success-soft: #dcfce7
--color-warning: #ea580c
--color-warning-soft: #fff7ed
--color-info: #2563eb
--color-info-soft: #eff6ff
--radius-card: 12px
--radius-input: 8px
--shadow-card: 0 4px 12px rgba(126, 20, 255, 0.08)
--shadow-modal: 0 20px 25px -5px rgba(15, 10, 31, 0.2)
```

## Verificación

```bash
npm run build
npm run lint
```

Ambas deben pasar. `npm run dev` debe seguir funcionando y la app debe verse sin estilos rotos (fondo blanco por defecto hasta que los SPECs siguientes apliquen clases).
