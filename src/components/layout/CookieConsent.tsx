'use client'

import Link from 'next/link'
import Script from 'next/script'
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'

import { Button, Checkbox } from '@/components/ui'

type Consent = { necessary: true; analytics: boolean; marketing: boolean; v: 1 }
const KEY = 'cookie-consent'

const CHANGE_EVENT = 'consent:change'
const SETTINGS_HASH = '#cookie-settings'

function parse(raw: string | null): Consent | null {
  try {
    return raw ? (JSON.parse(raw) as Consent) : null
  } catch {
    return null
  }
}

/** localStorage + URL hash as an external store (no setState-in-effect, no hydration mismatch). */
function subscribe(onChange: () => void) {
  for (const e of ['storage', 'hashchange', CHANGE_EVENT]) window.addEventListener(e, onChange)
  return () => {
    for (const e of ['storage', 'hashchange', CHANGE_EVENT]) window.removeEventListener(e, onChange)
  }
}
const storedConsent = () => {
  try {
    return localStorage.getItem(KEY) ?? ''
  } catch {
    return ''
  }
}
const settingsRequested = () => window.location.hash === SETTINGS_HASH

/**
 * Consent banner. Analytics (GA4) and marketing (Meta Pixel) scripts load
 * only after explicit opt-in; nothing optional runs by default.
 */
export function CookieConsent({ gaId, pixelId }: { gaId?: string | null; pixelId?: string | null }) {
  // null on the server / before hydration: render nothing optional yet.
  const raw = useSyncExternalStore(subscribe, storedConsent, () => null)
  const wantsSettings = useSyncExternalStore(subscribe, settingsRequested, () => false)
  const consent = useMemo(() => parse(raw), [raw])
  const [customChoice, setCustom] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const optional = Boolean(gaId || pixelId)

  const show = wantsSettings || (optional && raw === '')
  const custom = customChoice || wantsSettings

  useEffect(() => {
    document.documentElement.style.setProperty('--consent-offset', show ? '9rem' : '0px')
  }, [show])

  const save = (c: Omit<Consent, 'necessary' | 'v'>) => {
    const value: Consent = { necessary: true, v: 1, ...c }
    localStorage.setItem(KEY, JSON.stringify(value))
    if (window.location.hash === SETTINGS_HASH) history.replaceState(null, '', window.location.pathname + window.location.search)
    setCustom(false)
    window.dispatchEvent(new Event(CHANGE_EVENT))
  }

  return (
    <>
      {gaId && consent?.analytics ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)},{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
      {pixelId && consent?.marketing ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(pixelId)});fbq('track','PageView');`}
        </Script>
      ) : null}

      {show ? (
        <section aria-label="Cookie preferences" className="fixed inset-x-0 bottom-[var(--tabbar-h)] z-40 pb-[var(--fixed-bottom-pad)] border-t border-sand bg-ivory shadow-[0_-12px_32px_-16px_rgba(28,37,34,0.3)]" role="region">
          <div className="container-x flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl text-sm">
              <p className="font-medium">We use essential cookies to run this site.</p>
              <p className="mt-1 text-muted">
                With your permission we also use analytics{pixelId ? ' and marketing' : ''} cookies to understand how the site is used. See our{' '}
                <Link className="link-underline" href="/privacy-policy">
                  privacy policy
                </Link>
                .
              </p>
              {custom ? (
                <div className="mt-3 flex flex-wrap gap-5">
                  <Checkbox checked disabled label="Essential (always on)" />
                  {gaId ? <Checkbox checked={analytics} label="Analytics" onChange={(e) => setAnalytics(e.target.checked)} /> : null}
                  {pixelId ? <Checkbox checked={marketing} label="Marketing" onChange={(e) => setMarketing(e.target.checked)} /> : null}
                </div>
              ) : null}
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              {custom ? (
                <Button onClick={() => save({ analytics, marketing })} size="sm">
                  Save preferences
                </Button>
              ) : (
                <Button onClick={() => setCustom(true)} size="sm" variant="ghost">
                  Customise
                </Button>
              )}
              <Button onClick={() => save({ analytics: false, marketing: false })} size="sm" variant="secondary">
                Essential only
              </Button>
              <Button onClick={() => save({ analytics: true, marketing: true })} size="sm">
                Accept all
              </Button>
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
