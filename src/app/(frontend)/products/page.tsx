import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'

import { Img } from '@/components/common'
import { ProductListing, type ListingSearchParams } from '@/components/catalogue/ProductListing'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { getMenuCategories } from '@/lib/data/site'
import { buildMetadata } from '@/lib/seo'

type Props = { searchParams: Promise<ListingSearchParams> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp = await searchParams
  // Filtered variations are not separate pages for search engines.
  const filtered = Object.keys(sp).some((k) => k !== 'page')
  return buildMetadata({
    title: 'Products',
    description: 'Ceiling panels, grid ceilings, wall panels, glass and aluminium, hardware and partition systems – browse materials with prices in LKR.',
    path: '/products',
    noindex: filtered,
  })
}

export default async function ProductsPage({ searchParams }: Props) {
  const [sp, categories] = await Promise.all([searchParams, getMenuCategories()])
  return (
    <>
      <PageHeader crumbs={[{ label: 'Home', href: '/' }, { label: 'Products' }]} eyebrow="Materials" intro="Interior materials for homes, offices and commercial projects. Retail, trade and bulk pricing available." title="Products" />
      {categories.length ? (
        <section aria-label="Categories" className="border-b border-sand/70 py-8">
          <Container>
            <ul className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:px-0 lg:grid-cols-6">
              {categories.map((c) => (
                <li className="w-36 shrink-0 md:w-auto" key={c.id}>
                  <Link className="group block" href={`/products/category/${c.slug}`}>
                    <Img aspect="aspect-[4/3]" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" media={c.image as never} sizes="(min-width: 1024px) 16vw, 9rem" />
                    <span className="mt-2 block text-sm font-medium">{c.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
      <section className="section-y pt-10">
        <Container>
          <Suspense>
            <ProductListing basePath="/products" searchParams={sp} />
          </Suspense>
        </Container>
      </section>
    </>
  )
}
