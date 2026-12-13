import type { Metadata } from 'next'

import { PostCard } from '@/components/cards'
import { FilterChips, Pagination } from '@/components/common/Pagination'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { findPosts } from '@/lib/data/content'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Guides and articles',
  description: 'Installation guides, material comparisons and maintenance advice for ceilings, wall panels, glass and interior finishes.',
  path: '/blog',
})

const TYPES = [
  { label: 'Installation guides', value: 'guide' },
  { label: 'Comparisons', value: 'comparison' },
  { label: 'Maintenance', value: 'maintenance' },
  { label: 'Inspiration', value: 'inspiration' },
  { label: 'News', value: 'news' },
]

type Props = { searchParams: Promise<{ type?: string; page?: string }> }

export default async function BlogPage({ searchParams }: Props) {
  const sp = await searchParams
  const page = Math.max(1, Number(sp.page) || 1)
  const type = TYPES.some((t) => t.value === sp.type) ? sp.type : undefined
  const posts = await findPosts({ type, page, limit: 12 })
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Articles' }]} eyebrow="Knowledge" intro="Practical advice from our installation teams." title="Guides and articles" />
      <section className="section-y pt-10">
        <Container>
          <FilterChips active={type} basePath="/blog" items={TYPES} param="type" />
          {posts.docs.length ? (
            <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {posts.docs.map((p) => <li key={p.id}><PostCard post={p as never} /></li>)}
            </ul>
          ) : (
            <p className="mt-10 text-muted">No articles in this category yet.</p>
          )}
          <Pagination basePath="/blog" page={page} params={sp} totalPages={posts.totalPages} />
        </Container>
      </section>
    </>
  )
}
