import { ProductCard } from '@/components/cards'
import { Pagination } from '@/components/common/Pagination'
import { CompareBar } from '@/components/catalogue/Compare'
import { ProductFilters, type FacetGroup } from '@/components/catalogue/ProductFilters'
import { APPLICATION_OPTIONS, COLOUR_FAMILY_OPTIONS, FINISH_OPTIONS, MATERIAL_OPTIONS } from '@/collections/commerce/catalogue'
import { ButtonLink } from '@/components/ui'
import { findProducts, getFacets, type ProductFilters as Filters } from '@/lib/data/catalogue'
import { SELLING_MODES } from '@/lib/pricing/units'

export type ListingSearchParams = Record<string, string | string[] | undefined>

const list = (v: string | string[] | undefined) => (v == null ? undefined : (Array.isArray(v) ? v : [v]).filter(Boolean).slice(0, 20))
const minor = (v: string | string[] | undefined) => {
  const n = Number(Array.isArray(v) ? v[0] : v)
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : undefined
}
const SORT_VALUES = ['featured', 'newest', 'price-asc', 'price-desc', 'name'] as const

/** Parse untrusted query parameters into a typed, bounded filter object. */
export function parseFilters(sp: ListingSearchParams, category?: string): Filters {
  const sort = typeof sp.sort === 'string' && (SORT_VALUES as readonly string[]).includes(sp.sort) ? (sp.sort as Filters['sort']) : undefined
  return {
    category,
    q: typeof sp.q === 'string' ? sp.q.slice(0, 80) : undefined,
    brand: list(sp.brand),
    material: list(sp.material),
    finish: list(sp.finish),
    colour: list(sp.colour),
    application: list(sp.application),
    mode: list(sp.mode),
    thickness: list(sp.thickness)?.map(Number).filter(Number.isFinite),
    minPrice: minor(sp.minPrice),
    maxPrice: minor(sp.maxPrice),
    availability: sp.availability === 'in-stock' ? 'in-stock' : undefined,
    sort,
    page: Math.max(1, Math.min(500, Number(sp.page) || 1)),
  }
}

const pick = (options: { label: string; value: string }[], present: string[]) => options.filter((o) => present.includes(o.value))

export async function ProductListing({ searchParams, category, basePath }: { searchParams: ListingSearchParams; category?: string; basePath: string }) {
  const filters = parseFilters(searchParams, category)
  const [result, facets] = await Promise.all([findProducts(filters), getFacets()])

  const groups: FacetGroup[] = [
    { param: 'material', label: 'Material', options: pick(MATERIAL_OPTIONS, facets.materials) },
    { param: 'finish', label: 'Finish', options: pick(FINISH_OPTIONS, facets.finishes) },
    { param: 'colour', label: 'Colour', options: pick(COLOUR_FAMILY_OPTIONS, facets.colours) },
    { param: 'application', label: 'Application', options: pick(APPLICATION_OPTIONS, facets.applications) },
    { param: 'thickness', label: 'Thickness', options: facets.thicknesses.map((t) => ({ value: String(t), label: `${t} mm` })) },
    { param: 'brand', label: 'Brand', options: facets.brands.map((b) => ({ value: b.slug, label: b.name })) },
    { param: 'mode', label: 'How to buy', options: SELLING_MODES.map((m) => ({ value: m.value, label: m.label })) },
  ]

  return (
    <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[16rem_1fr] lg:grid-rows-[auto_1fr]">
      <ProductFilters groups={groups} priceRange={facets.priceRange} total={result.totalDocs} />
      <div className="lg:col-start-2 lg:row-start-2">
        {result.docs.length ? (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6">
            {result.docs.map((p, i) => (
              <li key={p.id}>
                <ProductCard compare priority={i < 3} product={p} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="border border-dashed border-sand p-10 text-center">
            <p className="font-heading text-xl">No products match these filters.</p>
            <p className="mt-2 text-muted">Try removing a filter, or tell us what you need and we will source it.</p>
            <ButtonLink className="mt-6" href="/request-quote" variant="secondary">Request a quote</ButtonLink>
          </div>
        )}
        <Pagination basePath={basePath} page={filters.page ?? 1} params={searchParams} totalPages={result.totalPages} />
      </div>
      <CompareBar />
    </div>
  )
}
