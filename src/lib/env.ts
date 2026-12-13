import { z } from 'zod'

/**
 * Server environment validation. Required variables fail fast at boot;
 * optional integrations are reported as disabled instead of being simulated.
 */
const bool = z
  .string()
  .optional()
  .transform((v) => v === 'true' || v === '1')

/** Empty strings in .env files mean "not set". */
const blankToUndefined = (env: NodeJS.ProcessEnv) =>
  Object.fromEntries(Object.entries(env).map(([k, v]) => [k, typeof v === 'string' && v.trim() === '' ? undefined : v]))

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  DATABASE_POOL_MAX: z.coerce.number().int().positive().optional(),
  PAYLOAD_SECRET: z.string().min(32, 'PAYLOAD_SECRET must be at least 32 characters'),
  NEXT_PUBLIC_SERVER_URL: z.string().url().default('http://localhost:3000'),

  S3_BUCKET: z.string().optional(),
  S3_REGION: z.string().optional(),
  S3_ENDPOINT: z.string().optional(),
  S3_ACCESS_KEY_ID: z.string().optional(),
  S3_SECRET_ACCESS_KEY: z.string().optional(),
  S3_PUBLIC_URL: z.string().optional(),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
  CLOUDINARY_FOLDER: z.string().optional(),

  EMAIL_FROM: z.string().optional(),
  EMAIL_FROM_NAME: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),

  PAYHERE_MERCHANT_ID: z.string().optional(),
  PAYHERE_MERCHANT_SECRET: z.string().optional(),
  PAYHERE_SANDBOX: bool,

  TURNSTILE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().optional(),
  CRON_SECRET: z.string().optional(),
  PREVIEW_SECRET: z.string().optional(),
  ORDER_LINK_SECRET: z.string().optional(),
  INVENTORY_RESERVATION_MINUTES: z.coerce.number().int().positive().default(60),
})

export type Env = z.infer<typeof schema>

let cached: Env | null = null

export function env(): Env {
  if (cached) return cached
  const parsed = schema.safeParse(blankToUndefined(process.env))
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`).join('\n')
    throw new Error(`Invalid environment configuration:\n${issues}`)
  }
  if (parsed.data.NODE_ENV === 'production' && !parsed.data.S3_BUCKET && !parsed.data.CLOUDINARY_CLOUD_NAME) {
    console.warn('[env] Neither CLOUDINARY_* nor S3_* storage is set – uploads will be written to the local filesystem, which is not durable on serverless hosts.')
  }
  cached = parsed.data
  return cached
}

export const integrations = {
  s3: () => Boolean(env().S3_BUCKET && env().S3_ACCESS_KEY_ID && env().S3_SECRET_ACCESS_KEY),
  resend: () => Boolean(env().RESEND_API_KEY),
  smtp: () => Boolean(env().SMTP_HOST),
  payhere: () => Boolean(env().PAYHERE_MERCHANT_ID && env().PAYHERE_MERCHANT_SECRET),
  turnstile: () => Boolean(env().TURNSTILE_SECRET_KEY),
}

/** Secret used to sign guest order access links. Falls back to a derivation of PAYLOAD_SECRET. */
export function orderLinkSecret(): string {
  return env().ORDER_LINK_SECRET || `order-link:${env().PAYLOAD_SECRET}`
}
