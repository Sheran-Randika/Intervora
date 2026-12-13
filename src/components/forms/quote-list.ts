'use client'

/** "Add to quotation" list, kept client-side until the quote wizard is submitted. */
export type QuoteListItem = { productId: number; variantId?: number; title: string; variantTitle?: string; quantity?: string }

const KEY = 'quote-list'
export const QUOTE_LIST_EVENT = 'quote-list:updated'

export function readQuoteList(): QuoteListItem[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v.slice(0, 50) : []
  } catch {
    return []
  }
}

export function writeQuoteList(items: QuoteListItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items.slice(0, 50)))
  window.dispatchEvent(new Event(QUOTE_LIST_EVENT))
}

export function addToQuoteList(item: QuoteListItem) {
  const list = readQuoteList().filter((i) => !(i.productId === item.productId && i.variantId === item.variantId))
  writeQuoteList([...list, item])
}

export function clearQuoteList() {
  writeQuoteList([])
}
