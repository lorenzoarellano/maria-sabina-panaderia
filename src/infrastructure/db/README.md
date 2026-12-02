# Database Infrastructure (Episode 3)

PostgreSQL connection pool, versioned SQL migrations (`migrations/`), and repository implementations for:
- `clients` (restaurants & special distributors + negotiated contract prices)
- `products` (savory daily + sweet special lines)
- `orders` + `order_items`
- `remissions` (`REM-YYYYMMDD-NNN`)
- `expenses`

Domain rules in `src/modules/` never import `pg` directly; they receive repository interfaces wired here.
