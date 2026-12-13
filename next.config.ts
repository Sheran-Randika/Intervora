import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const publicStorage = process.env.S3_PUBLIC_URL ? new URL(process.env.S3_PUBLIC_URL) : null

const securityHeaders = [
  // Directives that are safe alongside Next's inline bootstrap scripts. A full
  // nonce-based script-src CSP can be layered on in src/proxy.ts if required.
  {
    key: 'Content-Security-Policy',
    value: [
      "frame-ancestors 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "form-action 'self' https://sandbox.payhere.lk https://www.payhere.lk",
    ].join('; '),
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(self)' },
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }]
    : []),
]

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // The service worker must always be revalidated so updates roll out promptly.
      { source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' }] },
    ]
  },
  // Docker builds set NEXT_OUTPUT=standalone; Vercel ignores it.
  output: process.env.NEXT_OUTPUT === 'standalone' ? 'standalone' : undefined,
  poweredByHeader: false,
  images: {
    // Media is served by Payload at /api/media/file/* (URLs are made relative
    // by the media afterRead hook) or, with S3/R2 public access, from S3_PUBLIC_URL.
    localPatterns: [{ pathname: '/api/media/file/**' }],
    remotePatterns: publicStorage ? [{ protocol: publicStorage.protocol.replace(':', '') as 'https' | 'http', hostname: publicStorage.hostname, pathname: '/**' }] : [],
    formats: ['image/avif', 'image/webp'],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
