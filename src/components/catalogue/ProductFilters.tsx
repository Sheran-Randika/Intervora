'use client'

import { SlidersHorizontal, X } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useState, useTransition } from 'react'

import { Button, Checkbox, Input, Select } from '@/components/ui'
import { Accordion, AccordionItem, Sheet } from '@/components/ui/overlays'
import { cn } from '@/lib/utils/cn'

export type FacetGroup = { param: string; label: string; options: { value: string; label: string }[] }

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name' },
]

/** Filter state lives entirely in the URL so results are shareable and crawlable. */
function useUrlState() {
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const [pending, start] = useTransition()
  const update = (mutate: (sp: URLSearchParams) => void) => {
    const sp = new URLSearchParams(params.toString())
    mutate(sp)
    sp.delete('page')
    const qs = sp.toString()
    start(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }))
  }
  return { params, update, pending }
}

function FilterBody({ groups, priceRange }: { groups: FacetGroup[]; priceRange: { min: number; max: number } | null }) {
  const { params, update } = useUrlState()
  const [min, setMin] = useState(params.get('minPrice') ?? '')
  const [max, setMax] = useState(params.get('maxPrice') ?? '')
  // Re-sync the price inputs when the URL changes (back/forward, cleared chips).
  const paramKey = `${params.get('minPrice') ?? ''}|${params.get('maxPrice') ?? ''}`
  const [syncedKey, setSyncedKey] = useState(paramKey)
  if (syncedKey !== paramKey) {
    setSyncedKey(paramKey)
    setMin(params.get('minPrice') ?? '')
    setMax(params.get('maxPrice') ?? '')
  }

  const toggle = (param: string, value: string, on: boolean) =>
    update((sp) => {
      const values = new Set(sp.getAll(param))
      if (on) values.add(value)
      else values.delete(value)
      sp.delete(param)
      for (const v of values) sp.append(param, v)
    })

  const applyPrice = () =>
    update((sp) => {
      const set = (k: string, v: string) => (v && Number(v) >= 0 ? sp.set(k, String(Math.round(Number(v)))) : sp.delete(k))
      set('minPrice', min)
      set('maxPrice', max)
    })

  const open = groups.filter((g) => params.getAll(g.param).length).map((g) => g.param)

  return (
    <div className="space-y-2">
      <Checkbox
        checked={params.get('availability') === 'in-stock'}
        className="border-b border-sand py-4"
        label="In stock only"
        onChange={(e) => update((sp) => (e.target.checked ? sp.set('availability', 'in-stock') : sp.delete('availability')))}
      />
      <Accordion defaultValue={open.length ? open : groups.slice(0, 2).map((g) => g.param)} type="multiple">
        {groups
          .filter((g) => g.options.length)
          .map((g) => (
            <AccordionItem key={g.param} title={g.label} value={g.param}>
              <fieldset className="space-y-3 pb-2 pt-2">
                <legend className="sr-only">{g.label}</legend>
                {g.options.map((o) => (
                  <Checkbox checked={params.getAll(g.param).includes(o.value)} key={o.value} label={o.label} onChange={(e) => toggle(g.param, o.value, e.target.checked)} />
                ))}
              </fieldset>
            </AccordionItem>
          ))}
        {priceRange ? (
          <AccordionItem title="Price (Rs.)" value="price">
            <form
              className="flex items-end gap-2 pb-2"
              onSubmit={(e) => {
                e.preventDefault()
                applyPrice()
              }}
            >
              <label className="flex-1 text-xs text-muted">
                Min
                <Input aria-label="Minimum price in rupees" inputMode="numeric" min={0} onChange={(e) => setMin(e.target.value)} placeholder={String(Math.floor(priceRange.min / 100))} type="number" value={min} />
              </label>
              <label className="flex-1 text-xs text-muted">
                Max
                <Input aria-label="Maximum price in rupees" inputMode="numeric" min={0} onChange={(e) => setMax(e.target.value)} placeholder={String(Math.ceil(priceRange.max / 100))} type="number" value={max} />
              </label>
              <Button size="sm" type="submit" variant="secondary">Go</Button>
            </form>
          </AccordionItem>
        ) : null}
      </Accordion>
    </div>
  )
}

