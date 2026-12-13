import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

/**
 * Cache invalidation for statically rendered public pages.
 * `context.disableRevalidate` lets seed scripts and migrations skip it.
 */
function safeRevalidate(fn: () => void) {
  try {
    fn()
  } catch {
    // Outside a Next.js request context (seed scripts, CLI) there is nothing to revalidate.
  }
}

export function revalidateCollection(tag: string, pathFor?: (doc: Record<string, unknown>) => string | null) {
  const afterChange: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
    if (req.context?.disableRevalidate) return doc
    safeRevalidate(() => {
      revalidateTag(tag, 'max')
      revalidateTag('search', 'max')
      revalidateTag('sitemap', 'max')
      const path = pathFor?.(doc)
      if (path) revalidatePath(path)
      const previousPath = previousDoc ? pathFor?.(previousDoc) : null
      if (previousPath && previousPath !== path) revalidatePath(previousPath)
    })
    return doc
  }
  const afterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
    if (req.context?.disableRevalidate) return doc
    safeRevalidate(() => {
      revalidateTag(tag, 'max')
      const path = pathFor?.(doc)
      if (path) revalidatePath(path)
    })
    return doc
  }
  return { afterChange: [afterChange], afterDelete: [afterDelete] }
}

export function revalidateGlobal(tag: string): GlobalAfterChangeHook {
  return ({ doc, req }) => {
    if (req.context?.disableRevalidate) return doc
    safeRevalidate(() => {
      revalidateTag(tag, 'max')
      revalidateTag('layout', 'max')
    })
    return doc
  }
}
