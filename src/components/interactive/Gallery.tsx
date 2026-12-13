'use client'

import { Dialog as DialogPrimitive } from 'radix-ui'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'

import { cn } from '@/lib/utils/cn'

export type GalleryImage = { url: string; large?: string | null; alt: string; caption?: string | null; width?: number | null; height?: number | null }

/** Accessible lightbox: focus-trapped dialog, arrow-key navigation, Esc to close. */
export function Lightbox({ images, index, onIndexChange, onClose }: { images: GalleryImage[]; index: number | null; onIndexChange: (i: number) => void; onClose: () => void }) {
  const open = index !== null
  const current = open ? images[index!] : null
  const go = useCallback((delta: number) => index !== null && onIndexChange((index + delta + images.length) % images.length), [index, images.length, onIndexChange])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, go])

  return (
    <DialogPrimitive.Root onOpenChange={(o) => !o && onClose()} open={open}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-charcoal/95" />
        <DialogPrimitive.Content aria-describedby={undefined} className="fixed inset-0 z-50 flex flex-col text-ivory outline-none">
          <DialogPrimitive.Title className="sr-only">Image {index !== null ? index + 1 : ''} of {images.length}</DialogPrimitive.Title>
          <div className="flex items-center justify-between p-4">
            <span className="text-sm text-sand">
              {index !== null ? index + 1 : ''} / {images.length}
            </span>
            <DialogPrimitive.Close aria-label="Close" className="inline-flex size-11 items-center justify-center hover:bg-white/10">
              <X aria-hidden className="size-5" />
            </DialogPrimitive.Close>
          </div>
          <div className="relative flex-1">
            {current ? <Image alt={current.alt} className="object-contain" fill sizes="100vw" src={current.large ?? current.url} /> : null}
            {images.length > 1 ? (
              <>
                <button aria-label="Previous image" className="absolute left-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center bg-charcoal/60 hover:bg-charcoal" onClick={() => go(-1)} type="button">
                  <ChevronLeft aria-hidden className="size-6" />
                </button>
                <button aria-label="Next image" className="absolute right-2 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center bg-charcoal/60 hover:bg-charcoal" onClick={() => go(1)} type="button">
                  <ChevronRight aria-hidden className="size-6" />
                </button>
              </>
            ) : null}
          </div>
          {current?.caption ? <p className="p-4 text-center text-sm text-sand">{current.caption}</p> : <div className="h-6" />}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

/** Editorial masonry-style gallery grid that opens the lightbox. */
export function GalleryGrid({ images, className }: { images: GalleryImage[]; className?: string }) {
  const [index, setIndex] = useState<number | null>(null)
  if (!images.length) return null
  return (
    <>
      <ul className={cn('grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4', className)}>
        {images.map((img, i) => (
          <li className={cn(i % 5 === 0 && 'col-span-2 md:col-span-2 md:row-span-2')} key={`${img.url}-${i}`}>
            <button aria-label={`Open image ${i + 1}${img.alt ? `: ${img.alt}` : ''}`} className="group relative block aspect-[4/3] h-full w-full overflow-hidden bg-sand-200" onClick={() => setIndex(i)} type="button">
              <Image alt={img.alt} className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" fill sizes={i % 5 === 0 ? '(min-width: 768px) 66vw, 100vw' : '(min-width: 768px) 33vw, 50vw'} src={img.url} />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onIndexChange={setIndex} />
    </>
  )
}
