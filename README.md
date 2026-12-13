# Intervora — Interior Solutions Platform

Website, catalogue, online store, quotation and project-operations platform for an
interior decoration, material supply and installation company in Sri Lanka.

**Stack:** Next.js 16 (App Router, React Server Components) · Payload CMS 3 (runs inside
Next) · PostgreSQL · TypeScript (strict) · Tailwind CSS 4 · Radix UI · React Hook Form + Zod ·
Vitest · Playwright · pnpm.

| Doc | Contents |
| --- | --- |
| [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) | Versions, assumptions, phases |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Layers, auth, access control, commerce/payment/inventory ADRs, security |
| [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) | Collections, globals, conventions, integrity rules, retention |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Tokens, typography, components, accessibility |
| [TASKS.md](TASKS.md) | Status, verification results, launch checklist |

Everything the business edits — company name, logo, contact details, navigation,
homepage, products, prices, delivery zones, payment options, legal pages — lives in the
admin panel at **`/admin`**. `[COMPANY_NAME]` is a placeholder until set in
**Settings → Site settings**.

---

## 1. Local setup

Requirements: **Node 22.23+** (see `.nvmrc`), **pnpm 12** (`corepack enable`), **PostgreSQL 15+**
(local install or `docker compose up -d db`).

```bash
pnpm install
cp .env.example .env          # then edit: DATABASE_URL, PAYLOAD_SECRET (openssl rand -hex 32)
createdb intervora            # or use the docker compose db service
pnpm migrate                  # create the schema
pnpm seed                     # optional demo content (see below)
pnpm dev                      # http://localhost:3000  ·  admin: http://localhost:3000/admin
```

