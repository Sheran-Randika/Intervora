import { expect, expectAccessible, expectNoHorizontalOverflow, isMobileProject, test } from './fixtures'

/** Requires the demo seed (`pnpm seed`). */
const PUBLIC_PAGES = ['/', '/about', '/faq', '/products', '/products/category/ceilings', '/products/upvc-200-wht', '/services', '/services/ceiling-installation', '/projects', '/projects/demo-hotel-lobby', '/blog', '/inspiration', '/calculators', '/request-quote', '/contact', '/cart', '/track-order', '/login']

test.describe('public pages', () => {
  for (const path of PUBLIC_PAGES) {
    test(`${path} renders, has one h1, no overflow and no serious a11y violations`, async ({ page }) => {
      const res = await page.goto(path)
      expect(res?.status()).toBeLessThan(400)
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
      await expectNoHorizontalOverflow(page)
      await expectAccessible(page)
    })
  }

  test('unknown pages return 404 with a helpful page', async ({ page }) => {
    const res = await page.goto('/this-page-does-not-exist')
    expect(res?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('security headers are sent', async ({ page }) => {
    const res = await page.goto('/')
    const headers = res!.headers()
    expect(headers['x-content-type-options']).toBe('nosniff')
    expect(headers['content-security-policy']).toContain("frame-ancestors 'self'")
    expect(headers['x-powered-by']).toBeUndefined()
  })
})

test.describe('navigation', () => {
  test('primary navigation is reachable at every size', async ({ page }, info) => {
    await page.goto('/')
    if (isMobileProject(info.project.name) || (page.viewportSize()?.width ?? 0) < 1280) {
      await page.getByRole('button', { name: 'Open menu' }).click()
      const mobileNav = page.getByRole('navigation', { name: 'Mobile' })
      await expect(mobileNav).toBeVisible()
      await mobileNav.getByRole('link', { name: 'Projects' }).click()
    } else {
      await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Projects' }).click()
    }
    await expect(page).toHaveURL(/\/projects$/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })

  test('skip link moves focus to main content', async ({ page }, info) => {
    test.skip(isMobileProject(info.project.name), 'keyboard test')
    await page.goto('/')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: /skip to (main )?content/i })
    await expect(skip).toBeFocused()
  })
})

test.describe('catalogue', () => {
  test('filters are reflected in the URL and survive reload', async ({ page }) => {
    await page.goto('/products?material=gypsum')
    await expect(page).toHaveURL(/material=gypsum/)
    const cards = page.locator('article')
    await expect(cards.first()).toBeVisible()
    await page.reload()
    await expect(page).toHaveURL(/material=gypsum/)
    await expect(page.getByText('UPVC Ceiling Panel – Matte White 200 mm')).toHaveCount(0)
  })

  test('search finds products with a typo', async ({ page }) => {
    await page.goto('/search?q=celing%20panel')
    await expect(page.getByRole('link', { name: /ceiling panel/i }).first()).toBeVisible()
  })

  test('add to cart from the product page updates the cart', async ({ page }) => {
    await page.goto('/products/upvc-200-wht')
    await page.getByRole('button', { name: 'Increase quantity' }).click()
    await page.getByRole('button', { name: 'Add to cart' }).click()
    await expect(page.getByText(/added to (your )?cart/i).first()).toBeVisible()
    await page.goto('/cart')
    await expect(page.getByText('UPVC Ceiling Panel – Matte White 200 mm').first()).toBeVisible()
  })

  test('request-price products cannot be added to the cart', async ({ page }) => {
    await page.goto('/products/part-gls')
    await expect(page.getByRole('button', { name: 'Add to cart' })).toHaveCount(0)
  })
})

test.describe('calculators', () => {
  test('ceiling panel calculator produces an estimate', async ({ page }) => {
    await page.goto('/calculators/ceiling')
    await page.getByRole('spinbutton', { name: /^Room length/ }).fill('12')
    await page.getByRole('spinbutton', { name: /^Room width/ }).fill('10')
    await page.getByRole('button', { name: 'Calculate' }).click()
    await expect(page.getByText('Estimated panels')).toBeVisible()
  })

  test('2×2 calculator distinguishes 600 mm from 2 ft grids', async ({ page }) => {
    await page.goto('/calculators/ceiling-tiles')
    await expect(page.getByText(/609\.6/).first()).toBeVisible()
  })
})

test.describe('orders and accounts', () => {
  test('track order gives the same answer for unknown references', async ({ page }) => {
    await page.goto('/track-order')
    await page.getByLabel('Order reference').fill('ORD-250101-AAAAAA')
    await page.getByLabel('Email used for the order').fill('nobody@example.com')
    await page.getByRole('button', { name: 'Find my order' }).click()
    await expect(page.getByText('We could not find an order matching those details.')).toBeVisible()
  })

  test('order confirmation is not accessible without a valid token', async ({ page }) => {
    await page.goto('/order-confirmation?ref=ORD-250101-AAAAAA&token=forged')
    await expect(page.getByText(/ORD-250101-AAAAAA/)).toHaveCount(0)
  })

  test('account area requires sign-in', async ({ page }) => {
    await page.goto('/account')
    await expect(page).toHaveURL(/\/login\?next=%2Faccount|\/login\?next=\/account/)
  })
})

test.describe('checkout', () => {
  // Places a real order (stock is reserved). Enabled in CI against a fresh seed.
  test.skip(!process.env.E2E_CHECKOUT, 'set E2E_CHECKOUT=1 to place test orders')

  test('guest checkout with bank transfer', async ({ page }) => {
    await page.goto('/products/upvc-200-wht')
    await page.getByRole('button', { name: 'Add to cart' }).click()
    await expect(page.getByText(/added to (your )?cart/i).first()).toBeVisible()
    await page.goto('/checkout')
    await page.getByLabel('Full name').fill('E2E Test Customer')
    await page.getByRole('textbox', { name: /^Email/ }).fill('e2e@example.com')
    await page.getByLabel('Mobile number').fill('0771234567')
    await page.getByLabel('Recipient name').fill('E2E Test Customer')
    await page.getByLabel('Recipient phone').fill('0771234567')
    await page.getByLabel('Street address').first().fill('1 Test Lane')
    await page.getByLabel('City / town').fill('Colombo 03')
    await page.getByLabel('District').first().selectOption('colombo')
    await page.getByText('Bank transfer', { exact: true }).click()
    await page.getByLabel(/I accept the/).check()
    await page.getByRole('button', { name: 'Place order' }).click()
    await expect(page).toHaveURL(/\/order-confirmation\?ref=ORD-/)
    await expect(page.getByText(/ORD-\d{6}-[A-Z0-9]{6}/).first()).toBeVisible()
  })
})
