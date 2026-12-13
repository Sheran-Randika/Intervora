/**
 * Material estimation algorithms.
 *
 * These are *preliminary estimates* for enquiry and budgeting purposes. They are
 * area/layout based and do not produce cutting lists. Every result carries
 * human-readable `notes` that the UI must display.
 *
 * All lengths are accepted with an explicit unit and converted to millimetres.
 */
import { multiply, multiplyMilli, type Minor } from '@/lib/money'
import { isCountUnit, type PricingUnit } from '@/lib/pricing/units'
import {
  type LengthUnit,
  mm2ToSqft,
  mm2ToSqm,
  round,
  safeCeil,
  toMm,
} from '@/lib/units'

export type Measure = { value: number; unit: LengthUnit }

export type PriceInput = {
  priceMinor: Minor
  pricingUnit: PricingUnit
  /** Pieces per box/pack/bundle when the product is sold in packs. */
  piecesPerPack?: number | null
}

export type CostBreakdown = {
  /** Area or length actually purchased (pieces × piece size) in the pricing unit. */
  purchasedMeasure?: number
  materialCostMinor: Minor
  basis: string
}

function assertPositive(n: number, label: string) {
  if (!Number.isFinite(n) || n <= 0) throw new RangeError(`${label} must be greater than zero`)
}

function assertWastage(pct: number) {
  if (!Number.isFinite(pct) || pct < 0 || pct > 50) {
    throw new RangeError('Wastage must be between 0 and 50 %')
  }
}

/** Integer milli-units of a pricing unit contained in `pieces` pieces of the given size. */
function purchasedMilli(pricingUnit: PricingUnit, pieces: number, pieceAreaMm2: number, pieceLengthMm: number) {
  switch (pricingUnit) {
    case 'sqft':
      return Math.round(mm2ToSqft(pieceAreaMm2) * 1000) * pieces
    case 'sqm':
      return Math.round(mm2ToSqm(pieceAreaMm2) * 1000) * pieces
    case 'running-ft':
      return Math.round((pieceLengthMm / 304.8) * 1000) * pieces
    case 'metre':
      return Math.round(pieceLengthMm) * pieces // 1 m = 1000 mm = 1000 milli-metres
    default:
      return 0
  }
}

export function costFor(args: {
  price: PriceInput
  pieces: number
  pieceAreaMm2: number
  pieceLengthMm: number
}): CostBreakdown & { packs?: number } {
  const { price, pieces, pieceAreaMm2, pieceLengthMm } = args
  const packs = price.piecesPerPack && price.piecesPerPack > 1 ? safeCeil(pieces / price.piecesPerPack) : undefined

  if (isCountUnit(price.pricingUnit)) {
    const perPackUnit = price.pricingUnit === 'box' || price.pricingUnit === 'bundle'
    if (perPackUnit) {
      const count = packs ?? pieces
      return { packs: count, materialCostMinor: multiply(price.priceMinor, count), basis: `${count} × ${price.pricingUnit}` }
    }
    return { packs, materialCostMinor: multiply(price.priceMinor, pieces), basis: `${pieces} × ${price.pricingUnit}` }
  }

  // Area/length pricing: whole pieces are purchased, so cost follows purchased measure.
  const effectivePieces = packs && price.piecesPerPack ? packs * price.piecesPerPack : pieces
  const milli = purchasedMilli(price.pricingUnit, effectivePieces, pieceAreaMm2, pieceLengthMm)
  return {
    packs,
    purchasedMeasure: milli / 1000,
    materialCostMinor: multiplyMilli(price.priceMinor, milli),
    basis: `${round(milli / 1000, 2)} ${price.pricingUnit} purchased`,
  }
}

// ---------------------------------------------------------------------------
// 1. Strip / plank ceiling panels (UPVC, PVC, i-Panel style)
// ---------------------------------------------------------------------------

export type CeilingPanelInput = {
  roomLength: Measure
  roomWidth: Measure
  /** Effective (installed) coverage width of one panel – excludes the tongue. */
  panelEffectiveWidth: Measure
  /** Lengths the panel is available in. The best fit per run is chosen. */
  availablePanelLengths: Measure[]
  /** `along-length`: panels run parallel to the room length. */
  orientation: 'along-length' | 'along-width'
  wastagePercent: number
  price?: PriceInput
  /** Length of one finishing profile (wall angle / L-trim). */
  edgeProfileLength?: Measure
}

export type CeilingPanelResult = {
  ceilingAreaSqft: number
  ceilingAreaSqm: number
  rows: number
  chosenPanelLengthMm: number
  piecesPerRow: number
  layoutPieces: number
  areaBasedPieces: number
  estimatedPieces: number
  requiredCoverageSqft: number
  edgeProfilePieces?: number
  perimeterMm: number
  cost?: CostBreakdown & { packs?: number }
  notes: string[]
}

