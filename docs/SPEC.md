# María Sabina Panadería — Functional & Technical Specification

> Fictional B2B artisan bakery & Dark Kitchen case study (Durango) used as the real-world backbone for the software architecture series.

## 1. Business Reality (Why This System Exists)

María Sabina Panadería operates as a B2B Dark Kitchen supplying daily artisan bread to local restaurants (burger brioche, baguettes, ciabatta) alongside sweet baked goods (cinnamon rolls, seasonal pastries) for both recurring restaurants and independent distributors on special dates.

**Current operational pain points:**
1. Orders arrive scattered across WhatsApp messages and phone calls with no standard format.
2. Production totals are calculated manually every night to decide how much dough and batch volume to bake at 4:00 AM.
3. Last-minute cancellations occur after raw ingredients were purchased or ovens are already running.
4. No serialized delivery/remission receipts (`Notas de Remisión`) or payment tracking exist.
5. No structured expense vs. revenue tracking exists to produce real profit charts for decision making.

## 2. Pragmatic Scope (Zero Over-Engineering)

- **Public B2B Website (0 KB JS by default):** Presents the bakery, product catalog (daily savory + sweet/special lines), wholesale FAQ, and quote/order request form that sends leads cleanly into internal triage or WhatsApp.
- **Private Internal Backoffice (`/panel/*`):** Used exclusively by the two bakery operators (owners/kitchen).
- **Explicitly out of scope in Phase 1:** Chef/restaurant self-service login portals. Restaurants already prefer sending quick requests; forcing B2B chefs to remember passwords hurts adoption instead of helping operations.

## 3. Domain Rules

### 3.1 Product Lines (Combinable in One Order)
- `daily_savory`: brioche buns, baguettes, ciabatta, dinner rolls.
- `sweet_special`: cinnamon rolls (`roles de canela`), seasonal holiday trays.
- A single restaurant order MAY combine `daily_savory` and `sweet_special` items for the same delivery date.

### 3.2 Client Profiles & Pricing Strategy (`Strategy Pattern`)
- `restaurant_b2b`: negotiated contract pricing per SKU, flexible item quantities, credit/delivery remission tracking.
- `special_distributor`: minimum batch quantity per sweet SKU (e.g. trays of 12 rolls), scheduled target dates, deposit requirement.

### 3.3 Daily Baking Cutoff Rule (`18:00` local time)
- Orders confirmed **at or before 18:00** enter the **next day's** dawn baking sheet (`targetBakeDate`).
- Orders confirmed **after 18:00** shift automatically to the **following baking cycle (+2 days from order evening)** unless explicitly marked as an emergency override by an owner.

### 3.4 Order Lifecycle (`State Machine`)
Valid forward states:
`draft` -> `confirmed` -> `baking` -> `in_route` -> `delivered` (and `cancelled` ONLY allowed from `draft` or `confirmed`).
- Once an order enters `baking`, cancellation is blocked (`409 Conflict` / domain error) because dough and oven capacity are already committed.

### 3.5 Remission Notes (`Notas de Remisión`)
- Serialized format: `REM-YYYYMMDD-NNN` (e.g. `REM-20261202-001`).
- Payment status: `pending` | `partial` | `paid`.

### 3.6 Expenses & Decision Metrics (`Gastos y Finanzas`)
- Expense categories: `ingredients`, `gas_energy`, `packaging`, `delivery`, `labor`, `other`.
- Net margin & SKU breakdown computed on the server from real persisted orders and expenses.

## 4. Non-Functional Requirements (2027+ Production Standard)

1. **Architecture:** Single modular monolith (**Pure Astro SSR + TypeScript + PostgreSQL**). No React, Vue, or duplicated frontend/backend repos.
2. **Security:** All pricing lookups, cutoff calculations, role checks, and `/panel/*` guards execute strictly on the server. Zero API keys or pricing truth in client JS or `localStorage`.
3. **Design System:** Public site and panel follow a single `DESIGN.md` contract (tokens, semantic HTML, intentional motion only).
4. **Performance:** Target `95-100` mobile Lighthouse score (`LCP < 1.8s`, `CLS < 0.05`, minimal client JS).
5. **Discoverability (`SEO + AEO + LLMO + GEO`):** Semantic HTML headings, clean metadata, `JSON-LD` (`Bakery` / `LocalBusiness` / `FAQPage`), clear local Durango B2B entity structure, and server/client conversion event tracking.
