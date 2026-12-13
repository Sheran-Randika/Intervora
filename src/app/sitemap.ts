import type { MetadataRoute } from 'next'

import { getPayloadClient } from '@/lib/data/payload'

const base = () => process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

const STATIC = ['/', '/products', '/services', '/projects', '/inspiration', '/blog', '/contractors', '/contractors/apply', '/subcontracting', '/trade', '/request-quote', '/book-site-inspection', '/calculators', '/calculators/ceiling', '/calculators/ceiling-tiles', '/calculators/wall-panels', '/calculators/partitions', '/contact']

export const revalidate = 3600

/** Published, public documents only. Account, cart, checkout and search are excluded. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayloadClient()
  const published = { _status: { equals: 'published' } } as const
  const q = { limit: 5000, depth: 0, overrideAccess: false, draft: false, select: { slug: true, updatedAt: true } } as const
  const [pages, products, categories, services, projects, posts] = await Promise.all([
    payload.find({ collection: 'pages', where: published, ...q }),
    payload.find({ collection: 'products', where: published, ...q }),
    payload.find({ collection: 'categories', ...q }),
    payload.find({ collection: 'services', where: published, ...q }),
    payload.find({ collection: 'projects', where: published, ...q }),
    payload.find({ collection: 'posts', where: published, ...q }),
  ])
  const entry = (path: string, lastModified?: string | null): MetadataRoute.Sitemap[number] => ({ url: `${base()}${path}`, lastModified: lastModified ? new Date(lastModified) : undefined })
  return [
    ...STATIC.map((p) => entry(p)),
    ...pages.docs.filter((d) => d.slug && d.slug !== 'home').map((d) => entry(`/${d.slug}`, d.updatedAt)),
    ...categories.docs.map((d) => entry(`/products/category/${d.slug}`, d.updatedAt)),
    ...products.docs.map((d) => entry(`/products/${d.slug}`, d.updatedAt)),
    ...services.docs.map((d) => entry(`/services/${d.slug}`, d.updatedAt)),
    ...projects.docs.map((d) => entry(`/projects/${d.slug}`, d.updatedAt)),
    ...posts.docs.map((d) => entry(`/blog/${d.slug}`, d.updatedAt)),
  ]
}
