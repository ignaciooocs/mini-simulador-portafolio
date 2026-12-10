# Nombre del proyecto

> Una línea: qué problema resuelve.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui · Supabase · TanStack Query · Zod · Vitest · Playwright

## Funcionalidades
- …

## Cómo correrlo
1. `npm install`
2. Copia `.env.example` a `.env.local` y completa `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` (Supabase → Project Settings → API).
3. Ejecuta los SQL de `supabase/migrations/` en el SQL Editor de tu proyecto Supabase.
4. `npm run dev` → http://localhost:5173

## Scripts
| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run check` | Typecheck + lint + tests + build |
| `npm run test` | Tests unitarios y de componentes (Vitest + Testing Library) |
| `npm run e2e` | Tests end-to-end (Playwright) |

## Arquitectura
```
src/features/<feature>/  schema.ts (Zod) · api.ts (Supabase) · hooks.ts (React Query) · components/
src/pages/               páginas (rutas en src/routes.tsx)
supabase/migrations/     esquema SQL + políticas RLS
```

## Decisiones técnicas
- …

## Pruebas
- …

## Qué mejoraría con más tiempo
- …