**First administrator.** No default credentials exist. Either open `/admin` on an empty
database and create the first user, or set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`
(≥ 12 characters) for one `pnpm seed` run — then delete the password from `.env`.

**Demo content.** `pnpm seed` only runs on an empty database. It creates categories,
22 products (with variants and opening stock), 7 services, 6 demo projects, 8 articles,
8 FAQs, About and FAQ pages, draft legal pages, dummy contact details and a demo bank account, delivery zones, a `DEMO5` discount code, homepage blocks, navigation and template
legal pages. Every record is flagged **Demo** and every image is a generated abstract
placeholder labelled "Placeholder image". No testimonials, ratings, statistics or client
names are invented.

**Photos and video.** `pnpm media:stock` swaps the placeholders for 24 hand-picked
**CC0 / public-domain** photographs found via [Openverse](https://openverse.org) (no
people, no logos; creator and source recorded in each image's *Credit* field) and, if
`ffmpeg` is installed, renders a 25-second 720p hero video (≈ 2 MB) with slow pans and
cross-fades. Stock photos are illustrative: before launch, replace the demo **projects'**
images with photographs of your own work so they are not mistaken for completed jobs.

### Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Development server |
| `pnpm build` / `pnpm start` | Production build / server (build needs a reachable, migrated database — CMS pages are prerendered) |
| `pnpm migrate` | Apply pending migrations |
| `pnpm payload migrate:create <name>` | Generate a migration after changing a collection or global |
| `pnpm seed` | Initial demo content (empty database only) |
| `pnpm seed:reset` | **Development only:** drop all tables, re-run migrations and seed again |
| `pnpm media:stock` | Replace placeholder images with curated CC0 photos (`src/seed/stock-manifest.json`) and render a hero background video with ffmpeg |
| `pnpm setup:demo` | `seed:reset` + `media:stock` – a complete, photographed demo site in one command |
| `pnpm generate:types` | Regenerate `src/payload-types.ts` |
| `pnpm lint` · `pnpm typecheck` | Static checks |
| `pnpm test:unit` | Pure unit tests |
| `pnpm test:int` | Integration tests against Postgres (uses `DATABASE_URL_TEST` or `<db>_test`; **drops and recreates that database**) |
| `pnpm test:e2e` | Playwright at 360/390/768/1024/1440/1920 px (needs a migrated + seeded DB; starts `pnpm dev` unless `E2E_START_COMMAND` is set). `E2E_CHECKOUT=1` also places a real test order. |

---

## 2. Configuration

All configuration is via environment variables (validated at start-up in
`src/lib/env.ts`) — see [.env.example](.env.example). Secrets are **never** stored in
CMS globals and never reach the browser; only `NEXT_PUBLIC_*` values are public.

| Area | Variables |
| --- | --- |
| Database | `DATABASE_URL` (use the pooled URL on serverless), `DATABASE_POOL_MAX` |
| Core | `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL` |
| Storage | **Cloudinary** (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, optional `CLOUDINARY_FOLDER`) takes precedence; otherwise S3: `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, optional `S3_PUBLIC_URL` (CDN for public media). Without S3, files go to `./media` and `./private-documents` (development only). |
| Email | `RESEND_API_KEY` **or** `SMTP_*`; `EMAIL_FROM`, `EMAIL_FROM_NAME`. Without either, emails are written to the log. |
| PayHere | `PAYHERE_MERCHANT_ID`, `PAYHERE_MERCHANT_SECRET`, `PAYHERE_SANDBOX` |
| Operations | `CRON_SECRET`, `ORDER_LINK_SECRET`, `PREVIEW_SECRET`, `INVENTORY_RESERVATION_MINUTES` |
| Spam | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` (optional) |

### Payments

- **Bank transfer** — enable in *Settings → Payment settings* and enter account details.
  Orders stay *pending payment* until staff record the payment.
- **Cash on delivery** — enable globally, then per delivery zone, with an optional maximum
  order value. Not offered for pickup.
- **Pay at pickup** — available when store pickup is enabled.
- **PayHere** — set the env vars, tick *PayHere enabled*, and in the PayHere merchant portal
  add your domain. The notify URL is `${NEXT_PUBLIC_SERVER_URL}/api/payments/payhere/notify`
  and must be publicly reachable over HTTPS. Orders are marked paid **only** from a verified
  server-to-server notification (MD5 signature, merchant id, amount and currency checked;
  duplicate notifications are ignored) — never from the customer's return page. Test with
  `PAYHERE_SANDBOX=true` first.

### Scheduled maintenance

Call `GET /api/cron/maintenance` with `Authorization: Bearer $CRON_SECRET` every
10–15 minutes. It releases expired stock reservations (cancelling unpaid online-payment
orders), retries failed emails and prunes rate-limit rows. [vercel.json](vercel.json)
schedules it **once a day** (20:30 UTC = 02:00 in Sri Lanka), the most often Vercel's free
Hobby plan allows:

```json
{ "crons": [{ "path": "/api/cron/maintenance", "schedule": "30 20 * * *" }] }
```

(Vercel sends `CRON_SECRET` automatically as the bearer token.) For 15-minute runs on Hobby,
add a free external scheduler such as cron-job.org calling the URL below with the bearer
header, or move to Vercel Pro and set `*/15 * * * *`. Elsewhere use any
scheduler, e.g. `curl -H "Authorization: Bearer $CRON_SECRET" https://example.lk/api/cron/maintenance`.

---

## 3. Deployment

### Vercel (Hobby) + Neon + Cloudinary (current setup)

1. **Database:** Neon. Runtime `DATABASE_URL` uses the **pooled** host (`-pooler`);
   run migrations and seeds against the direct host (same URL without `-pooler`).
2. **Media:** Cloudinary (`CLOUDINARY_*`). Public media is served from
   `res.cloudinary.com/<cloud>/…/intervora/media/`; private documents are uploaded as
   Cloudinary *private* assets under `intervora/private/` and only reachable through
   Payload's access control, which redirects to a 5-minute signed download link.
3. **Email:** Gmail SMTP with an app password (`SMTP_HOST=smtp.gmail.com`, port 587).
   Set `EMAIL_FROM` to the same Gmail address. Gmail allows about 500 messages a day;
   switch to Resend with your own domain as volume grows.
4. **Vercel:** import the repository, framework *Next.js*, install command `pnpm install`,
   build command `pnpm migrate && pnpm build`. Add every variable from your
   environment file under *Settings → Environment Variables* (Production). After the first
   deploy set `NEXT_PUBLIC_SERVER_URL` to the real URL and redeploy.
5. Hobby limits to keep in mind: request bodies are capped at 4.5 MB (large admin uploads
   fail – compress images first), serverless functions have a time limit, and crons run daily.

### Vercel + Neon/Supabase + Cloudflare R2

1. **Database:** create a Postgres database (Neon or Supabase, region close to Sri Lanka,
   e.g. Singapore/Mumbai). Use the **pooled** connection string for `DATABASE_URL` and keep
   `DATABASE_POOL_MAX` small (5).
