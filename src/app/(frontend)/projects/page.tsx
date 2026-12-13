import type { Metadata } from 'next'

import { ProjectCard } from '@/components/cards'
import { FilterChips, Pagination } from '@/components/common/Pagination'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { findProjects, getProjectCategories } from '@/lib/data/content'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Projects',
  description: 'Completed residential and commercial interior projects – ceilings, wall panelling, glass partitions and office fit-outs.',
  path: '/projects',
})

type Props = { searchParams: Promise<{ category?: string; service?: string; page?: string }> }

export default async function ProjectsPage({ searchParams }: Props) {
  const sp = await searchParams
  const page = Math.max(1, Number(sp.page) || 1)
  const [categories, result] = await Promise.all([
    getProjectCategories(),
    findProjects({ category: sp.category, service: sp.service, page, limit: 12 }),
  ])
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
        eyebrow="Portfolio"
        intro="A selection of homes, offices and commercial spaces we have supplied and installed."
        title="Completed projects"
      />
      <section className="section-y pt-10">
        <Container>
          <FilterChips active={sp.category} basePath="/projects" items={categories.map((c) => ({ label: c.title, value: c.slug ?? '' }))} param="category" />
          {result.docs.length ? (
            <ul className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {result.docs.map((p, i) => (
                <li key={p.id}><ProjectCard priority={i < 3} project={p as never} /></li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 text-muted">No projects match this filter yet.</p>
          )}
          <Pagination basePath="/projects" page={page} params={sp} totalPages={result.totalPages} />
        </Container>
      </section>
    </>
  )
}
