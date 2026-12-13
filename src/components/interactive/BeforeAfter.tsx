'use client'

import Image from 'next/image'
import { useCallback, useRef, useState } from 'react'

type Img = { url: string; alt: string }

/**
 * Draggable before/after comparison. Pointer, touch and keyboard accessible:
 * the divider is a slider (arrow keys ±5 %, Home/End, PageUp/PageDown ±20 %).
 */
export function BeforeAfter({ before, after, label, priority }: { before: Img; after: Img; label?: string | null; priority?: boolean }) {
  const [pos, setPos] = useState(50)
  const box = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const setFromX = useCallback((clientX: number) => {
    const rect = box.current?.getBoundingClientRect()
    if (!rect) return
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)))
  }, [])

  const onKey = (e: React.KeyboardEvent) => {
    const step: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 }
    if (e.key in step) {
      e.preventDefault()
      setPos((p) => Math.min(100, Math.max(0, p + step[e.key])))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setPos(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setPos(100)
    }
  }

  return (
    <figure>
      <div
        className="relative aspect-[4/3] select-none overflow-hidden bg-sand-200 md:aspect-[16/9]"
        onPointerDown={(e) => {
          dragging.current = true
          ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
          setFromX(e.clientX)
        }}
        onPointerMove={(e) => dragging.current && setFromX(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        ref={box}
        style={{ touchAction: 'pan-y' }}
      >
        <Image alt={after.alt || 'After'} className="object-cover" fill priority={priority} sizes="(min-width: 1024px) 70vw, 100vw" src={after.url} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image alt={before.alt || 'Before'} className="object-cover" fill sizes="(min-width: 1024px) 70vw, 100vw" src={before.url} />
        </div>
        <span className="pointer-events-none absolute left-4 top-4 bg-charcoal/80 px-2.5 py-1 text-xs uppercase tracking-[0.14em] text-ivory">Before</span>
        <span className="pointer-events-none absolute right-4 top-4 bg-ivory/90 px-2.5 py-1 text-xs uppercase tracking-[0.14em] text-charcoal">After</span>
        <div
          aria-label={`${label ? `${label}: ` : ''}before and after comparison`}
          aria-orientation="horizontal"
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% before image shown`}
          className="absolute inset-y-0 z-10 -ml-6 flex w-12 cursor-ew-resize items-center justify-center focus:outline-none focus-visible:[&>span]:outline-2 focus-visible:[&>span]:outline-bronze"
          onKeyDown={onKey}
          role="slider"
          style={{ left: `${pos}%` }}
          tabIndex={0}
        >
          <span aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-ivory" />
          <span aria-hidden className="relative flex size-11 items-center justify-center rounded-full bg-ivory text-charcoal shadow-lg">
            <svg fill="none" height="14" viewBox="0 0 24 14" width="24">
              <path d="M7 1 1 7l6 6M17 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </div>
      </div>
      {label ? <figcaption className="mt-3 text-sm text-muted">{label}</figcaption> : null}
    </figure>
  )
}
