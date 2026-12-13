import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'

import { FaqList, RenderBlocks } from '@/components/blocks/RenderBlocks'
import { ProductCard, ProjectCard } from '@/components/cards'
import { JsonLd, RichText } from '@/components/common'
import { InquiryForm } from '@/components/forms/InquiryForm'
import { PageHeader } from '@/components/layout/PageHeader'
import { ButtonLink, Container, SectionHeading } from '@/components/ui'
import { getProductCards } from '@/lib/data/catalogue'
import { getServiceBySlug } from '@/lib/data/content'
import { isDraftMode } from '@/lib/data/payload'
import { getGlobal } from '@/lib/data/site'
import { buildMetadata, serviceJsonLd } from '@/lib/seo'
import type { Faq, Project } from '@/payload-types'

type Props = { params: Promise<{ slug: string }> }

const idOf = (v: unknown) => (typeof v === 'object' && v ? (v as { id: number }).id : (v as number))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = await getServiceBySlug(slug)
  if (!s) return {}
  return buildMetadata({ meta: s.meta, title: s.title, description: s.summary, path: `/services/${slug}`, image: s.heroImage })
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = await getServiceBySlug(slug, await isDraftMode())
  if (!service) notFound()
  const site = await getGlobal('site-settings', 0)
  const materials = await getProductCards((service.materials ?? []).map(idOf))
  const projects = (service.relatedProjects ?? []).filter((p): p is Project => typeof p === 'object' && p?._status === 'published')
  const faqs = (service.faqs ?? []).filter((f): f is Faq => typeof f === 'object')

  return (
    <>
      <JsonLd data={serviceJsonLd({ title: service.title, summary: service.summary, slug, providerName: site.companyName ?? '', areaServed: 'Sri Lanka' })} />
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: service.title }]}
        eyebrow="Service"
        image={service.heroImage}
        intro={service.summary}
        title={service.title}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/request-quote?service=${service.id}`} size="lg" variant="inverse">Request a quote</ButtonLink>
          <ButtonLink href="/book-site-inspection" size="lg" variant="outline-inverse">Book a site inspection</ButtonLink>
        </div>
      </PageHeader>

      {service.introduction ? (
        <section className="section-y">
          <Container className="grid gap-12 lg:grid-cols-[1fr_22rem]">
            <RichText data={service.introduction} />
            {service.applications?.residential || service.applications?.commercial ? (
              <aside className="space-y-8 border-l border-sand pl-8">
                {service.applications.residential ? (
                  <div>
                    <h2 className="eyebrow mb-3">For homes</h2>
                    <p className="text-muted">{service.applications.residential}</p>
                  </div>
                ) : null}
                {service.applications.commercial ? (
                  <div>
                    <h2 className="eyebrow mb-3">For businesses</h2>
                    <p className="text-muted">{service.applications.commercial}</p>
                  </div>
                ) : null}
              </aside>
            ) : null}
          </Container>
        </section>
      ) : null}

      {service.benefits?.length ? (
        <section className="section-y bg-white">
          <Container>
            <SectionHeading eyebrow="Why it works" title="Benefits" />
            <ul className="grid gap-px bg-sand md:grid-cols-2 lg:grid-cols-3">
              {service.benefits.map((b) => (
                <li className="bg-white p-8" key={b.id}>
                  <Check aria-hidden className="mb-4 size-5 text-bronze-700" />
                  <h3 className="font-heading text-lg font-semibold">{b.title}</h3>
                  {b.description ? <p className="mt-2 text-muted">{b.description}</p> : null}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {service.process?.length ? (
        <section className="section-y">
          <Container>
            <SectionHeading eyebrow="How we work" title="Our process" />
            <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {service.process.map((p, i) => (
                <li className="border-t border-charcoal pt-6" key={p.id}>
                  <span className="font-heading text-sm text-bronze-700">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 font-heading text-xl font-semibold">{p.title}</h3>
                  {p.description ? <p className="mt-2 text-muted">{p.description}</p> : null}
                </li>
              ))}
            </ol>
          </Container>
        </section>
      ) : null}

      {materials.length ? (
        <section className="section-y bg-white">
          <Container>
            <SectionHeading action={<ButtonLink href="/products" variant="secondary">All products</ButtonLink>} eyebrow="Materials" title="Available materials" />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {materials.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}
            </ul>
          </Container>
        </section>
      ) : null}

      {projects.length ? (
        <section className="section-y">
          <Container>
            <SectionHeading action={<ButtonLink href={`/projects?service=${service.slug}`} variant="secondary">More projects</ButtonLink>} eyebrow="Completed work" title="Related projects" />
            <ul className="grid gap-8 md:grid-cols-3">
              {projects.slice(0, 3).map((p) => <li key={p.id}><ProjectCard project={p} /></li>)}
            </ul>
          </Container>
        </section>
      ) : null}

      <RenderBlocks blocks={service.layout} />

      {faqs.length ? (
        <section className="section-y bg-white">
          <Container className="max-w-3xl">
            <SectionHeading eyebrow="FAQ" title="Common questions" />
            <FaqList faqs={faqs} />
          </Container>
        </section>
      ) : null}

      <section className="section-y surface-sand" id="enquire">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow mb-4">Enquire</p>
            <h2 className="text-4xl">Talk to us about {service.title.toLowerCase()}</h2>
            <p className="mt-4 text-lg text-muted">Tell us about your space and we will get back to you within one working day.</p>
          </div>
          <InquiryForm serviceId={service.id} type="service" />
        </Container>
      </section>
    </>
  )
}
