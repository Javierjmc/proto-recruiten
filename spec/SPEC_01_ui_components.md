# SPEC 01 — Componentes UI base

## Objetivo

Crear el set de componentes UI reutilizables sobre Tailwind v4, sin dependencias externas. Todos en `src/components/ui/`, escritos en TS estricto, usando los tokens semánticos del `@theme`.

## Componentes

### Button
- Variants: `primary` | `secondary` | `ghost` | `danger` | `success`
- Sizes: `sm` | `md` | `lg`
- Props: `variant?`, `size?`, `fullWidth?`, `type?`, `disabled?`, `onClick?`, `children`, `className?`, `...rest`
- Extiende `<button>` HTML

### Input
- Props: `label?`, `error?`, `type?`, `placeholder?`, `value`, `onChange`, `className?`, `...rest`
- Estiliza label arriba + input abajo + mensaje de error rojo abajo

### Textarea
- Igual a Input pero `<textarea>`, con `rows?`

### Select
- Props: `label?`, `error?`, `options: { value: string; label: string }[]`, `value`, `onChange`, `className?`, `...rest`

### Card
- Props: `className?`, `children`
- Surface blanca, borde, radius, shadow

### Badge
- Variants: `default` | `primary` | `success` | `warning` | `danger` | `info`
- Props: `variant?`, `className?`, `children`

### Modal
- Props: `open: boolean`, `onClose: () => void`, `title?: string`, `children`, `maxWidth?: string` (default 550px)
- Overlay + ESC para cerrar + click fuera para cerrar

### EmptyState
- Props: `icon?` (ReactNode), `title`, `description?`, `action?` (ReactNode)

### IconBadge
- Pequeño wrapper para mostrar íconos SVG con fondo circular coloreado

## Verificación

- `npm run build` limpio
- `src/components/ui/` contiene los 9 archivos
- No se introduce ninguna dependencia nueva
