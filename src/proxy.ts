import { NextResponse, type NextRequest } from 'next/server'

/**
 * CMS-managed redirects (Settings → Redirects). The map is fetched from an
 * internal cached route and held in memory for a minute, so normal requests
 * do not touch the database.
 */
type RedirectMap = Record<string, { to: string; status: 301 | 302 }>
let cache: { at: number; map: RedirectMap } | null = null

async function redirectMap(origin: string): Promise<RedirectMap> {
  if (cache && Date.now() - cache.at < 60_000) return cache.map
  try {
    const res = await fetch(`${origin}/next/redirects`, { headers: { 'x-internal': 'redirects' } })
    const map = res.ok ? ((await res.json()) as RedirectMap) : {}
    cache = { at: Date.now(), map }
    return map
  } catch {
    return cache?.map ?? {}
  }
}

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.replace(/\/+$/, '') || '/'
  const map = await redirectMap(request.nextUrl.origin)
  const hit = map[path]
  if (!hit) return NextResponse.next()
  const target = hit.to.startsWith('http') ? hit.to : new URL(hit.to, request.nextUrl.origin).toString()
  return NextResponse.redirect(target, hit.status)
}

export const config = {
  // Public pages only: skip admin, API, Next internals, static files and the map itself.
  matcher: ['/((?!admin|api|next/|_next/|favicon|robots.txt|sitemap.xml|.*\\.[a-z0-9]+$).*)'],
}
