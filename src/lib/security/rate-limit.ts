import type { Payload } from 'payload'

import { execute, sql } from '@/lib/db/sql'

/**
 * Postgres-backed fixed-window rate limiter. A single atomic upsert per hit,
 * so it works across serverless instances without Redis.
 */
export async function rateLimit(
  payload: Payload,
  args: { key: string; limit: number; windowSeconds: number },
): Promise<{ ok: boolean; remaining: number; resetAt: Date }> {
  const now = new Date()
  const resetAt = new Date(now.getTime() + args.windowSeconds * 1000)
  const rows = await execute<{ count: number; reset_at: string }>(
    payload,
    sql`INSERT INTO rate_limits (key, count, reset_at, updated_at, created_at)
        VALUES (${args.key}, 1, ${resetAt.toISOString()}, now(), now())
        ON CONFLICT (key) DO UPDATE SET
          count = CASE WHEN rate_limits.reset_at < now() THEN 1 ELSE rate_limits.count + 1 END,
          reset_at = CASE WHEN rate_limits.reset_at < now() THEN EXCLUDED.reset_at ELSE rate_limits.reset_at END,
          updated_at = now()
        RETURNING count, reset_at`,
  )
  const count = Number(rows[0]?.count ?? 1)
  return { ok: count <= args.limit, remaining: Math.max(0, args.limit - count), resetAt: new Date(rows[0]?.reset_at ?? resetAt) }
}

/** Remove expired buckets (called by the maintenance cron). */
export async function pruneRateLimits(payload: Payload) {
  await execute(payload, sql`DELETE FROM rate_limits WHERE reset_at < now() - interval '1 day'`)
}
