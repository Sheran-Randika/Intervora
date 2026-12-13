# Database Schema

PostgreSQL, managed by `@payloadcms/db-postgres` (Drizzle). The schema is generated
from the Payload collection/global configs in `src/collections` and `src/globals`
and applied **only through migrations** (`src/migrations`); `push` is disabled
outside development.

```bash
pnpm payload migrate:create <name>   # after changing a collection/global
pnpm migrate                         # apply pending migrations
```

## Conventions

| Concern | Rule |
| --- | --- |
| Money | Integer **minor units** (cents of LKR) in `*_minor` columns. Never floats. `formatLKR()` renders them. |
| Measures | Lengths in millimetres; fractional quantities (m², ft²) stored as milli-units (`*_milli`). |
| Basis points | Percentages (tax, discounts, trade pricing) are integer bps (`800` = 8 %). |
| Time | `timestamptz`, stored UTC, displayed in `Asia/Colombo`. |
| IDs | Serial integer primary keys. Public references (`ORD-YYMMDD-XXXXXX`, `QTE-…`, `INQ-…`) are random, unique and never sufficient on their own to read a record. |
| Localisation | Localised fields live in `<table>_locales` (`_parent_id`, `_locale`); `en` is default, `si`/`ta` prepared. |
| Drafts | Versioned collections have `_<table>_v` version tables and a `_status` column. |
| Arrays/blocks | Payload child tables `<table>_<field>` ordered by `_order`, linked by `_parent_id`. |
| Relationships | `<table>_rels` join tables for hasMany / polymorphic relations. |
| Demo data | `is_demo boolean` on seeded content (and `is_placeholder` on generated media). |

## Collections

### Identity & access

| Collection | Purpose | Notes |
| --- | --- | --- |
| `users` | Staff and contractors (admin panel). | `roles[]` (super-admin, admin, sales-manager, inventory-manager, content-manager, project-manager, installer/contractor …). Only admins can assign roles (field-level access). Lockout after failed logins. |
| `customers` | Storefront accounts. | Separate auth collection; email verification; roles limited to `customer`/`trade-customer`, set only by staff. Saved addresses (≤ 10), saved products. |
| `trade-accounts` | Trade/contractor credit & pricing applications. | `customer` unique; `status` (pending → approved/rejected/suspended) writable by staff only; links a `pricing-tier`. |
| `audit-logs` | Append-only record of sensitive staff actions. | Not editable via API. |
| `rate-limits` | Sliding-window counters for forms/auth. | `key` unique; pruned by cron. |

### Catalogue

| Collection | Purpose | Notes |
| --- | --- | --- |
| `categories` | Hierarchical categories (`parent` self-relation, cycle-checked). | `kind`: products/services/both; mega-menu flag. |
| `brands`, `tags` | Facets. | |
| `products` | Sellable or quotable items. | `sku` unique. `selling_mode` (retail, request-price, bulk-quote, custom-measurement), `pricing_unit`, `sale_unit`, `price_minor`, `trade_prices[]`, dimensions, coverage, calculator kind, delivery restriction. `stock_quantity` / `reserved_quantity` are **read-only** in the API and changed only by inventory SQL. CHECK `products_stock_nonneg`, `products_reserved_nonneg`. Versions + drafts. |
| `product-variants` | Size/colour/finish/length options. | `sku` unique; own price override and stock; CHECK `variants_stock_nonneg`, `variants_reserved_nonneg`. |
| `pricing-tiers` | Trade pricing tiers. | `default_discount_bps`, per-category overrides. |

### Commerce

