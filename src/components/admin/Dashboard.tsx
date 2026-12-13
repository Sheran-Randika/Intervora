import type { Payload, TypedUser } from 'payload'

import { hasRole, isStaff } from '@/access'
import { execute, sql } from '@/lib/db/sql'
import { formatLKR } from '@/lib/money'
import { formatDateTime } from '@/lib/utils/time'

type Props = {
  payload: Payload
  user?: TypedUser | null
  searchParams?: Record<string, string | string[] | undefined>
}

const RANGES = [
  { key: '7d', label: 'Last 7 days', days: 7 },
  { key: '30d', label: 'Last 30 days', days: 30 },
  { key: '90d', label: 'Last 90 days', days: 90 },
  { key: '365d', label: 'Last 12 months', days: 365 },
]

const n = (v: unknown) => Number(v ?? 0)

/**
 * Operational dashboard. Every figure is a live query against PostgreSQL –
 * no sample or fabricated metrics. Only staff see it.
 */
export async function Dashboard({ payload, user, searchParams }: Props) {
  if (!isStaff(user)) {
    return (
      <section style={box}>
        <h2 style={{ margin: 0 }}>Your work</h2>
        <p>
          <a href="/admin/collections/project-assignments">View your assigned projects →</a>
        </p>
      </section>
    )
  }

  const rangeKey = typeof searchParams?.range === 'string' ? searchParams.range : '30d'
  const range = RANGES.find((r) => r.key === rangeKey) ?? RANGES[1]
  // Server component rendered per request: reading the clock is intended.
  // eslint-disable-next-line react-hooks/purity
  const since = new Date(Date.now() - range.days * 86_400_000).toISOString()
  const canSeeSales = hasRole(user, 'sales-manager', 'inventory-manager')

  let results
  try {
    results = await Promise.all([
      execute(
        payload,
        sql`SELECT COALESCE(SUM(total_minor),0) AS total, COUNT(*) AS count FROM orders WHERE payment_status = 'paid' AND created_at >= ${since}`,
      ),
      execute(
        payload,
        sql`SELECT to_char(date_trunc('month', created_at AT TIME ZONE 'Asia/Colombo'), 'YYYY-MM') AS month, SUM(total_minor) AS total
            FROM orders WHERE payment_status = 'paid' AND created_at >= now() - interval '6 months'
            GROUP BY 1 ORDER BY 1`,
      ),
      execute(
        payload,
        sql`SELECT COUNT(*) FILTER (WHERE status IN ('pending-payment','payment-confirmed','processing')) AS pending,
                   COUNT(*) FILTER (WHERE payment_status IN ('unpaid','pending') AND status <> 'cancelled') AS unpaid
            FROM orders`,
      ),
      execute(
        payload,
        sql`SELECT p.id, l.title, p.sku, p.stock_quantity, p.reserved_quantity, p.low_stock_threshold
            FROM products p LEFT JOIN products_locales l ON l._parent_id = p.id AND l._locale = 'en'
            WHERE p.track_inventory = true AND (COALESCE(p.stock_quantity,0) - COALESCE(p.reserved_quantity,0)) <= COALESCE(p.low_stock_threshold,0)
            ORDER BY (COALESCE(p.stock_quantity,0) - COALESCE(p.reserved_quantity,0)) ASC LIMIT 8`,
      ),
      execute(
        payload,
        sql`SELECT (SELECT COUNT(*) FROM inquiries WHERE status = 'new') AS inquiries,
                   (SELECT COUNT(*) FROM quote_requests WHERE status = 'new') AS quote_requests`,
      ),
      execute(
        payload,
        sql`SELECT COUNT(*) FILTER (WHERE status IN ('draft','revision-requested')) AS pending,
                   COUNT(*) FILTER (WHERE status = 'sent') AS sent,
                   COUNT(*) FILTER (WHERE status IN ('accepted','converted') AND updated_at >= ${since}) AS accepted,
                   COUNT(*) FILTER (WHERE current_version > 0 AND created_at >= ${since}) AS issued
            FROM quotations`,
      ),
      execute(
        payload,
        sql`SELECT id, reference, scheduled_at, preferred_date, status, contact_name FROM site_inspections
            WHERE status IN ('requested','confirmed','rescheduled') ORDER BY COALESCE(scheduled_at, preferred_date) ASC LIMIT 6`,
      ),
      execute(
        payload,
        sql`SELECT COUNT(*) AS pending FROM contractor_applications WHERE status IN ('pending','under-review')`,
      ),
      execute(payload, sql`SELECT COUNT(*) AS active FROM contracts WHERE status = 'active'`),
      execute(
        payload,
        sql`SELECT oi.title, SUM(oi.quantity) AS qty, SUM(oi.line_total_minor) AS revenue
            FROM order_items oi JOIN orders o ON o.id = oi.order_id
            WHERE o.payment_status = 'paid' AND o.created_at >= ${since}
            GROUP BY oi.title ORDER BY revenue DESC LIMIT 6`,
      ),
      execute(
        payload,
        sql`SELECT l.title, COUNT(*) AS requests FROM quote_requests_rels r
            JOIN services_locales l ON l._parent_id = r.services_id AND l._locale = 'en'
            JOIN quote_requests q ON q.id = r.parent_id
            WHERE r.path = 'services' AND q.created_at >= ${since}
            GROUP BY l.title ORDER BY requests DESC LIMIT 6`,
      ).catch(() => []),
    ])
  } catch (err) {
    payload.logger.error({ err, msg: 'Dashboard query failed' })
    return (
      <section style={box}>
        Dashboard data is unavailable. Run database migrations and refresh.
      </section>
    )
  }
  const [
    sales,
    monthly,
    orderCounts,
    lowStock,
    leads,
    quotes,
    inspections,
    contractors,
    contracts,
    topProducts,
    popularServices,
  ] = results

  const q = quotes[0] ?? {}
  const conversion = n(q.issued) ? Math.round((n(q.accepted) / n(q.issued)) * 100) : null

  const tiles: { label: string; value: string; href: string; hide?: boolean }[] = [
    {
      label: `Paid sales (${range.label.toLowerCase()})`,
      value: formatLKR(n(sales[0]?.total)),
      href: '/admin/collections/orders?where[paymentStatus][equals]=paid',
      hide: !canSeeSales,
    },
    {
      label: 'Pending orders',
      value: String(n(orderCounts[0]?.pending)),
      href: '/admin/collections/orders',
      hide: !canSeeSales,
    },
    {
      label: 'Unpaid orders',
      value: String(n(orderCounts[0]?.unpaid)),
      href: '/admin/collections/orders?where[paymentStatus][equals]=unpaid',
      hide: !canSeeSales,
    },
    {
      label: 'New inquiries',
      value: String(n(leads[0]?.inquiries)),
      href: '/admin/collections/inquiries?where[status][equals]=new',
    },
    {
      label: 'New quote requests',
      value: String(n(leads[0]?.quote_requests)),
      href: '/admin/collections/quote-requests?where[status][equals]=new',
    },
    {
      label: 'Quotations to send',
      value: String(n(q.pending)),
      href: '/admin/collections/quotations',
    },
    {
      label: 'Quotations awaiting reply',
      value: String(n(q.sent)),
      href: '/admin/collections/quotations?where[status][equals]=sent',
    },
    {
      label: `Accepted (${range.label.toLowerCase()})`,
      value: String(n(q.accepted)),
      href: '/admin/collections/quotations?where[status][equals]=accepted',
    },
    {
      label: 'Quote conversion rate',
      value: conversion === null ? '—' : `${conversion}%`,
      href: '/admin/collections/quotations',
    },
    {
      label: 'Contractor applications',
      value: String(n(contractors[0]?.pending)),
      href: '/admin/collections/contractor-applications',
    },
    {
      label: 'Active contracts',
      value: String(n(contracts[0]?.active)),
      href: '/admin/collections/contracts?where[status][equals]=active',
    },
  ]

  return (
    <section style={{ marginBottom: 32 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <h2 style={{ margin: 0 }}>Overview</h2>
        <nav aria-label="Date range" style={{ display: 'flex', gap: 8 }}>
          {RANGES.map((r) => (
            <a
              aria-current={r.key === range.key ? 'page' : undefined}
              href={`/admin?range=${r.key}`}
              key={r.key}
              style={{
                padding: '4px 10px',
                border: '1px solid var(--theme-elevation-150)',
                fontWeight: r.key === range.key ? 700 : 400,
                textDecoration: 'none',
              }}
            >
              {r.label}
            </a>
          ))}
        </nav>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
          gap: 12,
          marginTop: 16,
        }}
      >
        {tiles
          .filter((t) => !t.hide)
          .map((t) => (
            <a
              href={t.href}
              key={t.label}
              style={{ ...box, textDecoration: 'none', color: 'inherit' }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--theme-elevation-600)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {t.label}
              </div>
              <div style={{ fontSize: 26, fontWeight: 600, marginTop: 6 }}>{t.value}</div>
            </a>
          ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 12,
          marginTop: 12,
        }}
      >
        {canSeeSales ? (
          <Panel title="Monthly paid revenue (6 months)">
            {monthly.length === 0 ? (
              <Empty />
            ) : (
              monthly.map((m) => (
                <Row key={String(m.month)} label={String(m.month)} value={formatLKR(n(m.total))} />
              ))
            )}
          </Panel>
        ) : null}
        <Panel title="Upcoming site inspections">
          {inspections.length === 0 ? (
            <Empty />
          ) : (
            inspections.map((i) => (
              <Row
                href={`/admin/collections/site-inspections/${i.id}`}
                key={String(i.id)}
                label={`${i.reference} · ${i.contact_name ?? ''}`}
                value={
                  i.scheduled_at
                    ? formatDateTime(String(i.scheduled_at))
                    : `Requested ${String(i.preferred_date ?? '').slice(0, 10)}`
                }
              />
            ))
          )}
        </Panel>
        {canSeeSales ? (
          <Panel title="Low-stock products">
            {lowStock.length === 0 ? (
              <Empty text="No products below their threshold." />
            ) : (
              lowStock.map((p) => (
                <Row
                  href={`/admin/collections/products/${p.id}`}
                  key={String(p.id)}
                  label={`${p.title} (${p.sku})`}
                  value={`${n(p.stock_quantity) - n(p.reserved_quantity)} available`}
                />
              ))
            )}
          </Panel>
        ) : null}
        {canSeeSales ? (
          <Panel title={`Top-selling products (${range.label.toLowerCase()})`}>
            {topProducts.length === 0 ? (
              <Empty />
            ) : (
              topProducts.map((p) => (
                <Row
                  key={String(p.title)}
                  label={`${p.title} × ${n(p.qty)}`}
                  value={formatLKR(n(p.revenue))}
                />
              ))
            )}
          </Panel>
        ) : null}
        <Panel title={`Most requested services (${range.label.toLowerCase()})`}>
          {popularServices.length === 0 ? (
            <Empty />
          ) : (
            popularServices.map((s) => (
              <Row
                key={String(s.title)}
                label={String(s.title)}
                value={`${n(s.requests)} requests`}
              />
            ))
          )}
        </Panel>
      </div>
    </section>
  )
}

const box: React.CSSProperties = {
  border: '1px solid var(--theme-elevation-150)',
  padding: 16,
  background: 'var(--theme-elevation-0)',
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={box}>
      <h3 style={{ margin: '0 0 8px', fontSize: 15 }}>{title}</h3>
      {children}
    </div>
  )
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  const content = (
    <>
      <span>{label}</span>
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>{value}</span>
    </>
  )
  const style: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    gap: 12,
    padding: '6px 0',
    borderBottom: '1px solid var(--theme-elevation-100)',
    fontSize: 13,
    color: 'inherit',
    textDecoration: 'none',
  }
  return href ? (
    <a href={href} style={style}>
      {content}
    </a>
  ) : (
    <div style={style}>{content}</div>
  )
}

function Empty({ text = 'No records yet.' }: { text?: string }) {
  return <p style={{ fontSize: 13, color: 'var(--theme-elevation-600)', margin: 0 }}>{text}</p>
}
