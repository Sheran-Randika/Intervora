/*
 * Intervora service worker.
 *
 * Deliberately conservative, because this is a shop with accounts:
 *  - HTML pages are never cached. Navigations always go to the network and
 *    fall back to /offline only when the network is unavailable, so prices,
 *    stock, carts and account pages are always live and personal data is
 *    never written to the device cache.
 *  - Hashed build assets (/_next/static) are cached first: they are immutable.
 *  - Public product/media images are served stale-while-revalidate, capped.
 *  - Admin, API (other than public media files), POST requests and
 *    cross-origin requests are not touched.
 *
 * Bump VERSION to drop old caches on the next activation.
 */
const VERSION = 'v1'
const STATIC_CACHE = `intervora-static-${VERSION}`
const MEDIA_CACHE = `intervora-media-${VERSION}`
const OFFLINE_URL = '/offline'
const PRECACHE = [OFFLINE_URL, '/icons/icon-192.png', '/icons/icon.svg']
const MEDIA_LIMIT = 80

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([STATIC_CACHE, MEDIA_CACHE])
      for (const key of await caches.keys()) if (!keep.has(key)) await caches.delete(key)
      if (self.registration.navigationPreload) await self.registration.navigationPreload.enable()
      await self.clients.claim()
    })(),
  )
})

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName)
  const keys = await cache.keys()
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i])
}

async function cacheFirst(request) {
  const cached = await caches.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok && response.type === 'basic') {
    const cache = await caches.open(STATIC_CACHE)
    cache.put(request, response.clone())
  }
  return response
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(MEDIA_CACHE)
  const cached = await cache.match(request)
  const network = fetch(request)
    .then((response) => {
      if (response.ok && response.type === 'basic') {
        cache.put(request, response.clone()).then(() => trim(MEDIA_CACHE, MEDIA_LIMIT))
      }
      return response
    })
    .catch(() => cached || Response.error())
  return cached || network
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  const path = url.pathname
  if (path.startsWith('/admin') || (path.startsWith('/api/') && !path.startsWith('/api/media/file/'))) return

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const preloaded = await event.preloadResponse
          return preloaded || (await fetch(request))
        } catch {
          return (await caches.match(OFFLINE_URL)) || Response.error()
        }
      })(),
    )
    return
  }

  if (path.startsWith('/_next/static/') || path.startsWith('/icons/')) {
    event.respondWith(cacheFirst(request))
    return
  }

  if (path.startsWith('/api/media/file/') || path.startsWith('/_next/image')) {
    event.respondWith(staleWhileRevalidate(request))
  }
})
