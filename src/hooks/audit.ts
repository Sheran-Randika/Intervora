import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

/**
 * Writes an audit-log entry when any of `fields` changes.
 * Only field names and old/new values of the tracked fields are stored – never
 * passwords, tokens or document contents.
 */
export function auditFields(collection: string, fields: string[]): CollectionAfterChangeHook {
  return async ({ doc, previousDoc, operation, req }) => {
    if (req.context?.skipAudit) return doc
    const changes: Record<string, { from: unknown; to: unknown }> = {}
    for (const f of fields) {
      const before = previousDoc?.[f]
      const after = doc?.[f]
      if (operation === 'create' || JSON.stringify(before) !== JSON.stringify(after)) {
        changes[f] = { from: operation === 'create' ? null : (before ?? null), to: after ?? null }
      }
    }
    if (Object.keys(changes).length === 0) return doc
    try {
      await req.payload.create({
        collection: 'audit-logs',
        data: {
          action: operation,
          collectionSlug: collection,
          documentId: String(doc.id),
          actorCollection: req.user?.collection ?? 'system',
          actorId: req.user ? String(req.user.id) : null,
          actorEmail: (req.user as { email?: string } | null)?.email ?? null,
          changes,
        },
        req,
        overrideAccess: true,
        context: { skipAudit: true },
      })
    } catch (err) {
      req.payload.logger.error({ err, msg: `Audit log failed for ${collection}:${doc.id}` })
    }
    return doc
  }
}

export function auditDelete(collection: string): CollectionAfterDeleteHook {
  return async ({ doc, req }) => {
    try {
      await req.payload.create({
        collection: 'audit-logs',
        data: {
          action: 'delete',
          collectionSlug: collection,
          documentId: String(doc.id),
          actorCollection: req.user?.collection ?? 'system',
          actorId: req.user ? String(req.user.id) : null,
          actorEmail: (req.user as { email?: string } | null)?.email ?? null,
          changes: {},
        },
        req,
        overrideAccess: true,
        context: { skipAudit: true },
      })
    } catch (err) {
      req.payload.logger.error({ err, msg: `Audit log failed for delete ${collection}:${doc.id}` })
    }
    return doc
  }
}

/** Generates a reference on create if missing. */
export function assignReference(field: string, generate: () => string) {
  return ({ data, operation }: { data?: Record<string, unknown>; operation: string }) => {
    if (operation === 'create' && data && !data[field]) data[field] = generate()
    return data
  }
}
