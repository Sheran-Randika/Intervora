# Tasks

Status of the build against `IMPLEMENTATION_PLAN.md`. ✅ done and verified ·
🟡 done, needs verification with real credentials/content · ⬜ open.

## Verification (last run: 2026-12-12)

| Check | Command | Result |
| --- | --- | --- |
| Typecheck | `pnpm typecheck` | ✅ 0 errors |
| Lint | `pnpm lint` | ✅ 0 errors (10 warnings: `any` in two Payload hook signatures, React Hook Form `watch()` compiler notices) |
| Unit tests | `pnpm test:unit` | ✅ 51 passed (money, calculators, commerce totals, security helpers) |
| Integration tests (Postgres) | `pnpm test:int` | ✅ 16 passed (RBAC/escalation, private docs, 12-way concurrent stock race, checkout rollback, order isolation, PayHere signature/amount/replay) |
| Production build | `pnpm build` | ✅ |
| E2E (6 viewports: 360, 390, 768, 1024, 1440, 1920) | `pnpm test:e2e` | ✅ 189 passed, 3 skipped by design (keyboard skip-link test on touch viewports). Includes axe WCAG 2.2 A/AA serious/critical checks, overflow checks and a full guest bank-transfer checkout |
| Migrations | `pnpm migrate` | ✅ applied to an empty database |
| Seed | `pnpm seed` | ✅ |

## Phase 1 — Foundation
- ✅ Payload 3 in Next 16 App Router, PostgreSQL adapter, migrations (`push: false`)
- ✅ 39 collections, 12 globals, roles and field-level access control
- ✅ Env validation (`src/lib/env.ts`), `.env.example`
- ✅ Design tokens and UI primitives
- ✅ Demo seed (flagged `isDemo`, generated placeholder images, no fake testimonials/stats; admin only from env)

## Phase 2 — Public website
- ✅ Header with mega menu, mobile sheet, search dialog (Ctrl K), footer, cookie consent (opt-in analytics)
- ✅ CMS homepage and page builder (hero, trust attributes, solution tiles, product grid, projects, before/after, testimonials, FAQ, statistics, CTA, process, contact form, calculator, brand logos, related articles, rich text)
- ✅ Services, projects (lightbox gallery, before/after), blog/guides, inspiration, contact
- ✅ SEO: metadata, canonical, sitemap, robots (noindex outside production), JSON-LD (Organization, LocalBusiness, Product/Offer without ratings, Service, Article, BreadcrumbList), redirects
- ✅ Draft preview for staff
- 🟡 Legal pages seeded as **templates** — need business/legal review

## Phase 3 — Catalogue
- ✅ Hierarchical categories, product listing with URL-state filters, sort, pagination
- ✅ Product page: gallery + zoom, variants, MOQ, availability, add to cart/quotation, enquiries, WhatsApp, documents, related items
- ✅ Product comparison (up to 4)
- ✅ Postgres trigram search (typo-tolerant)
- ✅ Calculators: ceiling panels, 2×2 grid (600 mm metric vs 2 ft imperial), wall panels with openings, glass partition estimator

## Phase 4 — Lead generation
- ✅ Six-step quote wizard with uploads, site inspection booking, contact/product enquiries
- ✅ Contractor applications, subcontracting/tenders, trade account applications
- ✅ Quotation builder workflow (send, revise → new immutable version, convert to order), PDF download (access-controlled), customer accept/revise/reject
- ✅ Contracts, project assignments

## Phase 5 — E-commerce
- ✅ Guest and customer carts (hashed guest token, merge on login)
- ✅ Checkout: delivery zones by district, store pickup, bank transfer, COD rules, pay at pickup, PayHere hosted checkout
- ✅ Server-side pricing, trade pricing, discounts with atomic usage limits, tax from settings
- ✅ Transactional orders, immutable line snapshots, stock reservations, expiry release via cron
- ✅ Order confirmation and tracking via HMAC-signed links; reference alone never grants access
- ✅ Customer portal: orders, quotations, inspections, saved products, addresses, profile, trade status
- 🟡 PayHere verified with signed test notifications only — run a sandbox payment end-to-end with real merchant credentials before going live

## Phase 6 — Operations
- ✅ Admin dashboard with live metrics (no sample data), date ranges
- ✅ CSV export for staff
- ✅ Email notifications (customer + staff) with retry queue
- 🟡 Email delivery tested with the console adapter only — configure Resend or SMTP and send a test

## Phase 7 — Production
- ✅ Security headers (CSP frame-ancestors/form-action, nosniff, referrer, permissions, HSTS in production)
- ✅ Rate limits, honeypots, optional Turnstile, account lockout
- ✅ Health endpoint `/api/health`, cron endpoint `/api/cron/maintenance`
- ✅ GitHub Actions CI (lint, typecheck, unit, integration, migrate + seed, build, Playwright)
- 🟡 Dockerfile / docker-compose (Postgres + app) — written but **not built here** (Docker not installed on the build machine)
- 🟡 S3/R2 storage configured but not exercised against a real bucket
- ⬜ Lighthouse report on the deployed site (performance/SEO budgets)
- ⬜ Manual accessibility pass with a screen reader (NVDA/VoiceOver); automated axe checks pass
- ⬜ Sinhala and Tamil content — locales are configured; translations to be supplied

## Before launch (business)
- ⬜ Company name is set to **Intervora**; add the logo and replace the dummy contact details, address and demo bank account in **Settings**
- ⬜ Replace all demo content (filter by **Demo** in the admin) and placeholder images with your own photography
- ⬜ Legal review of privacy, terms, delivery and refund pages
- ⬜ Create the first super admin (`/admin` on an empty database, or `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD` once, then remove the password)
- ⬜ Set `CRON_SECRET` and schedule `/api/cron/maintenance` every 10–15 minutes
