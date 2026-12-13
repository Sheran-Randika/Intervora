import type { CollectionAfterReadHook } from 'payload'

/**
 * Payload prefixes upload URLs with `serverURL`. Files served by this app are
 * returned as root-relative paths instead, so they work on any host/port
 * (preview deployments, Docker, localhost) and satisfy `next/image`'s
 * `localPatterns`. Absolute URLs from external storage (S3_PUBLIC_URL / CDN)
 * are left untouched. Consumers that need an absolute URL (OG tags, emails)
 * prefix NEXT_PUBLIC_SERVER_URL themselves.
 */
export function toRelativeFileUrl(url: unknown): unknown {
  if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) return url
  try {
    const parsed = new URL(url)
    if (parsed.pathname.startsWith('/api/')) {
      const site = process.env.NEXT_PUBLIC_SERVER_URL
      const sameSite = !site || parsed.origin === new URL(site).origin || ['localhost', '127.0.0.1'].includes(parsed.hostname)
      if (sameSite) return `${parsed.pathname}${parsed.search}`
    }
  } catch {
    /* leave as-is */
  }
  return url
}

/** Typed convenience for data mappers: string in, relative string out; nullish → null. */
export function fileUrl(url: string | null | undefined): string | null {
  return url ? (toRelativeFileUrl(url) as string) : null
}

export const relativeFileUrls: CollectionAfterReadHook = ({ doc }) => {
  if (!doc || typeof doc !== 'object') return doc
  doc.url = toRelativeFileUrl(doc.url)
  if ('thumbnailURL' in doc) doc.thumbnailURL = toRelativeFileUrl(doc.thumbnailURL)
  if (doc.sizes && typeof doc.sizes === 'object') {
    for (const size of Object.values(doc.sizes as Record<string, { url?: unknown } | null>)) {
      if (size && typeof size === 'object') size.url = toRelativeFileUrl(size.url)
    }
  }
  return doc
}
