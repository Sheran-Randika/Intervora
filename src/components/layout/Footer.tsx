import { Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'

import { getLayoutData, getMenuCategories, getMenuServices } from '@/lib/data/site'
import { formatSriLankanPhone } from '@/lib/localisation/sri-lanka'

const PLATFORM_LABEL: Record<string, string> = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube', tiktok: 'TikTok', pinterest: 'Pinterest', x: 'X' }

const DEFAULT_LEGAL = [
  { label: 'Privacy policy', href: '/privacy-policy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Delivery policy', href: '/delivery-policy' },
  { label: 'Refund policy', href: '/refund-policy' },
]

export async function Footer() {
  const [{ site, footer, contact, social }, categories, services] = await Promise.all([getLayoutData(), getMenuCategories(), getMenuServices()])
  const year = new Date().getFullYear()
  const address = [contact.address?.line1, contact.address?.line2, contact.address?.city].filter(Boolean).join(', ')

  const columns = footer.columns?.length
    ? footer.columns.map((c) => ({ title: c.title, links: (c.links ?? []).map((l) => ({ label: l.label, href: l.href })) }))
    : [
        { title: 'Services', links: services.slice(0, 7).map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
        { title: 'Products', links: categories.slice(0, 7).map((c) => ({ label: c.title, href: `/products/category/${c.slug}` })) },
        {
          title: 'Customer support',
          links: [
            { label: 'Request a quote', href: '/request-quote' },
            { label: 'Book a site inspection', href: '/book-site-inspection' },
            { label: 'Track an order', href: '/track-order' },
            { label: 'Material calculators', href: '/calculators' },
            { label: 'My account', href: '/account' },
          ],
        },
        {
          title: 'Trade',
          links: [
            { label: 'Trade accounts', href: '/trade' },
            { label: 'Bulk pricing', href: '/trade#bulk-pricing' },
            { label: 'Subcontracting', href: '/subcontracting' },
            { label: 'Join as an installer', href: '/contractors/apply' },
          ],
        },
      ]

  return (
    <footer className="bg-charcoal text-sand">
      <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-heading text-xl font-bold uppercase tracking-[0.18em] text-ivory">{site.companyName}</p>
          {footer.about ? <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed">{footer.about}</p> : null}
          <ul className="mt-8 space-y-3 text-[0.95rem]">
            {contact.phone ? (
              <li className="flex items-start gap-3">
                <Phone aria-hidden className="mt-1 size-4 text-bronze" />
                <a className="hover:text-ivory" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
                  {formatSriLankanPhone(contact.phone)}
                </a>
              </li>
            ) : null}
            {contact.email ? (
              <li className="flex items-start gap-3">
                <Mail aria-hidden className="mt-1 size-4 text-bronze" />
                <a className="hover:text-ivory" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </li>
            ) : null}
            {address ? (
              <li className="flex items-start gap-3">
                <MapPin aria-hidden className="mt-1 size-4 text-bronze" />
                <span>{address}</span>
              </li>
            ) : null}
          </ul>
          {contact.openingHours?.length ? (
            <div className="mt-6 text-sm">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-bronze">Opening hours</p>
              {contact.openingHours.map((h, i) => (
                <p key={i}>
                  {h.days.length > 2 ? `${h.days[0].slice(0, 3)}–${h.days[h.days.length - 1].slice(0, 3)}` : h.days.map((d) => d.slice(0, 3)).join(', ')}: {h.opens}–{h.closes}
                </p>
              ))}
            </div>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:col-span-8">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-bronze">{col.title}</p>
              <ul className="space-y-2.5 text-[0.95rem]">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link className="hover:text-ivory" href={l.href}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>{footer.copyright || `© ${year} ${site.legalName || site.companyName}. All rights reserved.`}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {(footer.legalLinks?.length ? footer.legalLinks : DEFAULT_LEGAL).map((l) => (
              <li key={l.href}>
                <Link className="hover:text-ivory" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a className="hover:text-ivory" href="#cookie-settings">
                Cookie settings
              </a>
            </li>
          </ul>
          {social.links?.length ? (
            <ul aria-label="Social media" className="flex flex-wrap gap-x-4 gap-y-2">
              {social.links.map((s) => (
                <li key={s.url}>
                  <a className="text-xs uppercase tracking-[0.14em] hover:text-ivory" href={s.url} rel="noopener noreferrer" target="_blank">
                    {PLATFORM_LABEL[s.platform] ?? s.platform}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
