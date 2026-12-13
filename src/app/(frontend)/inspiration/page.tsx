import type { Metadata } from 'next'

import { PostCard, ProjectCard } from '@/components/cards'
import { PageHeader } from '@/components/layout/PageHeader'
import { ButtonLink, Container, SectionHeading } from '@/components/ui'
import { findPosts, findProjects } from '@/lib/data/content'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Inspiration',
  description: 'Ideas for ceilings, feature walls, glass partitions and complete interiors, drawn from real projects.',
  path: '/inspiration',
})

export default async function InspirationPage() {
  const [projects, posts] = await Promise.all([findProjects({ featured: true, limit: 6 }), findPosts({ type: 'inspiration', limit: 6 })])
  const projectList = projects.docs.length ? projects.docs : (await findProjects({ limit: 6 })).docs
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Inspiration' }]} eyebrow="Inspiration" intro="Materials, finishes and layouts from spaces we have completed." title="Ideas for your space" />
      {projectList.length ? (
        <section className="section-y">
          <Container>
            <SectionHeading action={<ButtonLink href="/projects" variant="secondary">All projects</ButtonLink>} eyebrow="From our portfolio" title="Recent spaces" />
            <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {projectList.map((p, i) => <li key={p.id}><ProjectCard priority={i < 3} project={p as never} /></li>)}
            </ul>
          </Container>
        </section>
      ) : null}
      {posts.docs.length ? (
        <section className="section-y bg-white">
          <Container>
            <SectionHeading action={<ButtonLink href="/blog?type=inspiration" variant="secondary">More ideas</ButtonLink>} eyebrow="Editorial" title="Design ideas" />
            <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">{posts.docs.map((p) => <li key={p.id}><PostCard post={p as never} /></li>)}</ul>
          </Container>
        </section>
      ) : null}
      {!projectList.length && !posts.docs.length ? (
        <section className="section-y"><Container><p className="text-muted">Inspiration will appear here as projects and articles are published.</p></Container></section>
      ) : null}
    </>
  )
}
