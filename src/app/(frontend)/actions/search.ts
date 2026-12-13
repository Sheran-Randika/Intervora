'use server'

import { searchSite, type SearchHit } from '@/lib/data/search'

/** Instant search suggestions for the header dialog (published content only). */
export async function searchAction(query: unknown): Promise<SearchHit[]> {
  if (typeof query !== 'string') return []
  return searchSite(query, { limit: 20 })
}