export function estimateCeilingPanels(input: CeilingPanelInput): CeilingPanelResult {
  const L = toMm(input.roomLength.value, input.roomLength.unit)
  const W = toMm(input.roomWidth.value, input.roomWidth.unit)
  const pw = toMm(input.panelEffectiveWidth.value, input.panelEffectiveWidth.unit)
  assertPositive(L, 'Room length')
  assertPositive(W, 'Room width')
  assertPositive(pw, 'Panel effective width')
  assertWastage(input.wastagePercent)
  if (input.availablePanelLengths.length === 0) throw new RangeError('At least one panel length is required')
  const lengths = input.availablePanelLengths.map((m) => toMm(m.value, m.unit))
  lengths.forEach((l) => assertPositive(l, 'Panel length'))

  const run = input.orientation === 'along-length' ? L : W
  const across = input.orientation === 'along-length' ? W : L
  const rows = safeCeil(across / pw)

  // Choose the panel length that minimises purchased length per row.
  let best = { length: lengths[0], perRow: Infinity, waste: Infinity }
  for (const len of lengths) {
    const perRow = safeCeil(run / len)
    const waste = perRow * len - run
    if (waste < best.waste || (waste === best.waste && perRow < best.perRow)) best = { length: len, perRow, waste }
  }

  const layoutPieces = rows * best.perRow
  const areaMm2 = L * W
  const pieceAreaMm2 = pw * best.length
  const factor = 1 + input.wastagePercent / 100
  const areaBasedPieces = safeCeil((areaMm2 * factor) / pieceAreaMm2)
  const wastageOnLayout = safeCeil(layoutPieces * factor)
  const estimatedPieces = Math.max(wastageOnLayout, areaBasedPieces)

  const perimeterMm = 2 * (L + W)
  const notes = [
    'Area-based approximation for budgeting; not a cutting list.',
    `Panels assumed to run ${input.orientation === 'along-length' ? 'parallel to the room length' : 'parallel to the room width'}.`,
    'Final quantities are confirmed after site measurement (bulkheads, light fittings and wall irregularities change cut patterns).',
  ]
  if (best.perRow > 1) notes.push('Runs longer than the selected panel length need joints; joint positions affect wastage.')

  let edgeProfilePieces: number | undefined
  if (input.edgeProfileLength) {
    const pl = toMm(input.edgeProfileLength.value, input.edgeProfileLength.unit)
    assertPositive(pl, 'Profile length')
    edgeProfilePieces = safeCeil((perimeterMm * 1.05) / pl)
  }

  const cost = input.price
    ? costFor({ price: input.price, pieces: estimatedPieces, pieceAreaMm2, pieceLengthMm: best.length })
    : undefined

  return {
    ceilingAreaSqft: round(mm2ToSqft(areaMm2)),
    ceilingAreaSqm: round(mm2ToSqm(areaMm2)),
    rows,
    chosenPanelLengthMm: best.length,
    piecesPerRow: best.perRow,
    layoutPieces,
    areaBasedPieces,
    estimatedPieces,
    requiredCoverageSqft: round(mm2ToSqft(areaMm2 * factor)),
    edgeProfilePieces,
    perimeterMm,
    cost,
    notes,
  }
}

// ---------------------------------------------------------------------------
// 2. Suspended (2×2 / 600×600) ceiling tiles and grid
// ---------------------------------------------------------------------------

export type GridSystemInput = {
  /** Grid module the tiles sit in, e.g. 600 mm (metric) or 2 ft = 609.6 mm (imperial). */
  module: Measure
  mainTeeLength: Measure
  mainTeeSpacing: Measure
  longCrossTeeLength: Measure
  shortCrossTeeLength?: Measure
  wallAngleLength: Measure
}

export type CeilingTileInput = {
  ceilingLength: Measure
  ceilingWidth: Measure
  /** Actual tile size as manufactured (e.g. 595×595 or 603×603 mm). */
  tileLength: Measure
  tileWidth: Measure
  wastagePercent: number
  grid?: GridSystemInput
  price?: PriceInput
}

export type CeilingTileResult = {
  ceilingAreaSqft: number
  ceilingAreaSqm: number
  moduleMm: number
  moduleLabel: 'metric-600' | 'imperial-2ft' | 'custom'
  tilesAlongLength: number
  tilesAlongWidth: number
  gridPositions: number
  estimatedTiles: number
  grid?: {
    mainTeePieces: number
    longCrossTeePieces: number
    shortCrossTeePieces: number
    wallAnglePieces: number
  }
  cost?: CostBreakdown & { packs?: number }
  notes: string[]
}

