import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export const CALCULATORS = [
  { key: 'ceiling', href: '/calculators/ceiling', title: 'Ceiling panel calculator', body: 'UPVC, PVC and i-Panel ceilings: panel count by room size, panel length and direction.' },
  { key: 'ceiling-tiles', href: '/calculators/ceiling-tiles', title: '2 × 2 ceiling tile calculator', body: 'Tiles plus main tees, cross tees and wall angle for metric 600 mm or imperial 2 ft grids.' },
  { key: 'wall-panels', href: '/calculators/wall-panels', title: 'Wall panel calculator', body: 'Panels for feature walls and cladding, with doors and windows deducted.' },
  { key: 'partitions', href: '/calculators/partitions', title: 'Glass partition estimator', body: 'Prepare a partition enquiry: area, doors, glass and hardware preferences.' },
] as const

export function CalculatorLinks({ only }: { only?: string }) {
  const list = only ? CALCULATORS.filter((c) => c.key === only) : CALCULATORS
  return (
    <ul className="grid gap-px bg-sand sm:grid-cols-2">
      {list.map((c) => (
        <li className="bg-ivory" key={c.key}>
          <Link className="group flex h-full flex-col gap-3 p-6 transition-colors hover:bg-white md:p-8" href={c.href}>
            <span className="font-heading text-lg font-semibold">{c.title}</span>
            <span className="text-sm text-muted">{c.body}</span>
            <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-bronze-700">
              Open calculator <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
