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

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### IG Creators Hub (`artifacts/ig-creators-hub`)
- **Kind**: React + Vite web app (pure frontend, no backend)
- **Preview path**: `/`
- **Port**: 18854
- **Description**: Portuguese-language 8-page Instagram creator guide
- **Pages**: Início (home), Inspiração, Conteúdo, Poupar Tempo, Crescer, Monetizar, Reels, Segurança
- **Design**: Dark theme (`#0A0A0A`), Instagram multi-stop gradient (yellow→orange→pink→magenta→purple), Bebas Neue + Outfit fonts, custom cursor, reveal-on-scroll animations, card hover effects
- **Routing**: `wouter` client-side routing
- **Language system**: Full i18n for 5 languages — pt-PT, pt-BR, es, en, fr (saved in `localStorage`)
  - `src/i18n/translations.ts` — all translations for all pages and all 5 languages
  - `src/contexts/LanguageContext.tsx` — `LanguageProvider` + `useLang()` hook
  - Language picker in header (desktop dropdown + mobile inline switcher)
- **Structure**:
  - `src/index.css` — complete design system (CSS variables, cards, badges, checklist, sections, footer)
  - `src/App.tsx` — router with all 8 routes, wrapped in `<LanguageProvider>`
  - `src/components/Layout.tsx` — sticky header with language picker, ticker, footer, cursor, scroll reveal
  - `src/pages/` — one file per page (Home, Inspiracao, Conteudo, Tempo, Crescer, Monetizar, Reels, Seguranca, Fontes, Links, NotFound)
