import { describe, expect, it } from 'vitest'

import {
  classifyModule,
  estimateCeilingPanels,
  estimateCeilingTiles,
  estimateWallPanels,
  preparePartitionEnquiry,
} from '@/lib/calculators'
import { feetInchesToMm, mm2ToSqft, safeCeil, toMm } from '@/lib/units'

describe('units', () => {
  it('converts exactly', () => {
    expect(toMm(1, 'ft')).toBeCloseTo(304.8, 10)
    expect(toMm(1, 'in')).toBeCloseTo(25.4, 10)
    expect(feetInchesToMm(10, 6)).toBeCloseTo(3200.4, 10)
    expect(mm2ToSqft(304.8 * 304.8)).toBeCloseTo(1, 10)
  })

  it('ceil tolerates float noise', () => {
    expect(safeCeil(9.0000000001)).toBe(9)
    expect(safeCeil(9.01)).toBe(10)
  })

  it('rejects negative lengths', () => {
    expect(() => toMm(-1, 'm')).toThrow()
  })
})

describe('ceiling panel calculator', () => {
  const base = {
    roomLength: { value: 12, unit: 'ft' as const },
    roomWidth: { value: 10, unit: 'ft' as const },
    panelEffectiveWidth: { value: 8, unit: 'in' as const },
    availablePanelLengths: [
      { value: 10, unit: 'ft' as const },
      { value: 12, unit: 'ft' as const },
    ],
    orientation: 'along-length' as const,
    wastagePercent: 0,
  }

  it('computes area and a layout-based count', () => {
    const r = estimateCeilingPanels(base)
    expect(r.ceilingAreaSqft).toBe(120)
    // 10 ft width / 8 in = 15 rows; 12 ft panels fit each 12 ft run exactly.
    expect(r.rows).toBe(15)
    expect(r.chosenPanelLengthMm).toBeCloseTo(3657.6, 6)
    expect(r.piecesPerRow).toBe(1)
    expect(r.estimatedPieces).toBe(15)
  })

  it('applies wastage', () => {
    const r = estimateCeilingPanels({ ...base, wastagePercent: 10 })
    expect(r.estimatedPieces).toBe(17) // ceil(15 × 1.1 = 16.5)
  })

  it('chooses the length with least waste when runs need joins', () => {
    const r = estimateCeilingPanels({ ...base, roomLength: { value: 20, unit: 'ft' } })
    // 20 ft run: 2 × 10 ft = 0 waste beats 2 × 12 ft = 4 ft waste
    expect(r.chosenPanelLengthMm).toBeCloseTo(3048, 6)
    expect(r.piecesPerRow).toBe(2)
    expect(r.notes.some((n) => n.includes('joints'))).toBe(true)
  })

  it('costs area-priced panels by whole pieces purchased', () => {
    const r = estimateCeilingPanels({ ...base, price: { priceMinor: 45000, pricingUnit: 'sqft' } })
    // 15 panels × (12 ft × 8 in = 8 ft²) = 120 ft² × Rs. 450
    expect(r.cost?.purchasedMeasure).toBe(120)
    expect(r.cost?.materialCostMinor).toBe(5400000)
  })

  it('costs pack-priced products by packs', () => {
    const r = estimateCeilingPanels({ ...base, price: { priceMinor: 1000000, pricingUnit: 'box', piecesPerPack: 6 } })
    expect(r.cost?.packs).toBe(3)
    expect(r.cost?.materialCostMinor).toBe(3000000)
  })

  it('estimates edge profiles from the perimeter', () => {
    const r = estimateCeilingPanels({ ...base, edgeProfileLength: { value: 10, unit: 'ft' } })
    // perimeter 44 ft × 1.05 / 10 ft = 4.62 → 5
    expect(r.edgeProfilePieces).toBe(5)
  })

  it('validates inputs', () => {
    expect(() => estimateCeilingPanels({ ...base, wastagePercent: 80 })).toThrow()
    expect(() => estimateCeilingPanels({ ...base, availablePanelLengths: [] })).toThrow()
  })
})

