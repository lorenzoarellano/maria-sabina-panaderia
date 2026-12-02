# María Sabina Panadería — Architecture Monolith (Episode 1)

Clean modular monolith built with **Pure Astro SSR + TypeScript + PostgreSQL** to manage a real B2B Dark Kitchen bakery:

- **Public B2B landing (`/`):** Zero framework overhead, semantic HTML, ready for `DESIGN.md` (Ep. 2), Core Web Vitals (Ep. 6), and `SEO/AEO/LLMO/GEO` (Ep. 7).
- **Internal operations (`/panel`):** Order capture, daily consolidated baking sheet (`18:00` cutoff), serialized remission notes (`REM-YYYYMMDD-NNN`), and expense/profit metrics.
- **Domain-first modules (`src/modules/`):** Zero dependency on Astro or SQL so core bakery rules run and test in milliseconds.

## Commands

```bash
npm test
```

*(Episode 1 runs deterministic domain tests with zero external installs required via `node --test`. Install Astro dependencies starting in Episode 2/3 with `npm install` and `npm run dev`.)*
