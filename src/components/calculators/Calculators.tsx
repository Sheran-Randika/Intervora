'use client'

import { Calculator, ClipboardList, Plus, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useId, useMemo, useState } from 'react'
import { toast } from 'sonner'

import { addToQuoteList } from '@/components/forms/quote-list'
import { Button, ButtonLink, Checkbox, Field, Input, Notice, Select } from '@/components/ui'
import {
  estimateCeilingPanels,
  estimateCeilingTiles,
  estimateWallPanels,
  preparePartitionEnquiry,
  type CostBreakdown,
  type Measure,
  type PriceInput,
} from '@/lib/calculators'
import { formatLKR } from '@/lib/money'
import type { PricingUnit } from '@/lib/pricing/units'
import { LENGTH_UNITS, type LengthUnit } from '@/lib/units'

/** Product data a calculator may be prefilled with (public fields only). */
export type CalculatorProduct = {
  id: number
  title: string
  slug: string
  priceMinor: number | null
  pricingUnit: PricingUnit
  piecesPerPack?: number | null
  lengthMm?: number | null
  widthMm?: number | null
  effectiveWidthMm?: number | null
  availableLengthsMm?: number[] | null
}

const UNIT_LABEL: Record<LengthUnit, string> = { mm: 'mm', cm: 'cm', m: 'm', in: 'in', ft: 'ft' }

// ---------------------------------------------------------------------------
// Shared inputs
// ---------------------------------------------------------------------------

type MeasureState = { value: string; unit: LengthUnit }
const m = (value: string, unit: LengthUnit): MeasureState => ({ value, unit })
const toMeasure = (s: MeasureState): Measure => ({ value: Number(s.value), unit: s.unit })

/**
 * Number + unit pair. Receives the id / aria props that <Field> injects and puts
 * them on the number input, so the visible label is associated with it.
 */
function MeasureControl({
  label,
  value,
  onChange,
  units,
  ...a11y
}: {
  label: string
  value: MeasureState
  onChange: (v: MeasureState) => void
  units: readonly LengthUnit[]
  id?: string
  required?: boolean
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}) {
  return (
    <div className="flex">
      <Input {...a11y} className="rounded-r-none" inputMode="decimal" min={0} onChange={(e) => onChange({ ...value, value: e.target.value })} step="any" type="number" value={value.value} />
      <Select aria-label={`${label} unit`} className="w-24 rounded-l-none border-l-0" onChange={(e) => onChange({ ...value, unit: e.target.value as LengthUnit })} value={value.unit}>
        {units.map((u) => (
          <option key={u} value={u}>
            {UNIT_LABEL[u]}
          </option>
        ))}
      </Select>
    </div>
  )
}

function MeasureInput({ label, value, onChange, hint, units = LENGTH_UNITS }: { label: string; value: MeasureState; onChange: (v: MeasureState) => void; hint?: string; units?: readonly LengthUnit[] }) {
  const id = useId()
  return (
    <Field hint={hint} id={id} label={label} required>
      <MeasureControl label={label} onChange={onChange} units={units} value={value} />
    </Field>
  )
}

function WastageInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const id = useId()
  return (
    <Field hint="Allowance for cuts and breakage. 5–10 % is typical." id={id} label="Wastage (%)" required>
      <Input inputMode="decimal" max={50} min={0} onChange={(e) => onChange(e.target.value)} step="any" type="number" value={value} />
    </Field>
  )
}

function ResultRow({ label, value, strong }: { label: string; value: React.ReactNode; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-sand/70 py-2.5 last:border-0">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className={strong ? 'font-heading text-xl font-semibold' : 'text-sm font-medium'}>{value}</dd>
    </div>
  )
}

