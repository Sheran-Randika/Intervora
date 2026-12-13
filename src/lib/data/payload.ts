import 'server-only'

import config from '@payload-config'
import { headers } from 'next/headers'
import { draftMode } from 'next/headers'
import { getPayload, type Payload } from 'payload'
import { cache } from 'react'

import type { Customer, User } from '@/payload-types'

export const getPayloadClient = cache(async (): Promise<Payload> => getPayload({ config }))

/** The authenticated principal for this request (customer or staff), or null. */
export const getAuth = cache(async (): Promise<{ user: (Customer & { collection: 'customers' }) | (User & { collection: 'users' }) | null }> => {
  const payload = await getPayloadClient()
  const { user } = await payload.auth({ headers: await headers() })
  return { user: (user as never) ?? null }
})

export async function getCustomer(): Promise<(Customer & { collection: 'customers' }) | null> {
  const { user } = await getAuth()
  return user && user.collection === 'customers' ? (user as Customer & { collection: 'customers' }) : null
}

export async function isDraftMode(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled
  } catch {
    return false
  }
}
