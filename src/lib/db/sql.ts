import type { PostgresAdapter } from '@payloadcms/db-postgres'
import type { Payload, PayloadRequest } from 'payload'

import { sql, type SQL } from '@payloadcms/db-postgres/drizzle'

export { sql }

/**
 * Returns the Drizzle executor bound to the request's open Payload transaction
 * (so raw SQL participates in the same commit/rollback), or the pool otherwise.
 */
export async function dbFor(payload: Payload, req?: Partial<PayloadRequest>) {
  const adapter = payload.db as unknown as PostgresAdapter
  const txId = req?.transactionID ? await req.transactionID : undefined
  const session = txId !== undefined ? adapter.sessions?.[String(txId)] : undefined
  return session?.db ?? adapter.drizzle
}

export async function execute<T = Record<string, unknown>>(
  payload: Payload,
  query: SQL,
  req?: Partial<PayloadRequest>,
): Promise<T[]> {
  const db = await dbFor(payload, req)
  const result = (await db.execute(query)) as unknown as { rows: T[] }
  return result.rows
}
