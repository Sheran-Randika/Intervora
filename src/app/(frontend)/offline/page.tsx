import type { Metadata } from 'next'
import { WifiOff } from 'lucide-react'

import { RetryButton } from '@/components/layout/Pwa'
import { Container } from '@/components/ui'
import { getLayoutData } from '@/lib/data/site'
import { formatSriLankanPhone } from '@/lib/localisation/sri-lanka'

/**
 * Shown by the service worker when a page is requested without a network
 * connection. Prerendered so it can be cached at install time.
 */
export const dynamic = 'force-static'

export const metadata: Metadata = { title: 'You are offline', robots: { index: false, follow: false } }

export default async function OfflinePage() {
  const { contact } = await getLayoutData()
  return (
    <section className="section-y">
      <Container>
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <span className="inline-flex size-16 items-center justify-center bg-sand-200">
          <WifiOff aria-hidden className="size-7 text-bronze-700" />
        </span>
        <p className="eyebrow mt-8">No connection</p>
        <h1 className="mt-3 text-4xl">You are offline</h1>
        <p className="mt-4 text-muted">
          This page needs an internet connection. Check your mobile data or Wi-Fi and try again – your cart is saved and will be waiting for you.
        </p>
        <div className="mt-8">
          <RetryButton />
        </div>
        {contact.phone ? (
          <p className="mt-10 text-sm text-muted">
            Need help now? Call{' '}
            <a className="link-underline font-medium text-charcoal" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
              {formatSriLankanPhone(contact.phone)}
            </a>
          </p>
        ) : null}
        </div>
      </Container>
    </section>
  )
}