export function classifyModule(moduleMm: number): CeilingTileResult['moduleLabel'] {
  if (Math.abs(moduleMm - 600) < 0.5) return 'metric-600'
  if (Math.abs(moduleMm - 609.6) < 0.5) return 'imperial-2ft'
  return 'custom'
}

export function estimateCeilingTiles(input: CeilingTileInput): CeilingTileResult {
  const L = toMm(input.ceilingLength.value, input.ceilingLength.unit)
  const W = toMm(input.ceilingWidth.value, input.ceilingWidth.unit)
  const tl = toMm(input.tileLength.value, input.tileLength.unit)
  const tw = toMm(input.tileWidth.value, input.tileWidth.unit)
  assertPositive(L, 'Ceiling length')
  assertPositive(W, 'Ceiling width')
  assertPositive(tl, 'Tile length')
  assertPositive(tw, 'Tile width')
  assertWastage(input.wastagePercent)

  // The tile sits in a grid module slightly larger than the tile itself.
  // Without grid data, infer the nearest standard module from the tile size.
  let moduleMm: number
  if (input.grid) {
    moduleMm = toMm(input.grid.module.value, input.grid.module.unit)
  } else {
    const size = Math.max(tl, tw)
    moduleMm = size > 600 && size <= 609.6 ? 609.6 : size <= 600 && size >= 590 ? 600 : size
  }
  if (Math.max(tl, tw) > moduleMm + 0.5) {
    throw new RangeError('Tile is larger than the grid module – check the tile and grid dimensions')
  }

  const along = safeCeil(L / moduleMm)
  const across = safeCeil(W / moduleMm)
  const gridPositions = along * across
  const estimatedTiles = safeCeil(gridPositions * (1 + input.wastagePercent / 100))
  const moduleLabel = classifyModule(moduleMm)

  const notes = [
    'Edge tiles are counted as full tiles because they are cut from full tiles.',
    'Preliminary estimate – confirm grid layout, light fittings and access panels at site inspection.',
  ]
  if (moduleLabel === 'imperial-2ft') {
    notes.push('Imperial grid (2 ft = 609.6 mm). Metric 600 × 600 mm tiles do not fit this grid correctly.')
  } else if (moduleLabel === 'metric-600') {
    notes.push('Metric grid (600 mm). Nominal 2 ft tiles (≈603 mm) do not fit a 600 mm grid.')
  }

  let grid: CeilingTileResult['grid']
  if (input.grid) {
    const g = input.grid
    const mainLen = toMm(g.mainTeeLength.value, g.mainTeeLength.unit)
    const spacing = toMm(g.mainTeeSpacing.value, g.mainTeeSpacing.unit)
    const longLen = toMm(g.longCrossTeeLength.value, g.longCrossTeeLength.unit)
    const wallLen = toMm(g.wallAngleLength.value, g.wallAngleLength.unit)
    ;[mainLen, spacing, longLen, wallLen].forEach((v) => assertPositive(v, 'Grid dimension'))
    if (Math.abs(longLen - spacing) > 1) {
      notes.push('Long cross tee length differs from the main tee spacing – grid counts assume they match.')
    }

    // Main tees run along the length, spaced across the width.
    const mainLines = Math.max(1, safeCeil(W / spacing) - 1)
    const mainTeePieces = safeCeil((mainLines * L) / mainLen)
    const bays = mainLines + 1
    const crossLinesPerBay = Math.max(0, along - 1)
    const longCrossTeePieces = bays * crossLinesPerBay
    const cellsPerSpacing = Math.max(1, Math.round(spacing / moduleMm))
    const shortCrossTeePieces = g.shortCrossTeeLength ? bays * along * Math.max(0, cellsPerSpacing - 1) : 0
    const wallAnglePieces = safeCeil((2 * (L + W)) / wallLen)
    grid = { mainTeePieces, longCrossTeePieces, shortCrossTeePieces, wallAnglePieces }
    notes.push('Grid quantities exclude hangers, wire and fixings, which depend on the slab height and structure.')
  }

  const cost = input.price
    ? costFor({ price: input.price, pieces: estimatedTiles, pieceAreaMm2: tl * tw, pieceLengthMm: tl })
    : undefined

  return {
    ceilingAreaSqft: round(mm2ToSqft(L * W)),
    ceilingAreaSqm: round(mm2ToSqm(L * W)),
    moduleMm,
    moduleLabel,
    tilesAlongLength: along,
    tilesAlongWidth: across,
    gridPositions,
    estimatedTiles,
    grid,
    cost,
    notes,
  }
}

// ---------------------------------------------------------------------------
// 3. Wall panels
// ---------------------------------------------------------------------------

export type Opening = { width: Measure; height: Measure; count?: number }

export type WallPanelInput = {
  wallWidth: Measure
  wallHeight: Measure
  openings: Opening[]
  panelEffectiveWidth: Measure
  panelLength: Measure
  wastagePercent: number
  price?: PriceInput
}

