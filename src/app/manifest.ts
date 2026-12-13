import type { MetadataRoute } from 'next'

import { getGlobal } from '@/lib/data/site'

/**
 * Web app manifest (served at /manifest.webmanifest). Makes the storefront
 * installable on Android, desktop Chrome/Edge and (via the apple-* metadata in
 * the layout) the iOS home screen.
 */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const site = await getGlobal('site-settings').catch(() => null)
  const name = site?.companyName || 'Intervora'
  return {
    id: '/',
    name: `${name} – Interior Solutions`,
    short_name: name,
    description: 'Ceiling, wall, glass and interior materials – supplied and installed across Sri Lanka.',
    lang: 'en-LK',
    dir: 'ltr',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#F7F5F0',
    theme_color: '#1C2522',
    categories: ['shopping', 'business', 'lifestyle'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
    ],
    shortcuts: [
      { name: 'Shop materials', url: '/products', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Request a quote', url: '/request-quote', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Material calculators', url: '/calculators', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Track an order', url: '/track-order', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
    ],
  }
}