2. **Storage:** create an R2 bucket; set `S3_ENDPOINT=https://<account>.r2.cloudflarestorage.com`,
   `S3_REGION=auto` and an API token's key pair. Optionally attach a custom domain for public
   media and set `S3_PUBLIC_URL`. Never make the bucket's `private/` prefix public.
3. **Email:** verify your sending domain in Resend; set `RESEND_API_KEY` and `EMAIL_FROM`.
4. **Vercel:** import the repository, set all env vars for Production (and separate values for
   Preview), and set the build command to `pnpm migrate && pnpm build` so migrations run
   before each deployment.
5. Add the cron above, set `NEXT_PUBLIC_SERVER_URL` to the production domain, and create the
   first admin.

Preview deployments should use a separate database branch (Neon branching) — never the
production database. `robots.txt` blocks all crawling on Vercel preview deployments,
outside `NODE_ENV=production`, and whenever `NOINDEX=true` (use it on staging servers).

### Docker / VPS

```bash
# .env must contain POSTGRES_PASSWORD, PAYLOAD_SECRET, NEXT_PUBLIC_SERVER_URL, BUILD_DATABASE_URL …
docker compose up -d db
DATABASE_URL=$BUILD_DATABASE_URL pnpm migrate        # the build prerenders CMS pages
docker compose --profile app up -d --build           # app on :3000, runs migrations on start
```

Put a TLS-terminating reverse proxy (Caddy, nginx, Cloudflare) in front, and schedule the
cron call. The container exposes `/api/health` for health checks. Database credentials are
passed to the image build as BuildKit secrets and are not stored in image layers.

### Backups

- **Database:** enable provider point-in-time recovery (Neon/Supabase) and additionally take
  a nightly logical dump kept off-site for 30 days:
  `pg_dump --format=custom --no-owner "$DATABASE_URL" > backup-$(date +%F).dump`.
  Restore: `pg_restore --clean --no-owner -d "$DATABASE_URL" backup.dump`.
- **Files:** enable R2/S3 object versioning or a scheduled bucket copy.
- Test a restore into a scratch database at least quarterly.

### Data retention & privacy

See [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md#data-retention-recommended-defaults) for the
recommended retention periods. Private documents (plans, IDs, certificates, contracts)
are only ever served through Payload's access control. Customers can request export or
deletion of their data via the contact page; staff handle this from the admin.

### Installable app (PWA)

The storefront installs like a native app on Android, iOS and desktop Chrome/Edge:

- **Manifest:** `src/app/manifest.ts` (served at `/manifest.webmanifest`), using the company
  name from Site settings. Icons are in `public/icons/`; replace `icon.svg` and the PNG
  sizes with the final brand mark before launch.
- **Service worker:** `public/sw.js`, registered in production only. HTML pages are never
  cached, so prices, stock, carts and account pages are always live and nothing personal is
  stored on the device. Hashed build assets are cached; public media is served
  stale-while-revalidate (capped); offline navigations show `/offline`. Bump `VERSION` in
  `sw.js` to discard old caches.
- **Mobile UI:** a bottom tab bar (Home, Shop, Quote, Cart, Account) on phones, safe-area
  padding for notched devices, and an "Install app" action in the mobile menu (on iOS, a
  Share → Add to Home Screen hint). HTTPS is required for installation outside localhost.

---

## 4. Project layout

```
src/
  app/(frontend)/      public site, store, account (server components + server actions)
  app/(payload)/       Payload admin and REST API
  blocks/              page-builder block configs
  collections/         Payload collections (auth, business, commerce, content)
  globals/             Payload globals (settings, navigation, homepage …)
  components/          UI (ui/, layout/, catalogue/, commerce/, forms/, calculators/ …)
  endpoints/           custom REST endpoints (PayHere notify, quotations, CSV, cron, health)
  lib/                 domain logic: money, pricing, commerce, inventory, payments, search …
  migrations/          SQL migrations
  seed/                demo seed
tests/unit · tests/int · tests/e2e
```

## 5. Content and imagery

Do not copy competitors' text, photographs or branding. Use your own photography, or
images you have a licence for, and replace every placeholder before launch. Testimonials
may only be published with the customer's recorded consent.