export type WallPanelResult = {
  grossAreaSqft: number
  openingsAreaSqft: number
  netAreaSqft: number
  netAreaSqm: number
  requiredCoverageSqft: number
  columns: number
  estimatedPieces: number
  cost?: CostBreakdown & { packs?: number }
  notes: string[]
}

export function estimateWallPanels(input: WallPanelInput): WallPanelResult {
  const W = toMm(input.wallWidth.value, input.wallWidth.unit)
  const H = toMm(input.wallHeight.value, input.wallHeight.unit)
  const pw = toMm(input.panelEffectiveWidth.value, input.panelEffectiveWidth.unit)
  const pl = toMm(input.panelLength.value, input.panelLength.unit)
  assertPositive(W, 'Wall width')
  assertPositive(H, 'Wall height')
  assertPositive(pw, 'Panel width')
  assertPositive(pl, 'Panel length')
  assertWastage(input.wastagePercent)

  const gross = W * H
  let openings = 0
  for (const o of input.openings) {
    const ow = toMm(o.width.value, o.width.unit)
    const oh = toMm(o.height.value, o.height.unit)
    const count = o.count ?? 1
    if (!Number.isInteger(count) || count < 0) throw new RangeError('Opening count must be a whole number')
    openings += ow * oh * count
  }
  if (openings >= gross) throw new RangeError('Openings cannot be larger than the wall')

  const net = gross - openings
  const factor = 1 + input.wastagePercent / 100
  const pieceArea = pw * pl
  const columns = safeCeil(W / pw)
  const piecesPerColumn = safeCeil(H / pl)
  // Area-based count with wastage applied to the net (opening-deducted) area.
  const estimatedPieces = safeCeil((net * factor) / pieceArea)

  const notes = ['Area-based estimate; openings are deducted from the wall area.']
  if (piecesPerColumn > 1) notes.push('The wall is taller than one panel – horizontal joints or a trim line will be needed.')
  notes.push('Offcuts around openings are covered by the wastage allowance; complex walls need site measurement.')

  const cost = input.price ? costFor({ price: input.price, pieces: estimatedPieces, pieceAreaMm2: pieceArea, pieceLengthMm: pl }) : undefined

  return {
    grossAreaSqft: round(mm2ToSqft(gross)),
    openingsAreaSqft: round(mm2ToSqft(openings)),
    netAreaSqft: round(mm2ToSqft(net)),
    netAreaSqm: round(mm2ToSqm(net)),
    requiredCoverageSqft: round(mm2ToSqft(net * factor)),
    columns,
    estimatedPieces,
    cost,
    notes,
  }
}

// ---------------------------------------------------------------------------
// 4. Glass / partition preliminary enquiry
// ---------------------------------------------------------------------------

export type PartitionInput = {
  length: Measure
  height: Measure
  doors: number
  glassType: string
  thicknessPreferenceMm?: number | null
  frameType: string
  hardware: string[]
  location: string
}

export type PartitionResult = {
  areaSqft: number
  areaSqm: number
  lengthMm: number
  heightMm: number
  doors: number
  summary: string
  notes: string[]
}

export function preparePartitionEnquiry(input: PartitionInput): PartitionResult {
  const L = toMm(input.length.value, input.length.unit)
  const H = toMm(input.height.value, input.height.unit)
  assertPositive(L, 'Partition length')
  assertPositive(H, 'Partition height')
  if (!Number.isInteger(input.doors) || input.doors < 0 || input.doors > 20) {
    throw new RangeError('Number of doors must be a whole number between 0 and 20')
  }
  const area = L * H
  const thickness = input.thicknessPreferenceMm ? `${input.thicknessPreferenceMm} mm (preference)` : 'to be advised'
  const summary = [
    `${round(mm2ToSqft(area))} ft² (${round(mm2ToSqm(area))} m²) partition, ${Math.round(L)} × ${Math.round(H)} mm`,
    `${input.doors} door(s)`,
    `Glass: ${input.glassType}, thickness ${thickness}`,
    `Frame: ${input.frameType}`,
    input.hardware.length ? `Hardware: ${input.hardware.join(', ')}` : null,
    `Location: ${input.location}`,
  ]
    .filter(Boolean)
    .join('\n')

  return {
    areaSqft: round(mm2ToSqft(area)),
    areaSqm: round(mm2ToSqm(area)),
    lengthMm: Math.round(L),
    heightMm: Math.round(H),
    doors: input.doors,
    summary,
    notes: [
      'This is a preliminary enquiry, not an engineering specification.',
      'Glass type, thickness, fixings and safety requirements are confirmed only after professional measurement and technical assessment.',
    ],
  }
}
