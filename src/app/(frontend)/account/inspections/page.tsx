import type { Metadata } from 'next'
import Link from 'next/link'

import { Badge } from '@/components/ui'
import { findOwn } from '@/lib/data/account'
import { districtLabel } from '@/lib/localisation/sri-lanka'
import { formatDate, formatDateTime } from '@/lib/utils/time'
import type { SiteInspection } from '@/payload-types'

export const metadata: Metadata = { title: 'Site inspections' }

const STATUS: Record<string, { label: string; tone: 'neutral' | 'accent' | 'success' | 'warning' }> = {
  requested: { label: 'Requested – awaiting confirmation', tone: 'warning' },
  confirmed: { label: 'Confirmed', tone: 'success' },
  rescheduled: { label: 'Rescheduled', tone: 'accent' },
  completed: { label: 'Completed', tone: 'neutral' },
  cancelled: { label: 'Cancelled', tone: 'neutral' },
}

export default async function InspectionsPage() {
  const { docs } = await findOwn<SiteInspection>('site-inspections', { limit: 30 })
  return (
    <>
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="font-heading text-2xl">Site inspections</h2>
        <Link className="text-sm underline underline-offset-4" href="/book-site-inspection">Book an inspection</Link>
      </div>
      {docs.length ? (
        <ul className="space-y-4">
          {docs.map((i) => {
            const st = STATUS[i.status as string] ?? { label: String(i.status), tone: 'neutral' as const }
            return (
              <li className="border border-sand bg-white p-5" key={i.id}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-medium">{i.reference}</p>
                  <Badge tone={st.tone}>{st.label}</Badge>
                </div>
                <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  <div><dt className="text-muted">Location</dt><dd>{[i.location?.city, districtLabel(i.location?.district)].filter(Boolean).join(', ')}</dd></div>
                  <div>
                    <dt className="text-muted">{i.scheduledAt ? 'Scheduled for' : 'Preferred date'}</dt>
                    <dd>{i.scheduledAt ? formatDateTime(i.scheduledAt) : `${formatDate(i.preferredDate)} (${i.preferredTime})`}</dd>
                  </div>
                </dl>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-muted">You have not booked a site inspection.</p>
      )}
    </>
  )
}
