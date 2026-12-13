import type { Metadata } from 'next'
import { Briefcase, HardHat, Users } from 'lucide-react'

import { Img } from '@/components/common'
import { PageHeader } from '@/components/layout/PageHeader'
import { ButtonLink, Container, SectionHeading } from '@/components/ui'
import { getMediaByPrefix } from '@/lib/data/site'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Contractors and trade',
  description: 'Trade accounts for contractors and designers, subcontracting for main contractors, and opportunities for skilled installers.',
  path: '/contractors',
})

const PATHS = [
  { icon: Briefcase, title: 'Trade accounts', body: 'Account pricing, bulk quotations and order history for contractors, architects, designers and developers.', href: '/trade', cta: 'Trade accounts' },
  { icon: Users, title: 'Subcontract to us', body: 'Main contractors can send tender documents and BOQs for ceiling, partition, glass and finishing packages.', href: '/subcontracting', cta: 'Send an opportunity' },
  { icon: HardHat, title: 'Join our installer network', body: 'Experienced ceiling, partition, glass and aluminium installers can apply to work on our projects.', href: '/contractors/apply', cta: 'Apply as an installer' },
]

export default async function ContractorsPage() {
  const [banner, samples] = await Promise.all([getMediaByPrefix('contractors-banner'), getMediaByPrefix('showroom-samples')])
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contractors & trade' }]}
        eyebrow="Contractors & trade"
        image={banner}
        intro="Working relationships with the people who build Sri Lanka's interiors."
        title="For contractors and the trade"
      />
      <section className="section-y">
        <Container>
          <SectionHeading title="How we work with you" />
          <ul className="grid gap-px bg-sand md:grid-cols-3">
            {PATHS.map(({ icon: Icon, ...p }) => (
              <li className="flex flex-col bg-ivory p-8" key={p.href}>
                <Icon aria-hidden className="mb-6 size-6 text-bronze-700" />
                <h2 className="font-heading text-2xl font-semibold">{p.title}</h2>
                <p className="mb-8 mt-3 text-muted">{p.body}</p>
                <ButtonLink className="mt-auto self-start" href={p.href} variant="secondary">{p.cta}</ButtonLink>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      {samples ? (
        <section className="section-y bg-white">
          <Container className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-4">Specifiers & builders</p>
              <h2 className="text-3xl md:text-4xl">Material samples, take-offs and coordinated delivery</h2>
              <p className="mt-4 text-muted">
                Review finishes with physical sample boards, send drawings or BOQs for itemised package pricing, and schedule site deliveries around your programme.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/trade/apply">Open a trade account</ButtonLink>
                <ButtonLink href="/subcontracting" variant="secondary">Send a tender package</ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-7">
              <Img aspect="aspect-[3/2]" media={samples} sizes="(min-width: 1024px) 55vw, 100vw" />
            </div>
          </Container>
        </section>
      ) : null}
    </>
  )
}
