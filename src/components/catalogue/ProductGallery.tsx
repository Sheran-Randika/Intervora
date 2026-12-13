'use client'

import { Expand } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import { Lightbox, type GalleryImage } from '@/components/interactive/Gallery'
import { cn } from '@/lib/utils/cn'

export const VARIANT_EVENT = 'product:variant'

/**
 * PDP gallery: hover-zoom on pointer devices, full-screen lightbox everywhere,
 * thumbnails, and swaps to the selected variant's images.
 */
export function ProductGallery({ images, variantImages, title }: { images: GalleryImage[]; variantImages: Record<number, GalleryImage[]>; title: string }) {
  const [variantId, setVariantId] = useState<number | null>(null)
  const list = (variantId && variantImages[variantId]?.length ? variantImages[variantId] : images) ?? []
  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  const [lightbox, setLightbox] = useState<number | null>(null)

  useEffect(() => {
    const onVariant = (e: Event) => {
      setVariantId((e as CustomEvent<number | null>).detail)
      setActive(0)
    }
    window.addEventListener(VARIANT_EVENT, onVariant)
    return () => window.removeEventListener(VARIANT_EVENT, onVariant)
  }, [])

  const current = list[active] ?? list[0]
  if (!current) return <div aria-label={`${title} – image coming soon`} className="aspect-square bg-sand-200" role="img" />

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      {list.length > 1 ? (
        <ul aria-label="Product images" className="flex gap-2 overflow-x-auto md:w-20 md:flex-col">
          {list.map((img, i) => (
            <li className="shrink-0" key={`${img.url}-${i}`}>
              <button
                aria-current={i === active}
                aria-label={`Show image ${i + 1}`}
                className={cn('relative block size-16 overflow-hidden border-2 md:size-20', i === active ? 'border-charcoal' : 'border-transparent hover:border-sand')}
                onClick={() => setActive(i)}
                type="button"
              >
                <Image alt="" className="object-cover" fill sizes="80px" src={img.url} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="relative flex-1">
        <button
          aria-label="Open full-screen image"
          className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden bg-sand-200"
          onClick={() => setLightbox(active)}
          onPointerLeave={() => setZoom(null)}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse') return
            const r = e.currentTarget.getBoundingClientRect()
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
          }}
          type="button"
        >
          <Image
            alt={current.alt || title}
            className="object-cover transition-transform duration-200"
            fetchPriority="high"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            src={current.large ?? current.url}
            style={zoom ? { transform: 'scale(2)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          />
          <span className="absolute bottom-3 right-3 inline-flex size-10 items-center justify-center bg-white/90 text-charcoal">
            <Expand aria-hidden className="size-4" />
          </span>
        </button>
      </div>
      <Lightbox images={list} index={lightbox} onClose={() => setLightbox(null)} onIndexChange={setLightbox} />
    </div>
  )
}
