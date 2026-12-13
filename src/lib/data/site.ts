import 'server-only'

import { unstable_cache } from 'next/cache'
import type { GlobalSlug } from 'payload'

import type { Config } from '@/payload-types'
import { getPayloadClient } from './payload'
import { fileUrl } from '@/hooks/relative-media-url'

type Globals = Config['globals']

/** Cached global reader – invalidated by `revalidateGlobal` hooks via tags. */
export function getGlobal<S extends keyof Globals & GlobalSlug>(slug: S, depth = 1): Promise<Globals[S]> {
  return unstable_cache(
    async () => {
      const payload = await getPayloadClient()
      return (await payload.findGlobal({ slug, depth, draft: false, overrideAccess: false })) as Globals[S]
    },
    ['global', slug, String(depth)],
    { tags: [slug, 'layout'], revalidate: 3600 },
  )()
}

export async function getLayoutData() {
  const [site, header, footer, contact, social] = await Promise.all([
    getGlobal('site-settings'),
    getGlobal('header', 0),
    getGlobal('footer', 0),
    getGlobal('contact-settings', 0),
    getGlobal('social-links', 0),
  ])
  return { site, header, footer, contact, social }
}

export type NavCategory = { id: number; title: string; slug: string; image?: { url: string; alt: string } | null; children: { id: number; title: string; slug: string }[] }

/** Top-level product categories with their children for the mega menu. */
export const getMenuCategories = unstable_cache(
  async (): Promise<NavCategory[]> => {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'categories',
      limit: 300,
      depth: 1,
      sort: 'sortOrder',
      where: { and: [{ showInMegaMenu: { equals: true } }, { kind: { not_equals: 'services' } }] },
      overrideAccess: false,
    })
    const top = docs.filter((c) => !c.parent)
    return top.map((c) => ({
      id: c.id,
      title: c.title,
      slug: c.slug ?? '',
      image: c.image && typeof c.image === 'object' && c.image.url ? { url: fileUrl(c.image.sizes?.card?.url ?? c.image.url)!, alt: c.image.alt } : null,
      children: docs
        .filter((d) => (typeof d.parent === 'object' ? d.parent?.id : d.parent) === c.id)
        .map((d) => ({ id: d.id, title: d.title, slug: d.slug ?? '' })),
    }))
  },
  ['menu-categories'],
  { tags: ['categories'], revalidate: 3600 },
)

export type NavService = { id: number; title: string; slug: string; summary: string; image?: { url: string; alt: string } | null }

export const getMenuServices = unstable_cache(
  async (): Promise<NavService[]> => {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'services',
      limit: 30,
      depth: 1,
      sort: 'sortOrder',
      draft: false,
      overrideAccess: false,
      select: { title: true, slug: true, summary: true, heroImage: true },
    })
    return docs.map((s) => ({
      id: s.id,
      title: s.title,
      slug: s.slug ?? '',
      summary: s.summary,
      image: s.heroImage && typeof s.heroImage === 'object' && s.heroImage.url ? { url: fileUrl(s.heroImage.sizes?.card?.url ?? s.heroImage.url)!, alt: s.heroImage.alt } : null,
    }))
  },
  ['menu-services'],
  { tags: ['services'], revalidate: 3600 },
)

/** Lookup a named editorial media asset by filename prefix, returning null when absent. */
export function getMediaByPrefix(prefix: string) {
  return unstable_cache(
    async () => {
      const payload = await getPayloadClient()
      const { docs } = await payload.find({
        collection: 'media',
        where: { filename: { like: prefix } },
        limit: 1,
        depth: 0,
        overrideAccess: false,
      })
      return docs[0] ?? null
    },
    ['media-prefix', prefix],
    { tags: ['layout'], revalidate: 3600 },
  )()
}
