import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { PageHeader } from '@/components/layout/PageHeader'
import { Button, Container, Input } from '@/components/ui'
import { SEARCH_GROUPS, searchSite } from '@/lib/data/search'

export const metadata: Metadata = { title: 'Search', robots: { index: false, follow: true } }

type Props = { searchParams: Promise<{ q?: string; type?: string }> }

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams
  const q = typeof sp.q === 'string' ? sp.q.trim().slice(0, 80) : ''
  const kind = typeof sp.type === 'string' && sp.type in SEARCH_GROUPS ? sp.type : undefined
  const hits = q.length >= 2 ? await searchSite(q, { limit: 60, kind }) : []
  const groups = Object.entries(SEARCH_GROUPS)
    .map(([key, label]) => ({ key, label, hits: hits.filter((h) => h.kind === key) }))
    .filter((g) => g.hits.length)
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Search' }]} title={q ? `Results for “${q}”` : 'Search'}>
        <form action="/search" className="flex max-w-xl gap-2" role="search">
          <label className="sr-only" htmlFor="search-q">Search products, services, projects and guides</label>
          <Input defaultValue={q} id="search-q" maxLength={80} name="q" placeholder="e.g. UPVC ceiling, glass partition" type="search" />
          <Button type="submit">Search</Button>
        </form>
      </PageHeader>
      <section className="section-y pt-10">
        <Container>
          {q.length >= 2 && !hits.length ? (
            <div className="text-muted">
              <p>No results for “{q}”. Check the spelling or try a broader term.</p>
              <p className="mt-2">Can&apos;t find what you need? <Link className="link-underline" href="/request-quote">Ask us for a quote</Link> – we source many products to order.</p>
            </div>
          ) : null}
          <div className="space-y-14">
            {groups.map((g) => (
              <section aria-labelledby={`g-${g.key}`} key={g.key}>
                <h2 className="eyebrow mb-5" id={`g-${g.key}`}>{g.label} ({g.hits.length})</h2>
                <ul className="divide-y divide-sand/70 border-y border-sand/70">
                  {g.hits.map((h) => (
                    <li key={h.id}>
                      <Link className="flex items-center gap-5 py-4 hover:bg-white" href={h.url}>
                        <span className="relative size-16 shrink-0 overflow-hidden bg-sand-200">
                          {h.imageUrl ? <Image alt="" className="object-cover" fill sizes="64px" src={h.imageUrl} /> : null}
                        </span>
                        <span>
                          <span className="block font-heading text-lg font-semibold">{h.title}</span>
                          {h.excerpt ? <span className="line-clamp-2 text-sm text-muted">{h.excerpt}</span> : null}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
