'use client'

import { useRef, useSyncExternalStore } from 'react'

/**
 * Background video for the hero. Loads only on capable connections, never when
 * the user prefers reduced motion or data saving; the poster image (rendered
 * by the server as the LCP element) stays visible underneath.
 */
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

function videoAllowed() {
  if (window.matchMedia(REDUCED_MOTION).matches) return false
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  return !(conn?.saveData || (conn?.effectiveType && /2g/.test(conn.effectiveType)))
}

export function HeroVideo({ src, mobileSrc }: { src: string; mobileSrc?: string | null }) {
  const enabled = useSyncExternalStore(subscribeMotion, videoAllowed, () => false)
  const ref = useRef<HTMLVideoElement>(null)

  if (!enabled) return null
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  return (
    <video
      aria-hidden
      autoPlay
      className="absolute inset-0 h-full w-full object-cover"
      loop
      muted
      playsInline
      preload="none"
      ref={ref}
      src={isMobile && mobileSrc ? mobileSrc : src}
    />
  )
}
