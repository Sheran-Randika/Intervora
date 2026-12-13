import { defineConfig, devices } from '@playwright/test'
import 'dotenv/config'

/**
 * End-to-end tests run against a migrated + seeded database (`pnpm migrate && pnpm seed`).
 * Every test runs at the six reference viewports from the design brief.
 *
 *   pnpm test:e2e                         # starts `pnpm dev` unless one is running
 *   E2E_START_COMMAND="pnpm start" pnpm test:e2e   # against a production build (CI)
 */
const PORT = Number(process.env.E2E_PORT ?? 3000)
const baseURL = process.env.E2E_BASE_URL ?? `http://localhost:${PORT}`

const desktop = devices['Desktop Chrome']
const viewports = [
  { name: 'mobile-360', viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true },
  { name: 'mobile-390', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  { name: 'tablet-768', viewport: { width: 768, height: 1024 }, hasTouch: true },
  { name: 'laptop-1024', viewport: { width: 1024, height: 768 } },
  { name: 'desktop-1440', viewport: { width: 1440, height: 900 } },
  { name: 'wide-1920', viewport: { width: 1920, height: 1080 } },
]

export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'on-first-retry',
    locale: 'en-LK',
    timezoneId: 'Asia/Colombo',
  },
  projects: viewports.map(({ name, ...rest }) => ({
    name,
    use: { ...desktop, ...rest, deviceScaleFactor: rest.isMobile ? 2 : 1 },
  })),
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: process.env.E2E_START_COMMAND ?? 'pnpm dev',
        url: `${baseURL}/api/health`,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
      },
})
