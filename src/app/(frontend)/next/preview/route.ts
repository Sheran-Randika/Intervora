import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

import { isStaff } from '@/access/roles'
import { getPayloadClient } from '@/lib/data/payload'

const PATHS: Record<string, (slug: string) => string> = {
  pages: (s) => (s === 'home' ? '/' : `/${s}`),
  services: (s) => `/services/${s}`,
  projects: (s) => `/projects/${s}`,
  posts: (s) => `/blog/${s}`,
  products: (s) => `/products/${s}`,
  homepage: () => '/',
}

/** Enables Next.js draft mode for signed-in staff only (admin session cookie). */
export async function GET(request: Request) {
  const url = new URL(request.url)
  const collection = url.searchParams.get('collection') ?? ''
  const slug = (url.searchParams.get('slug') ?? '').replace(/[^a-z0-9-]/gi, '')
  const pathFor = PATHS[collection]
  if (!pathFor) return new Response('Unknown collection', { status: 400 })

  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: request.headers })
  if (!isStaff(user)) return new Response('Sign in to the admin to preview drafts.', { status: 401 })

  ;(await draftMode()).enable()
  redirect(pathFor(slug))
}