function ResultPanel({ children, notes, cost, product, quantityText }: { children: React.ReactNode; notes: string[]; cost?: CostBreakdown & { packs?: number }; product?: CalculatorProduct; quantityText: string }) {
  const router = useRouter()
  return (
    <section aria-live="polite" className="border border-sand bg-white p-6">
      <h3 className="eyebrow mb-3">Preliminary estimate</h3>
      <dl>{children}</dl>
      {cost ? (
        <div className="mt-4 bg-ivory p-4">
          <ResultRow label={`Estimated material cost (${cost.basis})`} strong value={formatLKR(cost.materialCostMinor)} />
          <p className="mt-1 text-xs text-muted">Materials only, at the current listed price. Excludes delivery, accessories and installation.</p>
        </div>
      ) : null}
      <ul className="mt-4 space-y-1.5 text-sm text-muted">
        {notes.map((n) => (
          <li className="flex gap-2" key={n}>
            <span aria-hidden className="mt-2 size-1 shrink-0 bg-bronze" />
            {n}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        {product ? (
          <Button
            onClick={() => {
              addToQuoteList({ productId: product.id, title: product.title, quantity: quantityText })
              toast.success('Added to your quotation list', { action: { label: 'Open', onClick: () => router.push('/request-quote') } })
            }}
            type="button"
            variant="secondary"
          >
            <ClipboardList aria-hidden className="size-4" /> Add to quotation
          </Button>
        ) : (
          <ButtonLink href="/request-quote" variant="secondary">Request a quotation</ButtonLink>
        )}
        <ButtonLink href="/book-site-inspection" variant="ghost">Book a site inspection</ButtonLink>
      </div>
    </section>
  )
}

function useCalc<T>(compute: () => T) {
  const [result, setResult] = useState<T | null>(null)
  const [error, setError] = useState<string | null>(null)
  const run = (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setResult(compute())
      setError(null)
    } catch (err) {
      setResult(null)
      setError(err instanceof RangeError ? err.message : 'Please check the values you entered.')
    }
  }
  return { result, error, run }
}

function priceOf(product?: CalculatorProduct, include = true): PriceInput | undefined {
  if (!include || !product || product.priceMinor == null) return undefined
  return { priceMinor: product.priceMinor, pricingUnit: product.pricingUnit, piecesPerPack: product.piecesPerPack }
}

function CalcShell({ children, onSubmit, error, result }: { children: React.ReactNode; onSubmit: (e: React.FormEvent) => void; error: string | null; result: React.ReactNode }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <form className="space-y-5" noValidate onSubmit={onSubmit}>
        {children}
        {error ? <Notice tone="error">{error}</Notice> : null}
        <Button size="lg" type="submit">
          <Calculator aria-hidden className="size-4" /> Calculate
        </Button>
      </form>
      <div>{result ?? <p className="border border-dashed border-sand p-6 text-sm text-muted">Enter your measurements and select Calculate to see an estimate.</p>}</div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// 1. Ceiling panels
// ---------------------------------------------------------------------------

export function CeilingPanelCalculator({ product }: { product?: CalculatorProduct }) {
  const lengths = product?.availableLengthsMm?.length ? product.availableLengthsMm : product?.lengthMm ? [product.lengthMm] : [3048, 3658, 4267, 6096]
  const [length, setLength] = useState(m('', 'ft'))
  const [width, setWidth] = useState(m('', 'ft'))
  const [panelWidth, setPanelWidth] = useState(m(String(product?.effectiveWidthMm ?? product?.widthMm ?? 200), 'mm'))
  const [panelLengths, setPanelLengths] = useState(lengths.join(', '))
  const [orientation, setOrientation] = useState<'along-length' | 'along-width'>('along-length')
  const [wastage, setWastage] = useState('10')
  const [withProfile, setWithProfile] = useState(true)
  const [includePrice, setIncludePrice] = useState(true)

  const { result, error, run } = useCalc(() => {
    const parsed = panelLengths.split(/[,\s]+/).map(Number).filter((n) => Number.isFinite(n) && n > 0)
    if (!parsed.length) throw new RangeError('Enter at least one panel length in mm')
    return estimateCeilingPanels({
      roomLength: toMeasure(length),
      roomWidth: toMeasure(width),
      panelEffectiveWidth: toMeasure(panelWidth),
      availablePanelLengths: parsed.map((v) => ({ value: v, unit: 'mm' as const })),
      orientation,
      wastagePercent: Number(wastage),
      price: priceOf(product, includePrice),
      edgeProfileLength: withProfile ? { value: 3048, unit: 'mm' } : undefined,
    })
  })

  return (
    <CalcShell
      error={error}
      onSubmit={run}
      result={
        result ? (
          <ResultPanel cost={result.cost} notes={result.notes} product={product} quantityText={`${result.estimatedPieces} panels (calculator estimate)`}>
            <ResultRow label="Ceiling area" value={`${result.ceilingAreaSqft} ft² · ${result.ceilingAreaSqm} m²`} />
            <ResultRow label="Rows of panels" value={result.rows} />
            <ResultRow label="Best panel length" value={`${result.chosenPanelLengthMm} mm (${(result.chosenPanelLengthMm / 304.8).toFixed(1)} ft)`} />
            <ResultRow label="Coverage incl. wastage" value={`${result.requiredCoverageSqft} ft²`} />
            {result.edgeProfilePieces ? <ResultRow label="Edge profile (10 ft lengths)" value={result.edgeProfilePieces} /> : null}
            {result.cost?.packs ? <ResultRow label="Boxes / packs" value={result.cost.packs} /> : null}
            <ResultRow label="Estimated panels" strong value={result.estimatedPieces} />
          </ResultPanel>
        ) : null
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <MeasureInput label="Room length" onChange={setLength} value={length} />
        <MeasureInput label="Room width" onChange={setWidth} value={width} />
        <MeasureInput hint="Installed coverage, excluding the tongue" label="Panel effective width" onChange={setPanelWidth} value={panelWidth} />
        <Field hint="Comma separated, in mm (10 ft = 3048)" id="cp-lengths" label="Available panel lengths" required>
          <Input onChange={(e) => setPanelLengths(e.target.value)} value={panelLengths} />
        </Field>
        <Field id="cp-orient" label="Panel direction" required>
          <Select onChange={(e) => setOrientation(e.target.value as typeof orientation)} value={orientation}>
            <option value="along-length">Along the room length</option>
            <option value="along-width">Along the room width</option>
          </Select>
        </Field>
        <WastageInput onChange={setWastage} value={wastage} />
      </div>
      <Checkbox checked={withProfile} label="Include edge profile (wall angle) for the room perimeter" onChange={(e) => setWithProfile(e.target.checked)} />
      {product?.priceMinor != null ? <Checkbox checked={includePrice} label={`Estimate cost using the price of ${product.title}`} onChange={(e) => setIncludePrice(e.target.checked)} /> : null}
    </CalcShell>
  )
}

// ---------------------------------------------------------------------------
// 2. 2×2 ceiling tiles and grid
// ---------------------------------------------------------------------------

const GRID_PRESETS = {
  metric: { label: 'Metric 600 × 600 mm grid', module: 600, mainTee: 3600, spacing: 1200, longCross: 1200, shortCross: 600, wallAngle: 3000 },
  imperial: { label: 'Imperial 2 × 2 ft grid (609.6 mm)', module: 609.6, mainTee: 3657.6, spacing: 1219.2, longCross: 1219.2, shortCross: 609.6, wallAngle: 3048 },
} as const

export function CeilingTileCalculator({ product }: { product?: CalculatorProduct }) {
  const [length, setLength] = useState(m('', 'ft'))
  const [width, setWidth] = useState(m('', 'ft'))
  const [preset, setPreset] = useState<keyof typeof GRID_PRESETS>(product?.widthMm && Math.abs(product.widthMm - 600) > 6 ? 'imperial' : 'metric')
  const [tile, setTile] = useState(m(String(product?.widthMm ?? 595), 'mm'))
  const [wastage, setWastage] = useState('5')
  const [withGrid, setWithGrid] = useState(true)
  const [includePrice, setIncludePrice] = useState(true)
  const g = GRID_PRESETS[preset]

  const { result, error, run } = useCalc(() =>
    estimateCeilingTiles({
      ceilingLength: toMeasure(length),
      ceilingWidth: toMeasure(width),
      tileLength: toMeasure(tile),
      tileWidth: toMeasure(tile),
      wastagePercent: Number(wastage),
      price: priceOf(product, includePrice),
      grid: withGrid
        ? {
            module: { value: g.module, unit: 'mm' },
            mainTeeLength: { value: g.mainTee, unit: 'mm' },
            mainTeeSpacing: { value: g.spacing, unit: 'mm' },
            longCrossTeeLength: { value: g.longCross, unit: 'mm' },
            shortCrossTeeLength: { value: g.shortCross, unit: 'mm' },
            wallAngleLength: { value: g.wallAngle, unit: 'mm' },
          }
        : undefined,
    }),
  )

  return (
    <CalcShell
      error={error}
      onSubmit={run}
      result={
        result ? (
          <ResultPanel cost={result.cost} notes={result.notes} product={product} quantityText={`${result.estimatedTiles} tiles (calculator estimate)`}>
            <ResultRow label="Ceiling area" value={`${result.ceilingAreaSqft} ft² · ${result.ceilingAreaSqm} m²`} />
            <ResultRow label="Grid module" value={result.moduleLabel === 'metric-600' ? '600 mm (metric)' : result.moduleLabel === 'imperial-2ft' ? '2 ft / 609.6 mm (imperial)' : `${result.moduleMm} mm`} />
            <ResultRow label="Grid layout" value={`${result.tilesAlongLength} × ${result.tilesAlongWidth} (${result.gridPositions} positions)`} />
            {result.grid ? (
              <>
                <ResultRow label="Main tees" value={result.grid.mainTeePieces} />
                <ResultRow label="Long cross tees" value={result.grid.longCrossTeePieces} />
                <ResultRow label="Short cross tees" value={result.grid.shortCrossTeePieces} />
                <ResultRow label="Wall angle" value={result.grid.wallAnglePieces} />
              </>
            ) : null}
            {result.cost?.packs ? <ResultRow label="Boxes" value={result.cost.packs} /> : null}
            <ResultRow label="Estimated tiles" strong value={result.estimatedTiles} />
          </ResultPanel>
        ) : null
      }
    >
      <Notice>
        “2 × 2” is used for two different systems: metric 600 mm grids (tiles about 595 mm) and imperial 2 ft grids (609.6 mm, tiles about 603 mm). They are not interchangeable — choose the grid you have or plan to install.
      </Notice>
      <div className="grid gap-5 sm:grid-cols-2">
        <MeasureInput label="Ceiling length" onChange={setLength} value={length} />
        <MeasureInput label="Ceiling width" onChange={setWidth} value={width} />
        <Field id="ct-grid" label="Grid system" required>
          <Select onChange={(e) => setPreset(e.target.value as keyof typeof GRID_PRESETS)} value={preset}>
            {Object.entries(GRID_PRESETS).map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </Select>
        </Field>
        <MeasureInput hint="Actual manufactured size" label="Tile size (square)" onChange={setTile} value={tile} />
        <WastageInput onChange={setWastage} value={wastage} />
      </div>
      <Checkbox checked={withGrid} label="Estimate grid components (main tees, cross tees, wall angle)" onChange={(e) => setWithGrid(e.target.checked)} />
      {product?.priceMinor != null ? <Checkbox checked={includePrice} label={`Estimate cost using the price of ${product.title}`} onChange={(e) => setIncludePrice(e.target.checked)} /> : null}
    </CalcShell>
  )
}

// ---------------------------------------------------------------------------
// 3. Wall panels
// ---------------------------------------------------------------------------

type OpeningState = { key: number; width: MeasureState; height: MeasureState; count: string }

export function WallPanelCalculator({ product }: { product?: CalculatorProduct }) {
  const [width, setWidth] = useState(m('', 'ft'))
  const [height, setHeight] = useState(m('', 'ft'))
  const [panelWidth, setPanelWidth] = useState(m(String(product?.effectiveWidthMm ?? product?.widthMm ?? 160), 'mm'))
  const [panelLength, setPanelLength] = useState(m(String(product?.lengthMm ?? 2900), 'mm'))
  const [openings, setOpenings] = useState<OpeningState[]>([])
  const [wastage, setWastage] = useState('10')
  const [includePrice, setIncludePrice] = useState(true)

  const { result, error, run } = useCalc(() =>
    estimateWallPanels({
      wallWidth: toMeasure(width),
      wallHeight: toMeasure(height),
      panelEffectiveWidth: toMeasure(panelWidth),
      panelLength: toMeasure(panelLength),
      openings: openings.map((o) => ({ width: toMeasure(o.width), height: toMeasure(o.height), count: Number(o.count || 1) })),
      wastagePercent: Number(wastage),
      price: priceOf(product, includePrice),
    }),
  )
  const update = (key: number, patch: Partial<OpeningState>) => setOpenings((list) => list.map((o) => (o.key === key ? { ...o, ...patch } : o)))

  return (
    <CalcShell
      error={error}
      onSubmit={run}
      result={
        result ? (
          <ResultPanel cost={result.cost} notes={result.notes} product={product} quantityText={`${result.estimatedPieces} panels (calculator estimate)`}>
            <ResultRow label="Wall area" value={`${result.grossAreaSqft} ft²`} />
            <ResultRow label="Openings" value={`− ${result.openingsAreaSqft} ft²`} />
            <ResultRow label="Net area" value={`${result.netAreaSqft} ft² · ${result.netAreaSqm} m²`} />
            <ResultRow label="Coverage incl. wastage" value={`${result.requiredCoverageSqft} ft²`} />
            {result.cost?.packs ? <ResultRow label="Boxes / packs" value={result.cost.packs} /> : null}
            <ResultRow label="Estimated panels" strong value={result.estimatedPieces} />
          </ResultPanel>
        ) : null
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <MeasureInput label="Wall width" onChange={setWidth} value={width} />
        <MeasureInput label="Wall height" onChange={setHeight} value={height} />
        <MeasureInput label="Panel effective width" onChange={setPanelWidth} value={panelWidth} />
        <MeasureInput label="Panel length" onChange={setPanelLength} value={panelLength} />
        <WastageInput onChange={setWastage} value={wastage} />
      </div>
      <fieldset className="space-y-4">
        <legend className="text-sm font-medium">Doors, windows and other openings</legend>
        {openings.map((o, i) => (
          <div className="grid items-end gap-3 border border-sand bg-white p-4 sm:grid-cols-[1fr_1fr_5rem_auto]" key={o.key}>
            <MeasureInput label={`Opening ${i + 1} width`} onChange={(v) => update(o.key, { width: v })} value={o.width} />
            <MeasureInput label="Height" onChange={(v) => update(o.key, { height: v })} value={o.height} />
            <Field id={`op-count-${o.key}`} label="Count">
              <Input inputMode="numeric" min={1} onChange={(e) => update(o.key, { count: e.target.value })} type="number" value={o.count} />
            </Field>
            <Button aria-label={`Remove opening ${i + 1}`} onClick={() => setOpenings((l) => l.filter((x) => x.key !== o.key))} size="icon" type="button" variant="ghost">
              <Trash2 aria-hidden className="size-4" />
            </Button>
          </div>
        ))}
        <Button onClick={() => setOpenings((l) => [...l, { key: Date.now(), width: m('3', 'ft'), height: m('7', 'ft'), count: '1' }])} size="sm" type="button" variant="secondary">
          <Plus aria-hidden className="size-4" /> Add opening
        </Button>
      </fieldset>
      {product?.priceMinor != null ? <Checkbox checked={includePrice} label={`Estimate cost using the price of ${product.title}`} onChange={(e) => setIncludePrice(e.target.checked)} /> : null}
    </CalcShell>
  )
}

// ---------------------------------------------------------------------------
// 4. Glass / partition enquiry
// ---------------------------------------------------------------------------

const HARDWARE = ['Floor spring', 'Patch fittings', 'Pull handles', 'Lock', 'Door closer', 'Sliding track', 'Frosted film / manifestation']

export function PartitionEstimator() {
  const [length, setLength] = useState(m('', 'ft'))
  const [height, setHeight] = useState(m('', 'ft'))
  const [doors, setDoors] = useState('1')
  const [glassType, setGlassType] = useState('Clear tempered')
  const [thickness, setThickness] = useState('')
  const [frameType, setFrameType] = useState('Aluminium framed')
  const [hardware, setHardware] = useState<string[]>([])
  const [location, setLocation] = useState('Office interior')

  const { result, error, run } = useCalc(() =>
    preparePartitionEnquiry({
      length: toMeasure(length),
      height: toMeasure(height),
      doors: Number(doors),
      glassType,
      thicknessPreferenceMm: thickness ? Number(thickness) : null,
      frameType,
      hardware,
      location,
    }),
  )
  const enquiryHref = useMemo(() => (result ? `/request-quote?details=${encodeURIComponent(result.summary)}` : '/request-quote'), [result])

  return (
    <CalcShell
      error={error}
      onSubmit={run}
      result={
        result ? (
          <section aria-live="polite" className="border border-sand bg-white p-6">
            <h3 className="eyebrow mb-3">Partition summary</h3>
            <dl>
              <ResultRow label="Partition area" strong value={`${result.areaSqft} ft²`} />
              <ResultRow label="In square metres" value={`${result.areaSqm} m²`} />
              <ResultRow label="Size" value={`${result.lengthMm} × ${result.heightMm} mm`} />
              <ResultRow label="Doors" value={result.doors} />
            </dl>
            <pre className="mt-4 whitespace-pre-wrap bg-ivory p-4 font-sans text-sm">{result.summary}</pre>
            <ul className="mt-4 space-y-1.5 text-sm text-muted">
              {result.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={enquiryHref}>Send as a quote request</ButtonLink>
              <ButtonLink href="/book-site-inspection" variant="secondary">Book a site inspection</ButtonLink>
            </div>
          </section>
        ) : null
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <MeasureInput label="Partition length" onChange={setLength} value={length} />
        <MeasureInput label="Partition height" onChange={setHeight} value={height} />
        <Field id="pt-doors" label="Number of doors" required>
          <Input inputMode="numeric" max={20} min={0} onChange={(e) => setDoors(e.target.value)} type="number" value={doors} />
        </Field>
        <Field id="pt-glass" label="Glass type" required>
          <Select onChange={(e) => setGlassType(e.target.value)} value={glassType}>
            {['Clear tempered', 'Frosted tempered', 'Laminated', 'Tinted tempered', 'Not sure'].map((v) => <option key={v}>{v}</option>)}
          </Select>
        </Field>
        <Field hint="Optional; our team will advise" id="pt-thick" label="Preferred thickness (mm)">
          <Select onChange={(e) => setThickness(e.target.value)} value={thickness}>
            <option value="">Not sure</option>
            {[6, 8, 10, 12].map((v) => <option key={v} value={v}>{v} mm</option>)}
          </Select>
        </Field>
        <Field id="pt-frame" label="Frame" required>
          <Select onChange={(e) => setFrameType(e.target.value)} value={frameType}>
            {['Aluminium framed', 'Frameless', 'Semi-frameless', 'Not sure'].map((v) => <option key={v}>{v}</option>)}
          </Select>
        </Field>
        <Field className="sm:col-span-2" id="pt-loc" label="Location / use" required>
          <Input onChange={(e) => setLocation(e.target.value)} value={location} />
        </Field>
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Hardware (optional)</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {HARDWARE.map((h) => (
            <Checkbox checked={hardware.includes(h)} key={h} label={h} onChange={(e) => setHardware((l) => (e.target.checked ? [...l, h] : l.filter((x) => x !== h)))} />
          ))}
        </div>
      </fieldset>
    </CalcShell>
  )
}

export function ProductCalculator({ kind, product }: { kind: 'ceiling' | 'ceiling-tiles' | 'wall-panels'; product: CalculatorProduct }) {
  return (
    <div>
      {kind === 'ceiling' ? <CeilingPanelCalculator product={product} /> : kind === 'ceiling-tiles' ? <CeilingTileCalculator product={product} /> : <WallPanelCalculator product={product} />}
      <p className="mt-4 text-sm text-muted">
        Need a different layout? <Link className="link-underline" href="/calculators">See all calculators</Link>.
      </p>
    </div>
  )
}
