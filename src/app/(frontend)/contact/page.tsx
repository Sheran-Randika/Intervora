import type { Metadata } from 'next'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

import { Img } from '@/components/common'
import { InquiryForm } from '@/components/forms/InquiryForm'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { getGlobal, getMediaByPrefix } from '@/lib/data/site'
import { districtLabel, formatSriLankanPhone, whatsappLink } from '@/lib/localisation/sri-lanka'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({ title: 'Contact us', description: 'Call, WhatsApp, email or visit our showroom. Send an enquiry and we will respond within one working day.', path: '/contact' })

const DAY: Record<string, string> = { Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu', Friday: 'Fri', Saturday: 'Sat', Sunday: 'Sun' }

export default async function ContactPage() {
  const [contact, showroomMedia] = await Promise.all([getGlobal('contact-settings', 0), getMediaByPrefix('about-studio')])
  const wa = contact.whatsapp ? whatsappLink(contact.whatsapp, 'Hello, I have an enquiry.') : null
  const address = [contact.address?.line1, contact.address?.line2, contact.address?.city, districtLabel(contact.address?.district)].filter(Boolean)
  const mapHref = contact.geo?.mapUrl || (contact.geo?.latitude && contact.geo.longitude ? `https://www.google.com/maps?q=${contact.geo.latitude},${contact.geo.longitude}` : null)
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} eyebrow="Contact" intro="Questions about products, a project or an existing order – we are here to help." title="Get in touch" />
      <section className="section-y pt-10">
        <Container className="grid gap-14 lg:grid-cols-[22rem_1fr]">
          <address className="space-y-8 not-italic">
            {showroomMedia ? (
              <figure>
                <Img aspect="aspect-[4/3]" media={showroomMedia} sizes="(min-width: 1024px) 22rem, 100vw" />
                <figcaption className="mt-2 text-xs text-muted">Material library &amp; consultation showroom</figcaption>
              </figure>
            ) : null}
            {contact.phone ? (
              <div className="flex gap-4"><Phone aria-hidden className="mt-1 size-5 text-bronze-700" /><div><h2 className="eyebrow">Phone</h2><a className="mt-1 block text-lg hover:underline" href={`tel:${contact.phone}`}>{formatSriLankanPhone(contact.phone)}</a>{contact.secondaryPhone ? <a className="block hover:underline" href={`tel:${contact.secondaryPhone}`}>{formatSriLankanPhone(contact.secondaryPhone)}</a> : null}</div></div>
            ) : null}
            {wa ? (
              <div className="flex gap-4"><MessageCircle aria-hidden className="mt-1 size-5 text-bronze-700" /><div><h2 className="eyebrow">WhatsApp</h2><a className="mt-1 block text-lg hover:underline" href={wa} rel="noopener noreferrer" target="_blank">Chat with us</a></div></div>
            ) : null}
            {contact.email ? (
              <div className="flex gap-4"><Mail aria-hidden className="mt-1 size-5 text-bronze-700" /><div><h2 className="eyebrow">Email</h2><a className="mt-1 block break-all text-lg hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a></div></div>
            ) : null}
            {address.length ? (
              <div className="flex gap-4"><MapPin aria-hidden className="mt-1 size-5 text-bronze-700" /><div><h2 className="eyebrow">Showroom</h2><p className="mt-1">{address.join(', ')}</p>{mapHref ? <a className="mt-2 inline-block text-sm underline underline-offset-4" href={mapHref} rel="noopener noreferrer" target="_blank">Open in Google Maps</a> : null}</div></div>
            ) : null}
            {contact.openingHours?.length ? (
              <div className="flex gap-4"><Clock aria-hidden className="mt-1 size-5 text-bronze-700" /><div><h2 className="eyebrow">Opening hours</h2><dl className="mt-1 space-y-1 text-sm">{contact.openingHours.map((h) => (<div className="flex gap-3" key={h.id}><dt className="w-28 text-muted">{(h.days ?? []).map((d) => DAY[d] ?? d).join(', ')}</dt><dd>{h.opens}–{h.closes}</dd></div>))}</dl></div></div>
            ) : null}
            {contact.serviceAreasText ? <p className="text-sm text-muted">{contact.serviceAreasText}</p> : null}
          </address>
          <div>
            <h2 className="mb-6 text-3xl">Send an enquiry</h2>
            <InquiryForm />
          </div>
        </Container>
      </section>
    </>
  )
}
