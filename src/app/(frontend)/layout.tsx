import type { Metadata, Viewport } from 'next'

import { Inter, Manrope } from 'next/font/google'
import { Toaster } from 'sonner'

import { CookieConsent } from '@/components/layout/CookieConsent'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MobileTabBar } from '@/components/layout/MobileTabBar'
import { PwaRegister } from '@/components/layout/Pwa'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { isDraftMode } from '@/lib/data/payload'
import { getGlobal, getLayoutData } from '@/lib/data/site'
import { organizationJsonLd } from '@/lib/seo'
import { JsonLd } from '@/components/common'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap', weight: ['500', '600', '700'] })

export async function generateMetadata(): Promise<Metadata> {
  const [seo, site] = await Promise.all([getGlobal('seo-settings'), getGlobal('site-settings')])
  const base = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  const ogImage = seo.defaultImage && typeof seo.defaultImage === 'object' ? (seo.defaultImage.sizes?.og?.url ?? seo.defaultImage.url) : null
  return {
    metadataBase: new URL(base),
    title: {
      default: seo.defaultTitle || `${site.companyName} – Ceiling, wall, glass & interior solutions in Sri Lanka`,
      template: (seo.titleTemplate || '%s | [COMPANY_NAME]').replace('[COMPANY_NAME]', site.companyName),
    },
    description:
      seo.defaultDescription ||
      'Premium ceiling, wall, glass and interior solutions – supplied and installed for homes and businesses across Sri Lanka.',
    openGraph: { type: 'website', locale: 'en_LK', siteName: site.companyName, images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined },
    twitter: { card: 'summary_large_image' },
    robots: seo.noindex ? { index: false, follow: false } : undefined,
    verification: seo.googleSiteVerification ? { google: seo.googleSiteVerification } : undefined,
    applicationName: site.companyName,
    icons: {
      icon: site.favicon && typeof site.favicon === 'object' && site.favicon.url ? site.favicon.url : [{ url: '/icons/icon.svg', type: 'image/svg+xml' }, { url: '/icons/favicon-32.png', sizes: '32x32' }],
      apple: '/icons/apple-touch-icon.png',
    },
    // iOS home-screen app: full-screen launch with the site name under the icon.
    appleWebApp: { capable: true, title: site.companyName, statusBarStyle: 'default' },
    formatDetection: { telephone: false },
  }
}

export const viewport: Viewport = {
  themeColor: '#1C2522',
  width: 'device-width',
  initialScale: 1,
  // Draw under the iPhone notch/home indicator; safe areas are padded in CSS.
  viewportFit: 'cover',
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [{ site, contact }, seo, draft] = await Promise.all([getLayoutData(), getGlobal('seo-settings'), isDraftMode()])
  return (
    <html className={`${inter.variable} ${manrope.variable}`} lang="en-LK">
      <body>
        <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-charcoal focus:px-4 focus:py-3 focus:text-ivory" href="#main">
          Skip to content
        </a>
        {draft ? (
          <div className="bg-bronze px-4 py-2 text-center text-sm text-charcoal" role="status">
            You are previewing unpublished content.{' '}
            {/* A plain anchor on purpose: <Link> would prefetch the route handler and end preview mode. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="font-medium underline" href="/next/exit-preview">Exit preview</a>
          </div>
        ) : null}
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <WhatsAppButton companyName={site.companyName} phone={contact.whatsapp} />
        <MobileTabBar />
        <PwaRegister />
        <CookieConsent gaId={seo.gaMeasurementId} pixelId={seo.metaPixelId} />
        <Toaster mobileOffset={{ bottom: 'calc(var(--tabbar-h) + 16px)' }} position="bottom-center" toastOptions={{ className: 'rounded-none! border-sand! bg-ivory! text-charcoal!' }} />
        <JsonLd data={organizationJsonLd({ site, contact, seo })} />
      </body>
    </html>
  )
}
