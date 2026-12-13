# Implementation Plan

Repository state at start: empty directory. Scaffolded from the official `create-payload-app@3.96.0` *blank* template (Postgres), then extended.

## Versions (pinned, see `pnpm-lock.yaml`)

| Package | Version | Note |
| --- | --- | --- |
| payload + @payloadcms/* | 3.96.0 | latest stable at start |
| next | 16.4.6 | version pinned by the Payload 3.96 template (peer range `>=16.4.5 <17`) |
| react / react-dom | 19.2.9 | matches template |
| tailwindcss | 4.3.5 | CSS-first config in `src/app/(frontend)/globals.css` |
| radix-ui | 1.8.4 | primitives behind the shadcn/ui-style components in `src/components/ui` |
| zod / react-hook-form | 4.6.7 / 7.93.0 | shared schemas in `src/lib/validation` |
| @react-pdf/renderer | 4.9.2 | quotation PDFs |
| vitest / playwright | 4.0.18 / 1.63.0 | |

**Node:** Payload 3.96 declares `node ^22.23.5 || ^24.22.3 || >=26.13.1`. Use the version in `.nvmrc`.

## Assumptions

1. `[COMPANY_NAME]` and all contact data come from the `SiteSettings`/`ContactSettings` globals; seeds use clearly marked placeholders.
2. No free-quotation, warranty, certification, experience or dealership claims are rendered unless an admin enables/enters them.
3. Payment: bank transfer + COD are available out of the box; PayHere requires merchant credentials and a publicly reachable `notify_url`.
4. Tax is disabled by default (configurable basis points), because VAT registration status is a business decision.
5. Demo content is flagged `isDemo: true` and shown with a "Demonstration content" badge in the frontend until replaced.

## Phases

| Phase | Scope | Exit criteria |
| --- | --- | --- |
| 1 Foundation | Payload + Postgres, roles/access, all collections & globals, env validation, design tokens, migrations, seed | `pnpm typecheck`, `pnpm lint`, unit tests, `payload migrate` succeed |
| 2 Public website | Layout, header/mega menu, footer, homepage blocks, services, projects, blog, about/contact, page builder, SEO | Pages render from CMS data; sitemap & JSON-LD valid |
| 3 Catalogue | Products/variants, category pages, filters (URL state), PDP, search, calculators | Filters/search work against DB; calculator unit tests |
| 4 Lead generation | Quote wizard, site inspection booking, subcontracting, contractor & trade applications, quotation builder, PDFs | Submissions persisted + emailed; PDF downloads access-controlled |
| 5 E-commerce | Cart, checkout, delivery/pickup, inventory reservations, orders, payments, customer portal | Transactional checkout test; webhook idempotency test |
| 6 Operations | Admin dashboard metrics, contracts, assignments, notifications, CSV export | Dashboard reads real data only |
| 7 Production | Security, a11y, perf, responsive, SEO verification, deployment docs, CI | Playwright suite at 6 viewports; Lighthouse report |

Progress is tracked in `TASKS.md`.
