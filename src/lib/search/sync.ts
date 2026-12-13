import type { BeforeSync } from '@payloadcms/plugin-search/types'

const BASE: Record<string, string> = {
  products: '/products/',
  services: '/services/',
  projects: '/projects/',
  posts: '/blog/',
}

type Doc = Record<string, any>

function imageUrl(value: unknown): string | undefined {
  if (!value || typeof value !== 'object') return undefined
  const m = value as { sizes?: { card?: { url?: string } }; url?: string }
  return m.sizes?.card?.url ?? m.url ?? undefined
}

/**
 * Enriches search index rows. Only published documents are synced (the plugin
 * deletes drafts from the index), so nothing private reaches public search.
 */
export const searchBeforeSync: BeforeSync = async ({ originalDoc, searchDoc, payload, collectionSlug }) => {
  const d = originalDoc as Doc
  const excerpt: string = d.shortDescription ?? d.summary ?? d.excerpt ?? ''
  let image: unknown = Array.isArray(d.images) ? d.images[0] : (d.heroImage ?? d.coverImage)
  if (typeof image === 'number') {
    image = await payload.findByID({ collection: 'media', id: image, depth: 0 }).catch(() => undefined)
  }
  const keywords = [d.sku, d.material, d.finish, d.colour, d.type].filter(Boolean).join(' ')
  return {
    ...searchDoc,
    slug: d.slug,
    excerpt: String(excerpt).slice(0, 300),
    url: `${BASE[collectionSlug] ?? '/'}${d.slug}`,
    imageUrl: imageUrl(image),
    kind: collectionSlug === 'posts' && d.type === 'guide' ? 'guides' : collectionSlug,
    keywords,
  }
}
