'use client'

import { ArrowRight, Clock, Loader2, Search, X } from 'lucide-react'
import { Dialog as DialogPrimitive } from 'radix-ui'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState, useTransition } from 'react'

import { searchAction } from '@/app/(frontend)/actions/search'
import type { SearchHit } from '@/lib/data/search'

const GROUPS: Record<string, string> = { products: 'Products', services: 'Services', projects: 'Projects', posts: 'Articles', guides: 'Installation guides' }
const RECENT_KEY = 'recent-searches'

function loadRecent(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]').slice(0, 6)
  } catch {
    return []
  }
}

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const router = useRouter()
  const [q, setQ] = useState('')
  const [hits, setHits] = useState<SearchHit[]>([])
  const [recent, setRecent] = useState<string[]>([])
  const [active, setActive] = useState(-1)
  const [pending, start] = useTransition()
  const reqId = useRef(0)

  const [wasOpen, setWasOpen] = useState(open)
  if (wasOpen !== open) {
    setWasOpen(open)
    if (open) setRecent(loadRecent())
  }

  // Debounced query
  useEffect(() => {
    const term = q.trim()
    if (term.length < 2) return
    const id = ++reqId.current
    const t = setTimeout(() => {
      start(async () => {
        const res = await searchAction(term)
        if (id === reqId.current) {
          setHits(res)
          setActive(-1)
        }
      })
    }, 250)
    return () => clearTimeout(t)
  }, [q])

  const grouped = useMemo(() => {
    const g: Record<string, SearchHit[]> = {}
    if (q.trim().length < 2) return g
    for (const h of hits) (g[h.kind] ??= []).push(h)
    return g
  }, [hits, q])
  const flat = useMemo(() => Object.values(grouped).flat(), [grouped])

  const remember = (term: string) => {
    const next = [term, ...loadRecent().filter((r) => r !== term)].slice(0, 6)
    localStorage.setItem(RECENT_KEY, JSON.stringify(next))
  }

  const go = (href: string) => {
    if (q.trim()) remember(q.trim())
    onOpenChange(false)
    router.push(href)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, flat.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, -1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (active >= 0 && flat[active]) go(flat[active].url)
      else if (q.trim()) go(`/search?q=${encodeURIComponent(q.trim())}`)
    }
  }

  return (
    <DialogPrimitive.Root onOpenChange={onOpenChange} open={open}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-charcoal/60" />
        <DialogPrimitive.Content className="fixed inset-x-0 top-0 z-50 mx-auto flex max-h-dvh w-full max-w-3xl flex-col bg-ivory shadow-2xl focus:outline-none md:top-[8vh] md:max-h-[80vh]">
          <DialogPrimitive.Title className="sr-only">Search</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">Search products, services, projects and articles</DialogPrimitive.Description>
          <div className="flex items-center gap-3 border-b border-sand px-5">
            {pending ? <Loader2 aria-hidden className="size-5 animate-spin text-muted" /> : <Search aria-hidden className="size-5 text-muted" />}
            <input
              aria-activedescendant={active >= 0 ? `search-hit-${active}` : undefined}
              aria-autocomplete="list"
              aria-controls="search-results"
              aria-expanded={flat.length > 0}
              aria-label="Search"
              autoFocus
              className="h-16 flex-1 bg-transparent text-lg outline-none placeholder:text-muted"
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Search panels, glass doors, projects…"
              role="combobox"
              value={q}
            />
            <DialogPrimitive.Close aria-label="Close search" className="inline-flex size-10 items-center justify-center hover:bg-sand-200">
              <X className="size-5" />
            </DialogPrimitive.Close>
          </div>

          <div className="overflow-y-auto px-2 py-3" id="search-results" role="listbox">
            {q.trim().length < 2 ? (
              recent.length ? (
                <div className="px-3">
                  <p className="eyebrow mb-2">Recent searches</p>
                  <ul>
                    {recent.map((r) => (
                      <li key={r}>
                        <button className="flex w-full items-center gap-3 px-2 py-2.5 text-left hover:bg-sand-200" onClick={() => setQ(r)} type="button">
                          <Clock aria-hidden className="size-4 text-muted" />
                          {r}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="px-5 py-6 text-muted">Start typing to search the catalogue, services, projects and guides.</p>
              )
            ) : flat.length === 0 && !pending ? (
              <p className="px-5 py-6 text-muted">No results for “{q}”. Try a broader term, or <Link className="link-underline" href="/request-quote" onClick={() => onOpenChange(false)}>ask us directly</Link>.</p>
            ) : (
              Object.entries(grouped).map(([kind, items]) => (
                <div className="mb-3" key={kind}>
                  <p className="eyebrow px-4 py-2">{GROUPS[kind] ?? kind}</p>
                  <ul>
                    {items.map((h) => {
                      const index = flat.indexOf(h)
                      return (
                        <li aria-selected={index === active} id={`search-hit-${index}`} key={`${kind}-${h.id}`} role="option">
                          <button
                            className={`flex w-full items-center gap-4 px-3 py-2.5 text-left ${index === active ? 'bg-sand-200' : 'hover:bg-sand-200'}`}
                            onClick={() => go(h.url)}
                            onMouseEnter={() => setActive(index)}
                            type="button"
                          >
                            <span className="relative size-12 shrink-0 overflow-hidden bg-sand-200">
                              {h.imageUrl ? <Image alt="" className="object-cover" fill sizes="48px" src={h.imageUrl} /> : null}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate font-medium">{h.title}</span>
                              {h.excerpt ? <span className="block truncate text-sm text-muted">{h.excerpt}</span> : null}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>
          {q.trim().length >= 2 ? (
            <button className="flex items-center justify-between border-t border-sand px-5 py-4 text-sm font-medium hover:bg-sand-200" onClick={() => go(`/search?q=${encodeURIComponent(q.trim())}`)} type="button">
              See all results for “{q.trim()}”
              <ArrowRight className="size-4" />
            </button>
          ) : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
