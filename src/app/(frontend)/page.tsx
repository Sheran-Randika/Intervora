import type { Metadata } from 'next'

import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { ButtonLink, Container } from '@/components/ui'
import { getPayloadClient, isDraftMode } from '@/lib/data/payload'
import { getGlobal } from '@/lib/data/site'
import { buildMetadata } from '@/lib/seo'
import type { Homepage } from '@/payload-types'

export async function generateMetadata(): Promise<Metadata> {
  const [home, site] = await Promise.all([getGlobal('homepage', 1), getGlobal('site-settings', 0)])
  return {
    ...buildMetadata({ meta: (home as Homepage & { meta?: never }).meta, title: site.companyName ?? 'Interior solutions', description: site.tagline, path: '/' }),
    title: { absolute: (home as { meta?: { title?: string } }).meta?.title || [site.companyName, site.tagline].filter(Boolean).join(' – ') },
  }
}

export default async function HomePage() {
  const draft = await isDraftMode()
  const home = draft
    ? ((await (await getPayloadClient()).findGlobal({ slug: 'homepage', depth: 2, draft: true, overrideAccess: true })) as Homepage)
    : await getGlobal('homepage', 2)

  if (home.layout?.length) return <RenderBlocks blocks={home.layout} />

  // Shown only until the homepage is built in the CMS (or the demo seed is run).
  const site = await getGlobal('site-settings', 0)
  return (
    <section className="flex min-h-[70svh] items-end bg-charcoal text-ivory">
      <Container className="pb-20 pt-32">
        <p className="eyebrow mb-5 text-bronze">{site.companyName}</p>
        <h1 className="text-display max-w-4xl text-ivory">Premium Interior Solutions, Designed and Delivered.</h1>
        <p className="mt-6 max-w-2xl text-lg text-sand">
          Ceilings, wall panels, glass and aluminium, partitions and commercial interiors – material supply and professional installation.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/products" size="lg" variant="inverse">Explore products</ButtonLink>
          <ButtonLink href="/request-quote" size="lg" variant="outline-inverse">Get a free quote</ButtonLink>
        </div>
      </Container>
    </section>
  )
}
