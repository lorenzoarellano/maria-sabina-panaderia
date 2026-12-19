# María Sabina Panadería — Master Functional & Technical Specification

> Master pre-implementation Engineering Design Doc for **María Sabina Panadería**, a B2B artisan Dark Bakery in Durango, México.

| Attribute | Decision |
| --- | --- |
| **Business** | María Sabina Panadería — B2B Artisan Dark Bakery (`Durango, México`) |
| **Status** | Master Specification (Phase 1 — Pre-Implementation Contract) |
| **Architecture** | Single modular monolith — Pure Astro SSR (`output: 'server'`) + Strict TypeScript + PostgreSQL (zero React/Vue) |
| **Operators** | `2` internal bakery operators (owners/kitchen) |
| **Scale Target** | `15–80` orders/day (`10x` headroom to `~800` orders/day) |
| **Monthly Cost Ceiling** | `< $20 USD/month` (hosting + PostgreSQL + automated backups) |

**TL;DR:** This specification separates Phase 1 into two deliverables served from a single **Astro SSR + Strict TypeScript + PostgreSQL** modular monolith: (1) a **`0 KB JS` public B2B website** designed first for local Durango SEO/AEO/GEO authority and direct WhatsApp Business lead capture, and (2) a **private internal operations panel** (`panel.mariasabinapanaderia.com` / `/panel/*`) that replaces WhatsApp chaos with an `18:00` production cutoff, an audited order state machine, serialized `REM-YYYYMMDD-NNN` remissions, and weekly net margin tracking.

---

## 1. Context & Operational Pain Points

María Sabina Panadería operates as a B2B Dark Bakery in **Durango, México**, supplying daily artisan bread to local restaurants (`daily_savory`: brioche buns, baguettes, ciabatta, dinner rolls) alongside sweet baked goods (`sweet_special`: `roles de canela`, seasonal holiday trays) for recurring restaurants and independent distributors.

| # | Current Operational Pain Point | Operational Impact |
| --- | --- | --- |
| 1 | **Scattered order intake** | Orders arrive unstructured across WhatsApp messages and phone calls. |
| 2 | **Manual 4:00 AM dough math** | Operators manually sum batch quantities every dawn, causing dough errors and wasted ingredients. |
| 3 | **Late cancellations with ovens running** | Clients cancel after raw materials are purchased or ovens are already hot, creating unrecovered losses. |
| 4 | **No serialized delivery receipts** | Deliveries lack sequential `Notas de Remisión` and explicit partial/pending payment tracking. |
| 5 | **No real weekly margin visibility** | Revenue and categorized expenses are never reconciled into an accurate weekly net profit view. |

---

## 2. Measurable Goals (30–60 Days) & Explicit Non-Goals

### 2.1 Measurable Goals (30–60 Days Post-Launch)

| Domain | Goal | Success Metric |
| --- | --- | --- |
| **Public Website** | Fast local discoverability & zero-friction B2B lead capture | Mobile Lighthouse score **`95–100`** (`LCP < 1.8s`, `CLS < 0.05`) and direct click-to-WhatsApp Business conversion with `0` HTML `<form>` spam exposure. |
| **Dawn Production** | Eliminate manual `04:00 AM` math errors | **`0`** manual dough consolidation errors; **`100%`** of daily baking sheets generated from confirmed orders prior to the `18:00` cutoff. |
| **Delivery Traceability** | Eliminate unlogged deliveries & payment ambiguity | **`100%`** of deliveries backed by a serialized `REM-YYYYMMDD-NNN` remission note with explicit payment status (`pending \| partial \| paid`). |
| **Financial Visibility** | Real weekly net margin control | Operators inspect weekly net margin (persisted revenue minus categorized expenses) directly in `/panel` without spreadsheet reconciliation. |

### 2.2 Explicit Non-Goals (Out of Scope for Phase 1)

| Excluded Item | Rationale |
| --- | --- |
| **Restaurant / distributor login portals** | Chefs keep ordering in 30 seconds via WhatsApp or phone; client portals add friction without operational gain. |
| **Online shopping cart or web checkout** | Orders are logged and validated internally by the 2 bakery operators after B2B confirmation. |
| **Classic HTML `<form>` contact forms** | Avoids spam bots and CAPTCHA friction; all public inquiries route directly to WhatsApp Business. |
| **Public pricing on the landing page** | B2B unit prices vary per negotiated restaurant contract (`restaurant_b2b`) and are never exposed publicly. |
| **Online payment gateways** | No Stripe, Mercado Pago, or card checkout in Phase 1; B2B deliveries settle via remission tracking. |
| **Automated SAT / CFDI tax stamping** | Fiscal invoicing remains outside Phase 1 scope to keep operations lean. |
| **Microservices, Redis, or Kubernetes** | Overengineering for 15–80 orders/day; violates the `< $20 USD/month` ceiling and single-monolith mandate. |

