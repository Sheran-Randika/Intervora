import type { Payload } from 'payload'
import { rm } from 'node:fs/promises'
import path from 'node:path'

import { revalidateToken } from '@/lib/security/revalidate-token'

/**
 * Scripts run outside Next.js, so they cannot revalidate from Payload hooks.
 * Drops the on-disk data caches of local `next dev`/`next start` and asks a
 * running app (NEXT_PUBLIC_SERVER_URL) to flush its in-memory caches.
 */
export async function flushSiteCache(payload: Payload) {
  for (const dir of ['.next/cache/fetch-cache', '.next/dev/cache/fetch-cache', '.next/cache/images', '.next/dev/cache/images']) {
    await rm(path.resolve(process.cwd(), dir), { recursive: true, force: true }).catch(() => undefined)
  }
  const base = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  const token = revalidateToken()
  if (!token) return
  try {
    const res = await fetch(`${base}/next/revalidate`, { method: 'POST', headers: { authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(10_000) })
    payload.logger.info(res.ok ? `Site caches refreshed at ${base}.` : `Cache refresh returned ${res.status}; restart the app to see new content.`)
  } catch {
    payload.logger.info('App not running – caches will be fresh on next start.')
  }
}
