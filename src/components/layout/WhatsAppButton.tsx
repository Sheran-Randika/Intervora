'use client'

import { usePathname } from 'next/navigation'

import { whatsappLink } from '@/lib/localisation/sri-lanka'

const HIDDEN_ON = ['/checkout', '/cart', '/order-confirmation', '/login', '/register', '/offline']

/**
 * Discreet WhatsApp button. Sits above the safe-area inset, stays clear of the
 * cookie banner (which pushes it up via a CSS variable) and is hidden on checkout.
 */
export function WhatsAppButton({ phone, companyName }: { phone?: string | null; companyName: string }) {
  const pathname = usePathname()
  if (!phone || HIDDEN_ON.some((p) => pathname.startsWith(p))) return null
  const href = whatsappLink(phone, `Hello ${companyName}, I have a question (page: ${pathname}).`)
  if (!href) return null
  return (
    <a
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 z-30 inline-flex size-12 items-center justify-center bg-charcoal text-ivory shadow-lg transition-colors hover:bg-[#25D366] hover:text-charcoal md:right-6"
      href={href}
      rel="noopener noreferrer"
      style={{ bottom: 'calc(1rem + max(var(--tabbar-h), env(safe-area-inset-bottom)) + var(--consent-offset, 0px))' }}
      target="_blank"
    >
      <svg aria-hidden fill="currentColor" height="22" viewBox="0 0 24 24" width="22">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.35-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.4 9.4 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.35a11.3 11.3 0 0 0-3.32-8.02" />
      </svg>
    </a>
  )
}
