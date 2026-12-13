import { unstable_cache } from 'next/cache'

import { getPayloadClient } from '@/lib/data/payload'
import type { Redirect } from '@/payload-types'

const PREFIX: Record<string, string> = { pages: '/', posts: '/blog/', services: '/services/', projects: '/projects/', products: '/products/' }

/** CMS-managed redirects as a small JSON map for the proxy (cached, invalidated on change). */
const getRedirectMap = unstable_cache(
  async () => {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({ collection: 'redirects', limit: 1000, depth: 1, overrideAccess: true })
    const map: Record<string, { to: string; status: 301 | 302 }> = {}
    for (const r of docs as (Redirect & { type?: string })[]) {
      let to: string | null = null
      if (r.to?.type === 'custom' && r.to.url) to = r.to.url
      if (r.to?.type === 'reference' && r.to.reference && typeof r.to.reference.value === 'object') {
        const slug = (r.to.reference.value as { slug?: string }).slug
        if (slug) to = `${PREFIX[r.to.reference.relationTo] ?? '/'}${slug}`
      }
      const from = r.from.trim().replace(/\/+$/, '') || '/'
      if (to && from.startsWith('/') && from !== to) map[from] = { to, status: r.type === '302' ? 302 : 301 }
    }
    return map
  },
  ['redirect-map'],
  { tags: ['redirects'], revalidate: 300 },
)

export async function GET() {
  return Response.json(await getRedirectMap(), { headers: { 'Cache-Control': 'public, max-age=60' } })
}
