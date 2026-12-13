import 'server-only'

import { headers } from 'next/headers'
import type { Payload } from 'payload'

import { rateLimit } from '@/lib/security/rate-limit'

export type ActionResult<T = undefined> =
  | { ok: true; data: T; message?: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> }

export const HONEYPOT_FIELD = 'website_url'
export const STARTED_FIELD = '_started'

export async function clientIp(): Promise<string> {
  const h = await headers()
  return (h.get('x-forwarded-for')?.split(',')[0] || h.get('x-real-ip') || 'unknown').trim()
}

async function verifyTurnstile(token: string | null, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return true
  if (!token) return false
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    })
    const body = (await res.json()) as { success?: boolean }
    return Boolean(body.success)
  } catch {
    return false
  }
}

/**
 * Anti-abuse gate for public forms: honeypot, minimum fill time, per-IP rate
 * limit (Postgres) and optional Cloudflare Turnstile.
 */
export async function guardSubmission(
  payload: Payload,
  form: { honeypot?: unknown; startedAt?: unknown; turnstileToken?: unknown },
  opts: { action: string; limit?: number; windowSeconds?: number; minFillMs?: number },
): Promise<{ ok: true; ip: string } | { ok: false; error: string; silent?: boolean }> {
  const ip = await clientIp()
  if (typeof form.honeypot === 'string' && form.honeypot.length > 0) return { ok: false, error: 'Submission rejected.', silent: true }

  const started = Number(form.startedAt)
  if (Number.isFinite(started) && started > 0 && Date.now() - started < (opts.minFillMs ?? 2500)) {
    return { ok: false, error: 'That was quick! Please check the form and submit again.' }
  }

  const limit = await rateLimit(payload, { key: `${opts.action}:${ip}`, limit: opts.limit ?? 5, windowSeconds: opts.windowSeconds ?? 600 })
  if (!limit.ok) return { ok: false, error: 'Too many submissions. Please wait a few minutes and try again, or contact us by phone.' }

  if (!(await verifyTurnstile(typeof form.turnstileToken === 'string' ? form.turnstileToken : null, ip))) {
    return { ok: false, error: 'Spam check failed. Please try again.' }
  }
  return { ok: true, ip }
}
