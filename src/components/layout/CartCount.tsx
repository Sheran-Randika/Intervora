'use client'

import { useSyncExternalStore } from 'react'

import { cn } from '@/lib/utils/cn'

export const CART_COUNT_COOKIE = 'cart-count'
export const CART_EVENT = 'cart:updated'

function readCount() {
  const match = document.cookie.match(new RegExp(`(?:^|; )${CART_COUNT_COOKIE}=(\\d+)`))
  return match ? Number(match[1]) : 0
}

/**
 * Badge with the number of cart lines. The count lives in a non-sensitive,
 * non-HttpOnly cookie maintained by the cart server actions, so the header can
 * stay statically rendered.
 */
function subscribe(onChange: () => void) {
  window.addEventListener(CART_EVENT, onChange)
  window.addEventListener('focus', onChange)
  return () => {
    window.removeEventListener(CART_EVENT, onChange)
    window.removeEventListener('focus', onChange)
  }
}

export function CartCount({ className }: { className?: string }) {
  const count = useSyncExternalStore(subscribe, readCount, () => 0)
  if (!count) return null
  return (
    <span className={cn('absolute right-1 top-1 inline-flex min-w-4 items-center justify-center bg-bronze px-1 text-[10px] font-semibold leading-4 text-charcoal', className)}>
      {count}
      <span className="sr-only"> items in cart</span>
    </span>
  )
}

export function notifyCartUpdated() {
  window.dispatchEvent(new Event(CART_EVENT))
}
