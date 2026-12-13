'use client'

import { GitCompareArrows, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

import { cn } from '@/lib/utils/cn'

/** Product comparison list (max 4), kept in localStorage – a UI preference, not business data. */
const KEY = 'compare-products'
const EVENT = 'compare:updated'
const MAX = 4
type Item = { id: number; title: string }

function read(): Item[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(v) ? v.slice(0, MAX) : []
  } catch {
    return []
  }
}
function write(items: Item[]) {
  localStorage.setItem(KEY, JSON.stringify(items))
  window.dispatchEvent(new Event(EVENT))
}

function useCompare() {
  const [items, setItems] = useState<Item[]>([])
  useEffect(() => {
    const sync = () => setItems(read())
    sync()
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  return items
}

export function CompareToggle({ id, title, className }: { id: number; title: string; className?: string }) {
  const items = useCompare()
  const on = items.some((i) => i.id === id)
  return (
    <button
      aria-pressed={on}
      className={cn('relative z-10 inline-flex items-center gap-1.5 text-xs text-muted hover:text-charcoal', on && 'text-charcoal', className)}
      onClick={() => {
        if (on) return write(items.filter((i) => i.id !== id))
        if (items.length >= MAX) return toast.error(`You can compare up to ${MAX} products.`)
        write([...items, { id, title }])
      }}
      type="button"
    >
      <GitCompareArrows aria-hidden className="size-3.5" />
      {on ? 'Comparing' : 'Compare'}
      <span className="sr-only"> {title}</span>
    </button>
  )
}

export function CompareBar() {
  const items = useCompare()
  if (items.length === 0) return null
  return (
    <div className="fixed inset-x-0 bottom-[var(--tabbar-h)] z-40 pb-[var(--fixed-bottom-pad)] border-t border-sand bg-white/95 backdrop-blur" role="region" aria-label="Product comparison">
      <div className="container-x flex flex-wrap items-center gap-3 py-3">
        <ul className="flex flex-1 flex-wrap gap-2">
          {items.map((i) => (
            <li className="inline-flex items-center gap-1 border border-sand px-3 py-1.5 text-sm" key={i.id}>
              <span className="max-w-40 truncate">{i.title}</span>
              <button aria-label={`Remove ${i.title} from comparison`} className="p-0.5 hover:text-error" onClick={() => write(items.filter((x) => x.id !== i.id))} type="button">
                <X aria-hidden className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
        <button className="text-sm underline underline-offset-4" onClick={() => write([])} type="button">Clear</button>
        <Link
          aria-disabled={items.length < 2}
          className={cn('inline-flex h-11 items-center bg-charcoal px-5 text-sm font-medium text-ivory', items.length < 2 && 'pointer-events-none opacity-50')}
          href={`/products/compare?ids=${items.map((i) => i.id).join(',')}`}
        >
          Compare {items.length}
        </Link>
      </div>
    </div>
  )
}
