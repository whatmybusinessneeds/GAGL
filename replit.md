# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `artifacts/cagl-website` (`@workspace/cagl-website`)

React + Vite frontend for CAGL Global Company Limited website. ConocoPhillips-style layout with green branding.

- **Pages**: Home (`/`), About (`/about`), Services (`/what-we-do`), Team (`/team`), Projects (`/projects`), Project Detail (`/projects/:slug`), Newsroom (`/newsroom`), Annual Reports (`/annual-reports`), Investors (`/investors`), Sustainability (`/sustainability`), Careers (`/careers`), Contact (`/contact`), Admin (`/admin`)
- **Design**: Forest green primary (hsl 145, 50%, 28%), Montserrat headings, Inter body
- **Key files**: `src/pages/`, `src/components/layout/`, `public/images/`, `src/lib/api.ts`
- **Team page**: Directors section with clickable profile cards and modal bios (Collins Oguike, Courage Enas)
- **Annual Reports page**: Separate page for financial reports & filings (split from Investors page)
- **Projects**: Database-backed with CRUD via API. Projects listing with category filters that apply to both featured projects and client projects. Detail pages with photo/video gallery + lightbox.
- **Client Projects**: Separate `client_projects` table for client-based project portfolio. Each has client name, title, date, status, category. When an image and description are added (via admin), they display as full cards with "Read More" alongside featured projects. Otherwise they show in grouped lists under "Project Portfolio by Client".
- **Stakeholder Portal** (`/portal/login`, `/portal`): Members-only VIP portal for investors, vendors, and VIP clients. Dark premium design with login/registration. Users register and must be approved by admin before accessing content. Portal dashboard shows content filtered by user role and category, with featured briefings and stats. Content is managed via admin dashboard.
- **Admin Dashboard** (`/admin`): Password-protected (password: `cagl2026`). 9 tabs: Featured Projects, Client Projects, Industry Partners, News & Articles, Portal Content, Portal Users, Job Openings, General Apps, Messages. Manage projects (create/edit/delete), upload images & videos to project galleries via object storage. Portal Content tab manages private content with access level controls. Portal Users tab shows pending/approved users with approve/revoke toggle. Job Openings tab manages hiring with CRUD job postings and per-job application management with status workflow. General Apps tab shows speculative resume submissions from candidates not applying to a specific role. Messages tab shows contact form submissions with status tracking (New/Read/Replied/Archived), detail view, and Reply via Email.
- **Object Storage**: GCS-backed file storage for media uploads. Upload via presigned URLs.
- **API Proxy**: Vite dev server proxies `/api` to API server on port 8080.
- **Hiring System**: Careers page (`/careers`) shows active job postings from DB + a "General Application" section (dark-themed) for speculative resumes. Candidates pick area of interest (Marine & Offshore, Oil & Gas, Pipeline, HSE, etc.), experience level, and upload PDF resume. Both job-specific and general applications stored in separate DB tables with full status tracking.
- **Database**: PostgreSQL with `projects`, `project_media`, `partners`, `articles`, `client_projects`, `portal_users`, `portal_content`, `job_openings`, `job_applications`, `general_applications`, and `contact_messages` tables via Drizzle ORM.
- **Partners Management**: Admin can add/edit/delete "Trusted Industry Leaders" with company name, logo upload, and sort order. Homepage fetches partners from API with fallback to defaults.
- **Articles/News**: Admin can create articles manually or import from URL (scrapes title, summary, image, content). Newsroom page (`/newsroom`) lists all articles. Article detail pages (`/newsroom/:slug`) show full content. Homepage "News & Insights" shows latest 3 articles.

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.
