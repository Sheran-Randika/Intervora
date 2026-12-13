import type { PayloadHandler } from 'payload'

import { execute, sql } from '@/lib/db/sql'

/** Liveness/readiness probe for load balancers and Docker. Reveals nothing sensitive. */
export const health: PayloadHandler = async (req) => {
  try {
    await execute(req.payload, sql`select 1`)
    return Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return Response.json({ ok: false }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
}
