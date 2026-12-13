import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ProductCard, projectLocation } from '@/components/cards'
import { RichText } from '@/components/common'
import { BeforeAfter } from '@/components/interactive/BeforeAfter'
import { GalleryGrid, type GalleryImage } from '@/components/interactive/Gallery'
import { PageHeader } from '@/components/layout/PageHeader'
import { ButtonLink, Container, DemoBadge, SectionHeading } from '@/components/ui'
import { getProductCards, toMedia } from '@/lib/data/catalogue'
import { getProjectBySlug } from '@/lib/data/content'
import { isDraftMode } from '@/lib/data/payload'
import { buildMetadata } from '@/lib/seo'
import { formatDate } from '@/lib/utils/time'
import type { Media, ProjectCategory, Service } from '@/payload-types'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = await getProjectBySlug(slug)
  if (!p) return {}
  return buildMetadata({ meta: p.meta, title: p.title, description: p.summary, path: `/projects/${slug}`, image: p.coverImage })
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getProjectBySlug(slug, await isDraftMode())
  if (!project) notFound()

  const gallery: GalleryImage[] = (project.gallery ?? [])
    .map((g) => {
      const m = toMedia(g.image)
      return m ? { url: m.card ?? m.url, large: m.large ?? m.url, alt: m.alt, caption: g.caption } : null
    })
    .filter((g): g is NonNullable<typeof g> => Boolean(g))
  const categories = (project.categories ?? []).filter((c): c is ProjectCategory => typeof c === 'object')
  const services = (project.services ?? []).filter((s): s is Service => typeof s === 'object' && s._status === 'published')
  const products = await getProductCards((project.relatedProducts ?? []).map((p) => (typeof p === 'object' ? p.id : p)))
  const location = projectLocation(project)
  const videos = (project.videos ?? []).filter((v): v is Media => typeof v === 'object' && Boolean(v.url))

  const facts = [
    { label: 'Category', value: categories.map((c) => c.title).join(', ') },
    { label: 'Location', value: location },
    { label: 'Completed', value: project.completedAt ? formatDate(project.completedAt, { month: 'long', year: 'numeric' }) : null },
    { label: 'Client', value: project.client?.publicationAuthorised ? project.client.name : null },
  ].filter((f) => f.value)

  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects' }, { label: project.title }]} eyebrow="Project" image={project.coverImage} intro={project.summary} title={project.title}>
        <DemoBadge show={project.isDemo} />
      </PageHeader>

      <section className="section-y">
        <Container className="grid gap-12 lg:grid-cols-[18rem_1fr]">
          <dl className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            {facts.map((f) => (
              <div className="border-t border-sand pt-3" key={f.label}>
                <dt className="eyebrow">{f.label}</dt>
                <dd className="mt-1">{f.value}</dd>
              </div>
            ))}
            {services.length ? (
              <div className="border-t border-sand pt-3">
                <dt className="eyebrow">Services</dt>
                <dd className="mt-1 flex flex-col gap-1">
                  {services.map((s) => <Link className="link-underline w-fit" href={`/services/${s.slug}`} key={s.id}>{s.title}</Link>)}
                </dd>
              </div>
            ) : null}
            {project.materialsUsed ? (
              <div className="border-t border-sand pt-3">
                <dt className="eyebrow">Materials</dt>
                <dd className="mt-1 whitespace-pre-line text-muted">{project.materialsUsed}</dd>
              </div>
            ) : null}
          </dl>
          <div className="space-y-12">
            {project.scope ? (<div><h2 className="mb-4 text-3xl">The brief</h2><RichText data={project.scope} /></div>) : null}
            {project.challenges ? (<div><h2 className="mb-4 text-3xl">Challenges</h2><RichText data={project.challenges} /></div>) : null}
            {project.solutions ? (<div><h2 className="mb-4 text-3xl">Our solution</h2><RichText data={project.solutions} /></div>) : null}
          </div>
        </Container>
      </section>

      {project.beforeAfter?.length ? (
        <section className="section-y bg-white">
          <Container>
            <SectionHeading eyebrow="Transformation" title="Before and after" />
            <div className="grid gap-10 md:grid-cols-2">
              {project.beforeAfter.map((ba) => {
                const before = toMedia(ba.before)
                const after = toMedia(ba.after)
                return before && after ? <BeforeAfter after={{ url: after.large ?? after.url, alt: after.alt }} before={{ url: before.large ?? before.url, alt: before.alt }} key={ba.id} label={ba.label} /> : null
              })}
            </div>
          </Container>
        </section>
      ) : null}

      {gallery.length ? (
        <section className="section-y">
          <Container>
            <SectionHeading eyebrow="Gallery" title="Project gallery" />
            <GalleryGrid images={gallery} />
          </Container>
        </section>
      ) : null}

      {videos.length ? (
        <section className="section-y bg-white">
          <Container className="grid gap-6 md:grid-cols-2">
            {videos.map((v) => (
              <video className="aspect-video w-full bg-charcoal" controls key={v.id} preload="metadata" src={v.url ?? undefined}>
                <track kind="captions" />
              </video>
            ))}
          </Container>
        </section>
      ) : null}

      {products.length ? (
        <section className="section-y">
          <Container>
            <SectionHeading eyebrow="Materials" title="Products used in this project" />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">{products.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}</ul>
          </Container>
        </section>
      ) : null}

      <section className="section-y bg-charcoal text-ivory">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl text-ivory md:text-5xl">Planning something similar?</h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/request-quote" size="lg" variant="inverse">Request a quote</ButtonLink>
            <ButtonLink href="/book-site-inspection" size="lg" variant="outline-inverse">Book a site inspection</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
