import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { ProductListing, type ListingSearchParams } from '@/components/catalogue/ProductListing'
import { PageHeader } from '@/components/layout/PageHeader'
import { Container } from '@/components/ui'
import { categoryTrail, getAllCategories } from '@/lib/data/catalogue'
import { buildMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<ListingSearchParams> }

async function load(slug: string) {
  const all = await getAllCategories()
  const category = all.find((c) => c.slug === slug)
  return category ? { category, all } : null
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug }, sp] = await Promise.all([params, searchParams])
  const data = await load(slug)
  if (!data) return {}
  const c = data.category
  return buildMetadata({ meta: c.meta, title: c.title, description: c.description, path: `/products/category/${slug}`, image: c.image, noindex: Object.keys(sp).some((k) => k !== 'page') })
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const [{ slug }, sp] = await Promise.all([params, searchParams])
  const data = await load(slug)
  if (!data) notFound()
  const { category, all } = data
  const trail = categoryTrail(all, category.id)
  const children = all.filter((c) => (typeof c.parent === 'object' ? c.parent?.id : c.parent) === category.id)
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, ...trail.map((c) => ({ label: c.title, href: c.id === category.id ? undefined : `/products/category/${c.slug}` }))]}
        eyebrow="Category"
        image={category.image}
        intro={category.description}
        title={category.title}
      />
      {children.length ? (
        <nav aria-label="Subcategories" className="border-b border-sand/70 py-6">
          <Container className="flex flex-wrap gap-2">
            {children.map((c) => (
              <Link className="border border-sand px-4 py-2 text-sm hover:border-charcoal" href={`/products/category/${c.slug}`} key={c.id}>{c.title}</Link>
            ))}
          </Container>
        </nav>
      ) : null}
      <section className="section-y pt-10">
        <Container>
          <Suspense>
            <ProductListing basePath={`/products/category/${slug}`} category={slug} searchParams={sp} />
          </Suspense>
        </Container>
      </section>
    </>
  )
}
