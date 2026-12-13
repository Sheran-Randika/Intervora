'use client'

import { Download, RotateCw, Share } from 'lucide-react'
import { useEffect, useSyncExternalStore } from 'react'

import { Button } from '@/components/ui'

/* ------------------------------------------------------------------ */
/* Install prompt store                                                */
/* ------------------------------------------------------------------ */

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

let deferred: InstallPromptEvent | null = null
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    // Keep the browser's own mini-infobar quiet; we offer install in the menu.
    e.preventDefault()
    deferred = e as InstallPromptEvent
    emit()
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    emit()
  })
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

type InstallState = 'installed' | 'prompt' | 'ios' | 'none'

function installState(): InstallState {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true
  if (standalone) return 'installed'
  if (deferred) return 'prompt'
  // iOS Safari has no install prompt: explain the Share → Add to Home Screen route.
  const ua = navigator.userAgent
  const iOS = /iPad|iPhone|iPod/.test(ua) || (ua.includes('Mac') && navigator.maxTouchPoints > 1)
  if (iOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua)) return 'ios'
  return 'none'
}

/* ------------------------------------------------------------------ */
/* Components                                                          */
/* ------------------------------------------------------------------ */

/** Registers the service worker in production; removes stale ones in development. */
export function PwaRegister() {
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return
    if (process.env.NODE_ENV !== 'production') {
      // A worker left over from a production run would cache dev assets.
      navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()))
      return
    }
    const register = () => navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => undefined)
    if (document.readyState === 'complete') register()
    else window.addEventListener('load', register, { once: true })
  }, [])
  return null
}

/** "Install app" call-to-action for the mobile menu. Renders nothing when not applicable. */
export function InstallAppButton({ companyName }: { companyName: string }) {
  const state = useSyncExternalStore(subscribe, installState, () => 'none' as InstallState)

  if (state === 'prompt') {
    return (
      <Button
        className="w-full"
        onClick={async () => {
          const e = deferred
          if (!e) return
          await e.prompt()
          await e.userChoice
          deferred = null
          emit()
        }}
        variant="secondary"
      >
        <Download aria-hidden className="size-4" /> Install the {companyName} app
      </Button>
    )
  }
  if (state === 'ios') {
    return (
      <p className="flex items-start gap-2 border border-sand bg-white px-4 py-3 text-sm text-muted">
        <Share aria-hidden className="mt-0.5 size-4 shrink-0 text-charcoal" />
        <span>
          Install this app: tap <strong className="font-medium text-charcoal">Share</strong>, then <strong className="font-medium text-charcoal">Add to Home Screen</strong>.
        </span>
      </p>
    )
  }
  return null
}

export function RetryButton() {
  return (
    <Button onClick={() => window.location.reload()} size="lg">
      <RotateCw aria-hidden className="size-4" /> Try again
    </Button>
  )
}
