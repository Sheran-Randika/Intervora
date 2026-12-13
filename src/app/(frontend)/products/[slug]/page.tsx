import type { Metadata } from 'next'
import { FileText, Play } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ProductCalculator, type CalculatorProduct } from '@/components/calculators/Calculators'
import { labelFor, ProductCard } from '@/components/cards'
import { Breadcrumbs, JsonLd, RichText, richTextToPlain } from '@/components/common'
import { ProductGallery } from '@/components/catalogue/ProductGallery'
import { PurchasePanel } from '@/components/catalogue/PurchasePanel'
import { Container, DemoBadge, SectionHeading } from '@/components/ui'
import { Accordion, AccordionItem } from '@/components/ui/overlays'
import { categoryTrail, getAllCategories, getProductBySlug, getProductCards, toMedia } from '@/lib/data/catalogue'
import { getCustomer, isDraftMode } from '@/lib/data/payload'
import { getGlobal } from '@/lib/data/site'
import { pricingUnitInfo, type PricingUnit } from '@/lib/pricing/units'
import { buildMetadata, productJsonLd } from '@/lib/seo'
import type { Brand, Category, Media, Service } from '@/payload-types'

type Props = { params: Promise<{ slug: string }> }

const idOf = (v: unknown) => (typeof v === 'object' && v ? (v as { id: number }).id : (v as number))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const data = await getProductBySlug(slug)
  if (!data) return {}
  const p = data.product
  return buildMetadata({ meta: p.meta, title: p.title, description: p.shortDescription, path: `/products/${slug}`, image: p.images?.[0] })
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const data = await getProductBySlug(slug, await isDraftMode())
  if (!data) notFound()
  const { product: p, card, variants } = data

  const [contact, customer, all, related, accessories] = await Promise.all([
    getGlobal('contact-settings', 0),
    getCustomer(),
    getAllCategories(),
    getProductCards((p.relatedProducts ?? []).map(idOf)),
    getProductCards([...(p.compatibleAccessories ?? []), ...(p.suggestedAccessories ?? [])].map(idOf)),
  ])

  const images = (p.images ?? []).map(toMedia).filter((m): m is NonNullable<typeof m> => Boolean(m))
  const galleryImages = images.map((m) => ({ url: m.card ?? m.url, large: m.large ?? m.url, alt: m.alt }))
  const variantImages = Object.fromEntries(variants.map((v) => [v.id, v.images.map((m) => ({ url: m.card ?? m.url, large: m.large ?? m.url, alt: m.alt }))]))
  const primaryCategory = (p.categories ?? []).find((c): c is Category => typeof c === 'object')
  const trail = primaryCategory ? categoryTrail(all, primaryCategory.id) : []
  const brand = typeof p.brand === 'object' ? (p.brand as Brand | null) : null
  const documents = (p.documents ?? []).filter((d): d is Media => typeof d === 'object' && Boolean(d?.url))
  const videos = (p.videos ?? []).filter((d): d is Media => typeof d === 'object' && Boolean(d?.url))
  const services = (p.relatedServices ?? []).filter((s): s is Service => typeof s === 'object' && s._status === 'published')
  const saleUnit = pricingUnitInfo((p.saleUnit ?? p.pricingUnit) as PricingUnit)

  const specs = [
    { label: 'Material', value: labelFor(p.material) },
    { label: 'Finish', value: labelFor(p.finish) },
    { label: 'Colour', value: p.colour },
    { label: 'Texture', value: p.texture },
    { label: 'Nominal size', value: p.dimensions?.nominalSize },
    { label: 'Length', value: p.dimensions?.lengthMm ? `${p.dimensions.lengthMm} mm` : null },
    { label: 'Width', value: p.dimensions?.widthMm ? `${p.dimensions.widthMm} mm` : null },
    { label: 'Effective width', value: p.dimensions?.effectiveWidthMm ? `${p.dimensions.effectiveWidthMm} mm` : null },
    { label: 'Thickness', value: p.dimensions?.thicknessMm ? `${p.dimensions.thicknessMm} mm` : null },
    { label: 'Coverage', value: p.coverage },
    { label: 'Brand', value: brand?.name },
    ...(p.specifications ?? []).map((s) => ({ label: s.label, value: s.value })),
  ].filter((s) => s.value)

  const calculatorProduct: CalculatorProduct | null =
    p.calculator && p.calculator !== 'none'
      ? {
          id: p.id,
          title: p.title,
          slug: p.slug ?? slug,
          priceMinor: p.sellingMode === 'request-price' ? null : (card.salePriceMinor ?? card.priceMinor),
          pricingUnit: p.pricingUnit as PricingUnit,
          piecesPerPack: p.piecesPerPack,
          lengthMm: p.dimensions?.lengthMm,
          widthMm: p.dimensions?.widthMm,
          effectiveWidthMm: p.dimensions?.effectiveWidthMm,
          availableLengthsMm: p.availableLengthsMm,
        }
      : null

  return (
    <>
      <JsonLd
        data={productJsonLd({ title: p.title, description: p.shortDescription, sku: p.sku, slug, brand: brand?.name, images: images.map((i) => i.url), priceMinor: card.salePriceMinor ?? card.priceMinor, availability: card.availability })}
      />
      <Container className="pb-16 pt-8">
        <Breadcrumbs
          className="mb-8"
          items={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, ...trail.map((c) => ({ label: c.title, href: `/products/category/${c.slug}` })), { label: p.title }]}
        />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <ProductGallery images={galleryImages} title={p.title} variantImages={variantImages} />
          <div>
            {brand ? <p className="eyebrow mb-3">{brand.name}</p> : null}
            <h1 className="text-3xl leading-tight md:text-4xl">{p.title}</h1>
            <DemoBadge show={p.isDemo} />
            {p.shortDescription ? <p className="mb-8 mt-4 text-lg text-muted">{p.shortDescription}</p> : <div className="mb-8" />}
            <PurchasePanel
              product={{
                id: p.id,
                title: p.title,
                sku: p.sku,
                slug: p.slug ?? slug,
                sellingMode: p.sellingMode,
                pricingUnit: p.pricingUnit as PricingUnit,
                saleUnitLabel: saleUnit.short,
                priceMinor: card.priceMinor,
                salePriceMinor: card.salePriceMinor,
                availability: card.availability,
                minOrderQuantity: Math.max(1, p.minOrderQuantity ?? 1),
                leadTime: p.leadTime,
                coverage: p.coverage,
              }}
              saved={Boolean(customer?.savedProducts?.some((s) => idOf(s) === p.id))}
              signedIn={Boolean(customer)}
              variants={variants.map((v) => ({ id: v.id, title: v.title, sku: v.sku, options: v.options, swatchColour: v.swatchColour, swatchUrl: v.swatch?.thumb ?? v.swatch?.url ?? null, priceMinor: v.priceMinor, salePriceMinor: v.salePriceMinor, availability: v.availability }))}
              whatsapp={contact.whatsapp}
            />
            <Accordion className="mt-10 border-t border-sand" defaultValue={['specs']} type="multiple">
              {specs.length ? (
                <AccordionItem title="Specifications" value="specs">
                  <dl className="divide-y divide-sand/70">
                    {specs.map((s) => (
                      <div className="grid grid-cols-2 gap-4 py-2.5 text-sm" key={`${s.label}-${s.value}`}>
                        <dt className="text-muted">{s.label}</dt>
                        <dd>{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </AccordionItem>
              ) : null}
              {p.installationMethod || services.length ? (
                <AccordionItem title="Installation" value="installation">
                  {p.installationMethod ? <p className="whitespace-pre-line text-sm text-muted">{p.installationMethod}</p> : null}
                  {services.length ? (
                    <p className="mt-3 text-sm">
                      Professional installation available:{' '}
                      {services.map((s, i) => (
                        <span key={s.id}>{i ? ', ' : ''}<Link className="link-underline" href={`/services/${s.slug}`}>{s.title}</Link></span>
                      ))}
                    </p>
                  ) : null}
                </AccordionItem>
              ) : null}
              {p.deliveryRestriction !== 'none' || p.shippingNotes ? (
                <AccordionItem title="Delivery" value="delivery">
                  <p className="text-sm text-muted">
                    {p.deliveryRestriction === 'pickup-only' ? 'This item is available for store pickup only. ' : p.deliveryRestriction === 'arranged' ? 'Delivery is arranged and quoted separately for this item. ' : ''}
                    {p.shippingNotes}
                  </p>
                </AccordionItem>
              ) : null}
              {p.warranty?.verified && p.warranty.details ? (
                <AccordionItem title="Warranty" value="warranty">
                  <p className="whitespace-pre-line text-sm text-muted">{p.warranty.details}</p>
                </AccordionItem>
              ) : null}
              {documents.length ? (
                <AccordionItem title="Downloads" value="downloads">
                  <ul className="space-y-2">
                    {documents.map((d) => (
                      <li key={d.id}>
                        <a className="inline-flex items-center gap-2 text-sm underline underline-offset-4" href={d.url!} rel="noopener" target="_blank">
                          <FileText aria-hidden className="size-4" /> {d.alt || d.filename}
                        </a>
                      </li>
                    ))}
                  </ul>
                </AccordionItem>
              ) : null}
            </Accordion>
          </div>
        </div>
      </Container>

      {p.description && richTextToPlain(p.description, 10) ? (
        <section className="section-y bg-white">
          <Container className="max-w-3xl">
            <h2 className="mb-6 text-3xl">About this product</h2>
            <RichText data={p.description} />
          </Container>
        </section>
      ) : null}

      {videos.length ? (
        <section className="section-y">
          <Container>
            <SectionHeading eyebrow="Watch" title="Product videos" />
            <div className="grid gap-6 md:grid-cols-2">
              {videos.map((v) => (
                <figure key={v.id}>
                  <video className="aspect-video w-full bg-charcoal" controls preload="metadata" src={v.url!}>
                    <track kind="captions" />
                  </video>
                  {v.alt ? <figcaption className="mt-2 flex items-center gap-2 text-sm text-muted"><Play aria-hidden className="size-3.5" />{v.alt}</figcaption> : null}
                </figure>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {calculatorProduct ? (
        <section className="section-y surface-sand" id="calculator">
          <Container>
            <SectionHeading eyebrow="Plan your quantities" intro="Preliminary estimate for budgeting. We confirm exact quantities after measuring your site." title="Material calculator" />
            <ProductCalculator kind={p.calculator as 'ceiling' | 'ceiling-tiles' | 'wall-panels'} product={calculatorProduct} />
          </Container>
        </section>
      ) : null}

      {accessories.length ? (
        <section className="section-y">
          <Container>
            <SectionHeading eyebrow="Complete the installation" title="Compatible accessories" />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">{accessories.slice(0, 8).map((a) => <li key={a.id}><ProductCard product={a} /></li>)}</ul>
          </Container>
        </section>
      ) : null}

      {related.length ? (
        <section className="section-y bg-white">
          <Container>
            <SectionHeading eyebrow="You may also consider" title="Related products" />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">{related.slice(0, 8).map((r) => <li key={r.id}><ProductCard product={r} /></li>)}</ul>
          </Container>
        </section>
      ) : null}
    </>
  )
}
