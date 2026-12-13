import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { PageHeader } from '@/components/layout/PageHeader'
import { getPageBySlug } from '@/lib/data/content'
import { isDraftMode } from '@/lib/data/payload'
import { buildMetadata } from '@/lib/seo'

/**
 * CMS pages: About, legal pages (privacy, terms, delivery, refunds) and any
 * other page editors create. Static routes always take precedence.
 */
type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = await getPageBySlug(slug)
  if (!page) return {}
  return buildMetadata({ meta: page.meta, title: page.title, path: `/${slug}` })
}

export default async function CmsPage({ params }: Props) {
  const { slug } = await params
  const page = await getPageBySlug(slug, await isDraftMode())
  if (!page) notFound()
  const startsWithHero = page.layout?.[0]?.blockType === 'hero'
  return (
    <>
      {startsWithHero ? null : <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: page.title }]} title={page.title} />}
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