export function ProductFilters({ groups, priceRange, total }: { groups: FacetGroup[]; priceRange: { min: number; max: number } | null; total: number }) {
  const { params, update, pending } = useUrlState()
  const [sheet, setSheet] = useState(false)
  const labels = new Map(groups.flatMap((g) => g.options.map((o) => [`${g.param}:${o.value}`, o.label] as const)))
  const active = [
    ...groups.flatMap((g) => params.getAll(g.param).map((v) => ({ param: g.param, value: v, label: labels.get(`${g.param}:${v}`) ?? v }))),
    ...(params.get('availability') ? [{ param: 'availability', value: 'in-stock', label: 'In stock' }] : []),
    ...(params.get('minPrice') ? [{ param: 'minPrice', value: params.get('minPrice')!, label: `From Rs. ${params.get('minPrice')}` }] : []),
    ...(params.get('maxPrice') ? [{ param: 'maxPrice', value: params.get('maxPrice')!, label: `Up to Rs. ${params.get('maxPrice')}` }] : []),
  ]

  return (
    <>
      {/* Desktop sidebar */}
      <aside aria-label="Product filters" className="hidden lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:block lg:self-start">
        <h2 className="eyebrow mb-2">Filter</h2>
        <FilterBody groups={groups} priceRange={priceRange} />
      </aside>

      {/* Toolbar (all sizes) – rendered into the results column via CSS grid order */}
      <div className="col-span-full flex flex-wrap items-center justify-between gap-3 self-start lg:col-start-2 lg:row-start-1">
        <p aria-live="polite" className={cn('text-sm text-muted', pending && 'opacity-60')}>
          {total} {total === 1 ? 'product' : 'products'}
        </p>
        <div className="flex items-center gap-2">
          <Sheet
            onOpenChange={setSheet}
            open={sheet}
            side="left"
            title="Filter products"
            trigger={
              <Button className="lg:hidden" size="sm" variant="secondary">
                <SlidersHorizontal aria-hidden className="size-4" /> Filter{active.length ? ` (${active.length})` : ''}
              </Button>
            }
          >
            <div className="p-5">
              <FilterBody groups={groups} priceRange={priceRange} />
              <Button className="mt-6 w-full" onClick={() => setSheet(false)}>Show {total} results</Button>
            </div>
          </Sheet>
          <label className="sr-only" htmlFor="sort">Sort by</label>
          <Select className="h-10 w-auto min-w-44" id="sort" onChange={(e) => update((sp) => (e.target.value === 'featured' ? sp.delete('sort') : sp.set('sort', e.target.value)))} value={params.get('sort') ?? 'featured'}>
            {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </Select>
        </div>
        {active.length ? (
          <ul className="flex w-full flex-wrap gap-2">
            {active.map((a) => (
              <li key={`${a.param}:${a.value}`}>
                <button
                  className="inline-flex items-center gap-1.5 border border-sand bg-white px-3 py-1.5 text-sm hover:border-charcoal"
                  onClick={() =>
                    update((sp) => {
                      const rest = sp.getAll(a.param).filter((v) => v !== a.value)
                      sp.delete(a.param)
                      for (const v of rest) sp.append(a.param, v)
                    })
                  }
                  type="button"
                >
                  {a.label} <X aria-hidden className="size-3.5" /><span className="sr-only">Remove filter</span>
                </button>
              </li>
            ))}
            <li>
              <button className="px-2 py-1.5 text-sm underline underline-offset-4" onClick={() => update((sp) => { for (const k of [...sp.keys()]) if (k !== 'q' && k !== 'sort') sp.delete(k) })} type="button">
                Clear all
              </button>
            </li>
          </ul>
        ) : null}
      </div>
    </>
  )
}
