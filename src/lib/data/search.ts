import 'server-only'

import { execute, sql } from '@/lib/db/sql'
import { getPayloadClient } from './payload'
import { fileUrl } from '@/hooks/relative-media-url'

export type SearchHit = { id: number; title: string; excerpt: string | null; url: string; imageUrl: string | null; kind: string }

export const SEARCH_GROUPS: Record<string, string> = {
  products: 'Products',
  services: 'Services',
  projects: 'Projects',
  posts: 'Articles',
  guides: 'Installation guides',
}

/**
 * PostgreSQL search over the published-only search index.
 * Uses pg_trgm similarity for typo tolerance when the extension is installed
 * (see migration), falling back to ILIKE matching otherwise.
 */
export async function searchSite(query: string, opts: { limit?: number; kind?: string; locale?: 'en' | 'si' | 'ta' } = {}): Promise<SearchHit[]> {
  const q = query.trim().slice(0, 80)
  if (q.length < 2) return []
  const payload = await getPayloadClient()
  const limit = Math.min(opts.limit ?? 30, 60)
  const like = `%${q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`
  const locale = opts.locale ?? 'en'
  const kindFilter = opts.kind ? sql`AND s.kind = ${opts.kind}` : sql``

  const fix = (rows: SearchHit[]) => rows.map((r) => ({ ...r, imageUrl: fileUrl(r.imageUrl) }))
  try {
    return fix(await execute<SearchHit>(
      payload,
      sql`SELECT s.id, l.title, s.excerpt, s.url, s.image_url AS "imageUrl", s.kind
          FROM search s
          JOIN search_locales l ON l._parent_id = s.id AND l._locale = ${locale}
          WHERE (l.title ILIKE ${like} OR s.excerpt ILIKE ${like} OR s.keywords ILIKE ${like}
                 OR word_similarity(${q}, l.title) > 0.35) ${kindFilter}
          ORDER BY (l.title ILIKE ${like}) DESC, word_similarity(${q}, l.title) DESC, s.priority ASC NULLS LAST
          LIMIT ${limit}`,
    ))
  } catch {
    return fix(await execute<SearchHit>(
      payload,
      sql`SELECT s.id, l.title, s.excerpt, s.url, s.image_url AS "imageUrl", s.kind
          FROM search s
          JOIN search_locales l ON l._parent_id = s.id AND l._locale = ${locale}
          WHERE (l.title ILIKE ${like} OR s.excerpt ILIKE ${like} OR s.keywords ILIKE ${like}) ${kindFilter}
          ORDER BY (l.title ILIKE ${like}) DESC, s.priority ASC NULLS LAST
          LIMIT ${limit}`,
    ))
  }
}
