# Portfolio — Danillo Boing

Single-page portfolio (Vite + React + TypeScript + Tailwind). Visual system inspired by ClickHouse — see `DESIGN.md`.

## Scripts

- `npm run dev` — Vite dev server.
- `npm run build` — Production build to `dist/`.
- `npm run preview` — Preview the production build.
- `npm test` — Run Vitest once.
- `npm run test:watch` — Watch mode.
- `npm run typecheck` — TypeScript noEmit check.
- `npm run lint` — ESLint.
- `npm run format` — Prettier write.

## Structure

- Co-located by domain: each component lives in its own folder with a sibling `<Name>.types.ts`.
- i18n via custom React Context (`src/i18n/`).
- Static data modules under `src/data/{experience,projects,skills}`.

## Deploy

Pointed at Vercel. Build command `npm run build`, output `dist/`. The `vercel.json` rewrites unknown paths to `/` so the SPA works without a router.

## Spec & plan

See `docs/superpowers/specs/` and `docs/superpowers/plans/`.
