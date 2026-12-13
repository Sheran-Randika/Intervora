import type { PayloadHandler } from 'payload'

import { timingSafeEqual } from 'node:crypto'

import { releaseExpiredReservations } from '@/lib/inventory/server'
import { retryDueNotifications } from '@/lib/notifications/server'
import { pruneRateLimits } from '@/lib/security/rate-limit'

function authorised(header: string | null): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret || !header) return false
  const expected = Buffer.from(`Bearer ${secret}`)
  const received = Buffer.from(header)
  return expected.length === received.length && timingSafeEqual(expected, received)
}

/**
 * Scheduled maintenance (Vercel Cron / any scheduler, every 10–15 minutes):
 * releases expired stock reservations, retries failed emails, prunes rate limits.
 * Requires `Authorization: Bearer $CRON_SECRET`.
 */
export const cronMaintenance: PayloadHandler = async (req) => {
  if (!authorised(req.headers.get('authorization'))) return Response.json({ error: 'Unauthorised' }, { status: 401 })
  const reservations = await releaseExpiredReservations(req)
  const emails = await retryDueNotifications(req)
  await pruneRateLimits(req.payload)
  return Response.json({ ok: true, cancelledOrders: reservations.cancelled, emailsRetried: emails })
}