describe('2×2 ceiling tile calculator', () => {
  it('distinguishes metric and imperial grids', () => {
    expect(classifyModule(600)).toBe('metric-600')
    expect(classifyModule(609.6)).toBe('imperial-2ft')
  })

  it('infers an imperial module for nominal 2 ft tiles', () => {
    const r = estimateCeilingTiles({
      ceilingLength: { value: 20, unit: 'ft' },
      ceilingWidth: { value: 12, unit: 'ft' },
      tileLength: { value: 603, unit: 'mm' },
      tileWidth: { value: 603, unit: 'mm' },
      wastagePercent: 0,
    })
    expect(r.moduleLabel).toBe('imperial-2ft')
    expect(r.gridPositions).toBe(10 * 6)
  })

  it('counts metric tiles with partial edges as full tiles', () => {
    const r = estimateCeilingTiles({
      ceilingLength: { value: 6.1, unit: 'm' },
      ceilingWidth: { value: 3.6, unit: 'm' },
      tileLength: { value: 595, unit: 'mm' },
      tileWidth: { value: 595, unit: 'mm' },
      wastagePercent: 5,
    })
    expect(r.moduleLabel).toBe('metric-600')
    expect(r.tilesAlongLength).toBe(11)
    expect(r.tilesAlongWidth).toBe(6)
    expect(r.estimatedTiles).toBe(70) // ceil(66 × 1.05 = 69.3)
  })

  it('computes preliminary grid components when system data is supplied', () => {
    const r = estimateCeilingTiles({
      ceilingLength: { value: 6, unit: 'm' },
      ceilingWidth: { value: 3.6, unit: 'm' },
      tileLength: { value: 595, unit: 'mm' },
      tileWidth: { value: 595, unit: 'mm' },
      wastagePercent: 0,
      grid: {
        module: { value: 600, unit: 'mm' },
        mainTeeLength: { value: 3600, unit: 'mm' },
        mainTeeSpacing: { value: 1200, unit: 'mm' },
        longCrossTeeLength: { value: 1200, unit: 'mm' },
        shortCrossTeeLength: { value: 600, unit: 'mm' },
        wallAngleLength: { value: 3000, unit: 'mm' },
      },
    })
    expect(r.grid).toBeDefined()
    expect(r.grid!.mainTeePieces).toBe(4) // 2 lines × 6 m / 3.6 m
    expect(r.grid!.wallAnglePieces).toBe(7) // 19.2 m / 3 m
  })

  it('rejects tiles larger than the grid module', () => {
    expect(() =>
      estimateCeilingTiles({
        ceilingLength: { value: 3, unit: 'm' },
        ceilingWidth: { value: 3, unit: 'm' },
        tileLength: { value: 603, unit: 'mm' },
        tileWidth: { value: 603, unit: 'mm' },
        wastagePercent: 0,
        grid: {
          module: { value: 600, unit: 'mm' },
          mainTeeLength: { value: 3600, unit: 'mm' },
          mainTeeSpacing: { value: 1200, unit: 'mm' },
          longCrossTeeLength: { value: 1200, unit: 'mm' },
          wallAngleLength: { value: 3000, unit: 'mm' },
        },
      }),
    ).toThrow()
  })
})

describe('wall panel calculator', () => {
  it('deducts openings and applies wastage', () => {
    const r = estimateWallPanels({
      wallWidth: { value: 12, unit: 'ft' },
      wallHeight: { value: 9, unit: 'ft' },
      openings: [{ width: { value: 3, unit: 'ft' }, height: { value: 7, unit: 'ft' }, count: 1 }],
      panelEffectiveWidth: { value: 1, unit: 'ft' },
      panelLength: { value: 9, unit: 'ft' },
      wastagePercent: 10,
    })
    expect(r.grossAreaSqft).toBe(108)
    expect(r.openingsAreaSqft).toBe(21)
    expect(r.netAreaSqft).toBe(87)
    expect(r.estimatedPieces).toBe(11) // 87 × 1.1 / 9 = 10.63
  })

  it('rejects openings larger than the wall', () => {
    expect(() =>
      estimateWallPanels({
        wallWidth: { value: 2, unit: 'm' },
        wallHeight: { value: 2, unit: 'm' },
        openings: [{ width: { value: 3, unit: 'm' }, height: { value: 2, unit: 'm' } }],
        panelEffectiveWidth: { value: 200, unit: 'mm' },
        panelLength: { value: 2.9, unit: 'm' },
        wastagePercent: 0,
      }),
    ).toThrow()
  })
})

describe('partition enquiry', () => {
  it('summarises without making engineering decisions', () => {
    const r = preparePartitionEnquiry({
      length: { value: 4, unit: 'm' },
      height: { value: 2.7, unit: 'm' },
      doors: 1,
      glassType: 'Clear tempered',
      thicknessPreferenceMm: 10,
      frameType: 'Frameless',
      hardware: ['Patch fittings'],
      location: 'Office, Colombo',
    })
    expect(r.areaSqm).toBe(10.8)
    expect(r.summary).toContain('10 mm (preference)')
    expect(r.notes.join(' ')).toContain('not an engineering specification')
  })
})