---

## 3. Phased Delivery Scope

### Deliverable 1 — Public B2B Website (`/` — `0 KB JS`, Designed First)

Designed and built **first** under unified `DESIGN.md` tokens using pure semantic HTML and CSS (`0 KB` client-side JS by default):

- **Historical editorial brand narrative:** Authentic storytelling positioning María Sabina Panadería as a reliable artisan B2B Dark Bakery in Durango, grounded in the cultural and historical reference documented in [Section 7](#7-cultural--historical-brand-knowledge-editorial-reference).
- **Curated product catalog (no prices, no cart):** Presents combinable product lines (`daily_savory` and `sweet_special`) with wholesale specifications and a B2B FAQ.
- **Local SEO / AEO / GEO positioning in Durango:** Semantic heading hierarchy, clean metadata, `JSON-LD` (`Bakery`, `LocalBusiness`, `FAQPage`), and clear Durango B2B entity structure for search engines and AI answer engines.
- **Direct WhatsApp Business CTA:** Pre-filled WhatsApp Business contact buttons (`wa.me` / deep links) with zero `<form>` endpoints.

### Deliverable 2 — Private Internal Operations Panel (`panel.mariasabinapanaderia.com` / `/panel/*`)

Served from the same modular monolith exclusively for the **`2` internal operators**, guarded server-side by `src/middleware.ts` (`ms_session` HttpOnly cookie):

- **Order capture & server pricing (`src/modules/orders/pricing.ts`, `src/modules/clients/types.ts`, `src/modules/catalog/types.ts`):**
  - Operators log WhatsApp/phone orders that may combine `daily_savory` and `sweet_special` items in a single order (`hasMixedLines`).
  - `Strategy Pattern` per `ClientKind`: `restaurant_b2b` uses negotiated per-SKU `contractPricesCents` (falling back to `baseUnitPriceCents`); `special_distributor` enforces `minBatchUnits` minimums and exact multiples.
- **Daily `18:00` cutoff & consolidated baking sheet (`src/modules/production/baking-sheet.ts`):**
  - Orders confirmed **at or before `18:00`** local kitchen time enter the **next day's** `04:00 AM` baking sheet (`targetBakeDate`, `+1` day).
  - Orders confirmed **after `18:00`** shift automatically to the **following baking cycle** (`+2` days) unless an owner sets an explicit, audited `emergencyOverride`.
- **Order lifecycle state machine (`src/modules/orders/state.ts`):**
  - Valid forward flow: `draft` -> `confirmed` -> `baking` -> `in_route` -> `delivered`.
  - `cancelled` is permitted **only** from `draft` or `confirmed`.
  - Any attempt to cancel an order in `baking` (or later) is strictly rejected (`409 Conflict`).
- **Serialized remission notes (`src/modules/remissions/types.ts`):**
  - Format: `REM-YYYYMMDD-NNN` (e.g., `REM-20261202-001`).
  - Tracks `totalCents`, `paidCents`, and `paymentStatus` (`pending` | `partial` | `paid`).
- **Expenses & weekly net margin (`src/modules/finances/types.ts`):**
  - Categorized expenses: `ingredients`, `gas_energy`, `packaging`, `delivery`, `labor`, `other`.
  - Server-computed weekly net margin (`grossRevenueCents - totalExpensesCents`) and SKU breakdown from persisted records.

---

## 4. Edge Cases & Failure Modes (Unhappy Paths)

| Scenario / Unhappy Path | Trigger | Required System Behavior |
| --- | --- | --- |
| **Late cancellation with ovens running** | Client or operator tries to cancel an order already in `baking`, `in_route`, or `delivered`. | `transitionOrderStatus` rejects the transition; API returns **`409 Conflict`**. Committed dough batches cannot be silently deleted. |
| **Urgent VIP order after `18:00` cutoff** | Order is confirmed at or after `18:00` local kitchen time. | Automatically assigned to `+2` days `targetBakeDate`; only an explicit, audited owner `emergencyOverride` can include it in the next morning's bake. |
| **Partial delivery payment** | Client pays only part of the remission total on delivery. | Remission records exact `paidCents` and `paymentStatus = 'partial'` with remaining balance due (never binary paid/unpaid). |
| **4:00 AM kitchen internet outage** | Kitchen loses connectivity before or during dawn baking. | Because the cutoff closes at `18:00`, the consolidated baking sheet is generated and exported as a printable/offline PDF view the evening before so dawn baking runs offline. |
| **Client-side price or role tampering** | Manipulated HTTP payload submits forged unit prices, totals, or role flags. | Server ignores all client-supplied financial/role fields and recomputes totals strictly from catalog + client contract tables (`priceOrder`). |
| **Invalid distributor batch size** | `special_distributor` order requests fewer than `minBatchUnits` or a non-multiple quantity. | Domain pricing strategy rejects the order with an explicit validation error before persistence. |

---

## 5. Non-Functional Requirements (Scale, Security, Backups & Cost)

| Pillar | Requirement |
| --- | --- |
| **Scale & Headroom** | Designed for **`15–80` orders/day** (`2` operators) with clean **`10x` growth headroom** (`~800` orders/day) on a single **Astro SSR + Strict TypeScript + PostgreSQL** modular monolith. |
| **Server-Side Security** | 100% of pricing lookups, cutoff calculations, role checks, and `/panel/*` (`panel.mariasabinapanaderia.com`) guards execute strictly on the server (`src/middleware.ts`). Zero secrets, contract prices, or auth logic in `localStorage`, client scripts, or `PUBLIC_*` vars. |
| **Automated Backups** | Daily automated PostgreSQL snapshots (`7–30` day retention) protecting order, remission, and weekly margin history. |
| **Cost Ceiling** | Total production infrastructure (Astro Node SSR hosting + PostgreSQL + automated daily backups) kept strictly **under `$20 USD/month`**. |
| **Design & Performance** | Single `DESIGN.md` token system shared across `/` and `/panel/*`; public site maintains `0 KB JS` default (`95–100` mobile Lighthouse, `LCP < 1.8s`, `CLS < 0.05`). |

---

## 6. Architecture Mapping & Pre-Implementation Checklist

| Spec Capability | Authoritative Module / Boundary |
| --- | --- |
| Product lines (`daily_savory`, `sweet_special`) | [`src/modules/catalog/types.ts`](../src/modules/catalog/types.ts) |
| Client profiles (`restaurant_b2b`, `special_distributor`) | [`src/modules/clients/types.ts`](../src/modules/clients/types.ts) |
| Server-side pricing strategy (`priceOrder`) | [`src/modules/orders/pricing.ts`](../src/modules/orders/pricing.ts) |
| Order lifecycle guard (`transitionOrderStatus`) | [`src/modules/orders/state.ts`](../src/modules/orders/state.ts) |
| `18:00` cutoff & baking sheet (`resolveTargetBakeDate`, `buildDailyBakingSheet`) | [`src/modules/production/baking-sheet.ts`](../src/modules/production/baking-sheet.ts) |
| Remission folio & payment state (`REM-YYYYMMDD-NNN`) | [`src/modules/remissions/types.ts`](../src/modules/remissions/types.ts) |
| Expense categories & weekly profit summary | [`src/modules/finances/types.ts`](../src/modules/finances/types.ts) |
| Server-side perimeter guard (`/panel/*`) | [`src/middleware.ts`](../src/middleware.ts) |

### Verification Checklist (Before Feature Code)

- [ ] Public landing `/` designs first with `0 KB JS`, Durango SEO/AEO/GEO metadata, and direct WhatsApp Business CTAs (no `<form>`, no prices, no cart).
- [ ] Domain logic in `src/modules/` maintains zero imports from Astro, SQL, or HTTP layers.
- [ ] Every domain rule in `src/modules/` has deterministic unit coverage passing under `npm test`.
- [ ] Every `/panel/*` route and mutation endpoint passes through `src/middleware.ts` server-side auth and server-side pricing recomputation.

---

## 7. Cultural & Historical Brand Knowledge (Editorial Reference)

Authoritative cultural and historical background for **María Sabina** in Huautla de Jiménez (Sierra Mazateca, Oaxaca), anchoring Deliverable 1's editorial narrative and brand atmosphere (see full visual guidelines in [`IDENTIDAD-VISUAL.md`](./IDENTIDAD-VISUAL.md)).

### Rituals & Altar («veladas»)

- **Sacred mushrooms («niños santos»):** Traditional psilocybin species (*pajarito*, *San Isidro*, *derrumbe*, and *San Pedro*) at the center of nocturnal healing ceremonies.
- **Medicinal & entheogenic plants:** *Hoja de la pastora* (*Salvia divinorum*), morning glory seeds (*manto de cielo* / *ololiuqui*), and *flor de la virgen*.
- **Copal & incense:** Aromatic resin burned to cleanse the ceremonial space and purify the mushrooms prior to ingestion.
- **Religious imagery & candles:** Domestic altar uniting indigenous Mazatec worldview with Catholic prints and figures (saints and virgins), accompanied by lit vigil candles (*veladoras*).
- **Cacao & tobacco:** Traditional Sierra Mazateca medicinal and offering elements used during trance and spiritual cleansing.

### Daily & Natural Environment

- **Sierra Mazateca landscape:** Mountains, mountain mist, wild vegetation, coffee groves (*cafetales*), and cacao trees.
- **Traditional attire:** Hand-embroidered Mazatec *huipiles*.

> **Editorial guardrail:** Use this knowledge solely to inform respectful historical storytelling, sensory brand warmth (coffee, cacao, mist, herbal botanicals), and authentic craft positioning — never literal psychedelic clichés.
