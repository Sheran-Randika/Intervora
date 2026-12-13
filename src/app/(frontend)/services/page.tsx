import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { Img } from '@/components/common'
import { PageHeader } from '@/components/layout/PageHeader'
import { ButtonLink, Container } from '@/components/ui'
import { getServices } from '@/lib/data/content'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Interior services',
  description: 'Ceiling installation, wall panelling, glass and aluminium, office partitions and commercial interior fit-outs – supply and professional installation.',
  path: '/services',
})

export default async function ServicesPage() {
  const services = await getServices()
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        eyebrow="Services"
        intro="From a single ceiling to a complete office fit-out, our teams supply, install and finish to an architectural standard."
        title="Supply, installation and finishing"
      />
      <section className="section-y">
        <Container>
          {services.length ? (
            <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
              {services.map((s, i) => (
                <li className="group relative" key={s.id}>
                  <Img aspect="aspect-[3/2]" imgClassName="transition-transform duration-700 group-hover:scale-[1.03]" media={s.heroImage} priority={i < 2} sizes="(min-width: 768px) 50vw, 100vw" />
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <h2 className="font-heading text-2xl font-semibold">
                        <Link className="after:absolute after:inset-0" href={`/services/${s.slug}`}>{s.title}</Link>
                      </h2>
                      <p className="mt-2 max-w-xl text-muted">{s.summary}</p>
                    </div>
                    <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-bronze-700 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">Services will be listed here soon. In the meantime, please <Link className="link-underline" href="/contact">contact us</Link>.</p>
          )}
        </Container>
      </section>
      <section className="section-y bg-charcoal text-ivory">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-4xl text-ivory md:text-5xl">Not sure what your space needs?</h2>
            <p className="mt-4 text-lg text-sand">Book a site inspection and our team will measure, advise on materials and prepare a detailed quotation.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/book-site-inspection" size="lg" variant="inverse">Book a site inspection</ButtonLink>
            <ButtonLink href="/request-quote" size="lg" variant="outline-inverse">Request a quote</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
