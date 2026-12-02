# Engram Seed Memories — Episode 1 Recording Reference

Copy these blocks during the episode or save them via `mem_save` so future sessions/episodes remember architectural decisions without re-explaining the project.

---

Decision 1 — Monolith Stack Choice
Title: Use Pure Astro SSR + TypeScript + PostgreSQL for Maria Sabina Panaderia
Type: architecture
Content:
What: Chose single modular monolith using pure Astro SSR (no Vue/React), TypeScript, and PostgreSQL.
Why: Public B2B landing ships 0 KB JS for maximum mobile Lighthouse and SEO/AEO/GEO scores while server endpoints enforce all business and security rules.
Where: astro.config.mjs, AGENTS.md, src/

---

Decision 2 — No Chef Login Portal in Phase 1
Title: Keep order entry internal-only without B2B client login in Phase 1
Type: decision
Content:
What: Excluded restaurant/distributor self-service logins from Phase 1; public web captures leads and owners enter/manage orders in /panel.
Why: Restaurants send orders fast via WhatsApp or call; forcing client logins adds friction without operational gain.
Where: docs/SPEC.md, src/pages/panel/

---

Decision 3 — Combined Order Lines & 18:00 Cutoff
Title: Allow daily savory and sweet lines in same order with 18:00 baking cutoff
Type: pattern
Content:
What: Orders can mix daily_savory and sweet_special items; confirmations after 18:00 shift to next-plus-one baking cycle and block cancellation once baking starts.
Why: Matches real bakery kitchen workflow where restaurants add cinnamon rolls to daily bun orders before dawn baking begins.
Where: src/modules/orders/, src/modules/production/
