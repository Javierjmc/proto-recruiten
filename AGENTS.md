# AGENTS.md

<!-- INSFORGE:START -->
## InsForge backend

This project uses [InsForge](https://insforge.dev): an all-in-one, open-source Postgres-based backend (BaaS) that gives this app a database, authentication, file storage, edge functions, realtime, an AI model gateway, and payments through one platform.

- **Project:** **proto-recruiten** (API base `https://a34mb9dc.us-east.insforge.app`)
- **Skills:** these InsForge skills are installed for supported coding agents. Reach for them before implementing any InsForge feature instead of guessing the API:
  - `insforge`: app code with the `@insforge/sdk` client (database CRUD, auth, storage, edge functions, realtime, AI, email, and Stripe payments).
  - `insforge-cli`: backend and infrastructure via the `insforge` CLI (projects, SQL, migrations, RLS policies, storage buckets, functions, secrets, payment setup, schedules, deploys).
  - `insforge-debug`: diagnosing failures (SDK/HTTP errors, RLS denials, auth and OAuth issues) and running security or performance audits.
  - `insforge-integrations`: wiring external auth providers (Clerk, Auth0, WorkOS, Better Auth, etc.) for JWT-based RLS, or the OKX x402 payment facilitator.
  - `find-skills`: discovering additional skills on demand.
- **Credentials:** app code reads keys from `.env.local`; the CLI reads `.insforge/project.json`. Never hardcode or commit keys.

Key patterns:

- Database inserts take an array: `insert([{ ... }])`.
- Reference users with `auth.users(id)`; use `auth.uid()` in RLS policies.
- For storage uploads, persist both the returned `url` and `key`.
<!-- INSFORGE:END -->

---

## Reglas del proyecto (proto-recruiten)

### Idioma
- **Responder siempre en español**.

### Stack
- **Frontend:** React + TypeScript + Vite
- **Backend:** InsForge (Postgres, Auth, Storage, Functions, Realtime, AI, Email, Payments)
- **SDK:** `@insforge/sdk` (client y admin)
- **Styling:** Tailwind CSS + shadcn/ui
- **Package manager:** npm

### Convenciones de código
- TypeScript estricto (`strict: true`), sin `any`
- Imports: `@/` alias para `src/`
- Componentes UI: buscar en `src/components/ui/` antes de crear
- Clases condicionales: `cn()` de `@/lib/utils`
- Colores: **nunca hardcodeados**, usar tokens semánticos de Tailwind
- Logging: `import { logger } from '@/lib/logger'` (nunca `console.log`)

### InsForge patterns
- **Browser/client components:** `createClient()` con `VITE_INSFORGE_ANON_KEY`
- **Server/admin scripts:** `createAdminClient()` con `INSFORGE_API_KEY`
- **RLS policies:** usar `auth.uid()` para usuario actual
- **Migraciones SQL:** aplicar con `insforge db push` o CLI
- **Tipos generados:** `npm run db:generate-types` tras cambios de schema

### Credenciales (referencia, no hardcodear)
- `.env.local`: `VITE_INSFORGE_ANON_KEY`, `INSFORGE_API_KEY`
- `.insforge/project.json`: config CLI

### Comandos útiles
```bash
npm run dev              # Dev server
npm run build            # Build producción
npm run lint             # ESLint
npm run db:push          # Push schema a InsForge
npm run db:generate-types # Generar tipos TS desde BD
npx tsx scripts/create-users.ts  # Crear usuarios test
```

### Usuarios de prueba
Ver `USUARIOS_TEST.md` en la raíz.

### Estructura clave
```
src/
├── components/ui/       # Componentes base (shadcn)
├── lib/
│   ├── insforge.ts      # Cliente InsForge configurado
│   ├── auth.tsx         # Auth context/hooks
│   └── utils.ts         # cn(), stringToColor, etc.
├── routes/
│   ├── public/          # Login, registro
│   └── admin/           # Dashboard, vacantes, talent pool, leads, clientes
scripts/
├── create-users.ts      # Crea 5 usuarios test
└── create-user.ts       # Crea 1 usuario admin
```