# AGENTS.md — María Sabina Panadería

This repository is governed by **Organic-Driven Development (ODD)**, **Context Engineering**, and **Harness Engineering**. Read `docs/SPEC.md` (and any active `odd/tasks/*.md` feature logbook) before designing or modifying any module.

## Stack Mandate (Non-Negotiable)

- **Framework:** Pure **Astro SSR** (`output: 'server'`) + **TypeScript**.
- **UI Philosophy:** HTML + CSS driven by tokens (`DESIGN.md` in Episode 2). Zero React, zero Vue, zero client SPA wrappers. Client `<script>` tags are strictly for small progressive enhancements and charts.
- **Database:** **PostgreSQL** with explicit SQL migrations and repository interfaces (implemented in Episode 3).

## Architecture Rules (Screaming / Clean Modular Monolith)

```text
src/
  modules/         # Pure domain logic & types (ZERO Astro, ZERO SQL, ZERO HTTP imports)
    catalog/       # Product lines (daily_savory + sweet_special)
    clients/       # restaurant_b2b vs special_distributor profiles
    orders/        # Pricing strategies & order state machine
    production/    # 18:00 cutoff calculation & consolidated daily baking sheet
    remissions/    # Serialized delivery notes (REM-YYYYMMDD-NNN)
    finances/      # Expense & margin aggregation contracts
  infrastructure/  # PostgreSQL repositories, auth/session cookies, external adapters
  pages/           # Astro SSR views (/, /panel/*) & validated API endpoints (/api/*)
  components/      # Shared UI components bound to design tokens
  middleware.ts    # Server-side guard for /panel/* and private API routes
```

## Security Hard Constraints

1. **Never** trust prices, discounts, totals, or role flags sent from the browser. Recompute totals on the server from catalog + client contract tables.
2. **Never** implement authentication or authorization checks in `localStorage` or client-only JS.
3. **Never** leak secrets or admin credentials into client scripts or Astro `PUBLIC_*` variables.
4. Every state transition (`draft -> confirmed -> baking -> ...`) MUST pass through `src/modules/orders/state.ts`.

## Commands

- Run tests: `npm test`
- Type check (when Astro deps installed): `npm run check`
- Start dev server: `npm run dev`
- Production build: `npm run build`

## Episode Discipline (Controlled Engineering)

- Implement **only** what the current episode spec requires.
- Do not add caches, feature flags, retry frameworks, or speculative abstractions unless requested in `docs/SPEC.md`.
- Every domain rule added in `src/modules/` MUST include deterministic unit tests in `tests/`.
