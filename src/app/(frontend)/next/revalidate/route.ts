import { revalidatePath, revalidateTag } from 'next/cache'

import { isValidRevalidateToken } from '@/lib/security/revalidate-token'

const TAGS = [
  'layout', 'pages', 'posts', 'products', 'projects', 'services', 'categories', 'redirects', 'search', 'sitemap',
  'site-settings', 'header', 'footer', 'homepage', 'contact-settings', 'social-links', 'theme-settings',
  'seo-settings', 'business-settings', 'payment-settings', 'delivery-settings', 'notification-settings',
]

/**
 * Flushes every CMS data cache immediately. Used after bulk imports/seeding,
 * which run outside Next.js and so cannot revalidate from Payload hooks.
 * POST with `Authorization: Bearer <revalidateToken()>`.
 */
export async function POST(request: Request) {
  if (!isValidRevalidateToken(request.headers.get('authorization'))) {
    return Response.json({ error: 'Unauthorised' }, { status: 401 })
  }
  for (const tag of TAGS) revalidateTag(tag, { expire: 0 })
  revalidatePath('/', 'layout')
  return Response.json({ ok: true, tags: TAGS.length })
}
