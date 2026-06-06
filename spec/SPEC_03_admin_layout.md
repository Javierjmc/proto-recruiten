# SPEC 03 — AdminLayout

## Objetivo

Reescribir `src/components/layouts/AdminLayout.tsx` con sidebar violeta oscuro, íconos SVG inline por link, highlight del link activo y botón de logout en el footer del sidebar.

## Archivos

- `src/components/layouts/AdminLayout.tsx` (reescrito)
- `src/components/layouts/SidebarLink.tsx` (nuevo, helper para NavLink con ícono)

## Comportamiento

- Sidebar fija 256px, fondo `--color-sidebar-bg` (`#1a0b2e`)
- Header del sidebar: logo + título "Admin Panel" + subtítulo "GTC Recruiting"
- Nav con 5 links (Dashboard, Comercial, Reclutamiento, Banco de Talentos, Clientes)
- Link activo: fondo `--color-sidebar-active` con texto blanco
- Link hover: `--color-sidebar-hover` (rgba violeta)
- Footer del sidebar: botón "Cerrar sesión" con ícono
- Main: `bg-bg`, padding 32px, scroll independiente

## Lógica intacta

- `handleLogout` igual
- `Outlet` sigue inyectando las vistas
- `navigate('/login')` tras logout