| Collection | Purpose | Notes |
| --- | --- | --- |
| `carts` | One per customer (`customer` unique) or per guest (`guest_token_hash` unique — SHA-256 of the httpOnly cookie token; the raw token is never stored). | Lines hold product/variant/quantity only — **prices are always recomputed server-side**. |
| `discounts` | Codes. | `code` unique; `usage_limit` enforced by an atomic conditional `UPDATE … WHERE usage_count < usage_limit`. |
| `delivery-zones` | District → fee, free-delivery threshold, COD eligibility/limit. | |
| `orders` | Order header. | `reference` unique (`ORD-YYMMDD-XXXXXX`). Three independent statuses: `status` (order lifecycle), `payment_status`, `fulfilment_status`. Totals snapshot (`subtotal_minor`, `discount_minor`, `delivery_minor`, `tax_minor`, `total_minor`), contact & address snapshots, `payment_method`, `staff_notes` (never shown to customers). Customers read only their own orders; guests via HMAC-signed links. |
| `order-items` | Immutable line snapshots. | Title, SKU, unit, unit price, quantity, line total copied at purchase time; not editable after creation. |
| `payments` | Payment attempts/notifications. | Unique index `(provider, provider_reference)` makes gateway notifications idempotent. Stores status, amount, currency and a redacted payload; **no card data or secrets**. |
| `inventory-movements` | Stock ledger (received, sold, adjusted, returned, released). | Append-only; every stock change has a movement. |
| `inventory-reservations` | Stock held for an order. | `status` (active → committed/released), `expires_at` (online payment only). Expired reservations are released by `/api/cron/maintenance`; release is idempotent. |

### Leads, quotations & projects

| Collection | Purpose | Notes |
| --- | --- | --- |
| `inquiries` | Contact / product / installation enquiries. | `reference` unique; status workflow; honeypot + rate limit. |
| `quote-requests` | Six-step wizard submissions. | Measurements, project details, uploaded plans (→ `private-documents`). |
| `site-inspections` | Inspection bookings. | Preferred dates (Asia/Colombo), location group, status. |
| `quotations` | Staff-built quotations. | Line items, totals in minor units, validity, status (draft → sent → accepted / revision-requested / rejected / expired / converted). Locked once sent (edits create a new version). `customer_responses[]`. |
| `quotation-versions` | Immutable snapshots of each sent quotation (PDF source). | |
| `contracts` | Signed scopes of work. | Status, value, documents (private). |
| `subcontract-opportunities` | Tenders/subcontracting requests from contractors. | |
| `contractor-applications`, `contractors` | Installer onboarding and approved contractor profiles. | Applicants cannot set their own approval status; documents private. |
| `project-assignments` | Contractor ↔ project/inspection assignments. | Contractors see only their own assignments. |
| `notifications` | Outbound email queue/log. | Retries with back-off via cron; bodies never include passwords or secrets. |

### Content

| Collection | Purpose |
| --- | --- |
| `pages` | Page-builder pages (`layout` blocks), drafts + live preview, SEO fields. |
| `services`, `projects`, `project-categories`, `posts` | Marketing content; drafts, SEO, related products/services. |
| `faqs`, `testimonials` | Testimonials require explicit publication consent; none are seeded. |
| `media` | Public images/video/PDF (S3/R2 in production). Image sizes `thumbnail`, `card`, `tablet`, `desktop`, `og` in WebP. URLs are returned root-relative. |
| `private-documents` | Plans, IDs, certificates, contracts. Read restricted to authorised staff and the owning customer; always proxied through Payload (never public bucket URLs). |
| `search` | Search plugin index (`search_locales.title` + `keywords`), GIN **trigram** indexes for typo-tolerant search (`pg_trgm`). |
| `redirects` | Redirects plugin; served to the edge proxy via `/next/redirects`. |

## Globals

`site-settings`, `header`, `footer`, `homepage`, `contact-settings`, `social-links`,
`theme-settings`, `seo-settings`, `business-settings` (tax, quotation terms),
`payment-settings` (method toggles, bank accounts — **no gateway secrets**; those are env vars),
`delivery-settings`, `notification-settings`.

## Integrity rules enforced in the database

- Unique: product/variant SKU, order/lead references, discount codes, customer cart, guest cart token hash, `(provider, provider_reference)` on payments, rate-limit keys.
- CHECK: stock and reserved quantities ≥ 0 (products and variants) — a concurrent oversell fails inside the checkout transaction and is rolled back.
- Checkout runs in a single transaction: order, items, reservations, movements, discount usage and cart clearing commit or roll back together.

## Data retention (recommended defaults)

| Data | Retention |
| --- | --- |
| Orders, order items, payments, invoices | 7 years (tax/accounting) |
| Quotations & contracts | 7 years |
| Leads not converted | 24 months, then anonymise |
| Contractor application documents (rejected) | 12 months |
| Rate-limit rows | 24 hours (cron) |
| Notification logs | 12 months |
| Guest carts | 60 days (cookie lifetime) |

Confirm against the business's legal advice and update the privacy policy page accordingly.
