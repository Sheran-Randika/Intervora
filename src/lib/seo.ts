import type { Metadata } from 'next'

import type { ContactSetting, Media, SeoSetting, SiteSetting } from '@/payload-types'
import { formatMinorPlain } from '@/lib/money'

const base = () => process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'

type Meta = { title?: string | null; description?: string | null; image?: number | Media | null } | null | undefined

/** Build page metadata from a document's SEO plugin fields with sensible fallbacks. */
export function buildMetadata(args: { meta?: Meta; title: string; description?: string | null; path: string; image?: unknown; noindex?: boolean; type?: 'website' | 'article' }): Metadata {
  const title = args.meta?.title || args.title
  const description = args.meta?.description || args.description || undefined
  const img = (args.meta?.image && typeof args.meta.image === 'object' ? args.meta.image : args.image) as Media | undefined
  const imageUrl = img && typeof img === 'object' ? (img.sizes?.og?.url ?? img.url) : undefined
  return {
    title,
    description,
    alternates: { canonical: args.path },
    openGraph: {
      title,
      description,
      url: args.path,
      type: args.type ?? 'website',
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: img?.alt ?? '' }] : undefined,
    },
    robots: args.noindex ? { index: false, follow: true } : undefined,
  }
}

export function organizationJsonLd({ site, contact, seo }: { site: SiteSetting; contact: ContactSetting; seo: SeoSetting }) {
  const logo = site.logo && typeof site.logo === 'object' ? site.logo.url : undefined
  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.companyName,
    url: base(),
    ...(logo ? { logo: `${base()}${logo}` } : {}),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
  }
  // LocalBusiness only when explicitly enabled and an address exists (verified details).
  if (seo.localBusiness?.enabled && contact.address?.line1 && contact.address.city) {
    return {
      ...org,
      '@type': seo.localBusiness.businessType || 'HomeAndConstructionBusiness',
      address: {
        '@type': 'PostalAddress',
        streetAddress: [contact.address.line1, contact.address.line2].filter(Boolean).join(', '),
        addressLocality: contact.address.city,
        addressRegion: contact.address.district || undefined,
        postalCode: contact.address.postalCode || undefined,
        addressCountry: 'LK',
      },
      ...(contact.geo?.latitude && contact.geo.longitude ? { geo: { '@type': 'GeoCoordinates', latitude: contact.geo.latitude, longitude: contact.geo.longitude } } : {}),
      ...(seo.localBusiness.priceRange ? { priceRange: seo.localBusiness.priceRange } : {}),
      ...(contact.openingHours?.length
        ? {
            openingHoursSpecification: contact.openingHours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
          }
        : {}),
    }
  }
  return org
}

/** Product + Offer. Only emits an Offer when a real price is published; never ratings. */
export function productJsonLd(p: {
  title: string
  description?: string | null
  sku: string
  slug: string
  brand?: string | null
  images: string[]
  priceMinor: number | null
  availability: string
}) {
  const availabilityMap: Record<string, string> = {
    'in-stock': 'https://schema.org/InStock',
    'low-stock': 'https://schema.org/LimitedAvailability',
    'out-of-stock': 'https://schema.org/OutOfStock',
    'made-to-order': 'https://schema.org/PreOrder',
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    sku: p.sku,
    description: p.description || undefined,
    image: p.images.map((i) => (i.startsWith('http') ? i : `${base()}${i}`)),
    ...(p.brand ? { brand: { '@type': 'Brand', name: p.brand } } : {}),
    ...(p.priceMinor != null && availabilityMap[p.availability]
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'LKR',
            price: formatMinorPlain(p.priceMinor),
            availability: availabilityMap[p.availability],
            url: `${base()}/products/${p.slug}`,
          },
        }
      : {}),
  }
}

export function serviceJsonLd(s: { title: string; summary: string; slug: string; providerName: string; areaServed?: string | null }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.summary,
    url: `${base()}/services/${s.slug}`,
    provider: { '@type': 'Organization', name: s.providerName, url: base() },
    ...(s.areaServed ? { areaServed: s.areaServed } : { areaServed: { '@type': 'Country', name: 'Sri Lanka' } }),
  }
}

export function articleJsonLd(a: { title: string; description?: string | null; slug: string; image?: string | null; publishedAt?: string | null; updatedAt: string; author?: string | null; publisher: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description || undefined,
    image: a.image ? [a.image.startsWith('http') ? a.image : `${base()}${a.image}`] : undefined,
    datePublished: a.publishedAt || a.updatedAt,
    dateModified: a.updatedAt,
    author: a.author ? { '@type': 'Person', name: a.author } : { '@type': 'Organization', name: a.publisher },
    publisher: { '@type': 'Organization', name: a.publisher },
    mainEntityOfPage: `${base()}/blog/${a.slug}`,
  }
}
