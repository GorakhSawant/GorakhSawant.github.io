import { expect, test } from '@playwright/test'

test.describe('Portfolio', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('hero introduces the person and links to work', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1, name: 'Gorakh Sawant' })).toBeVisible()
    await expect(page.getByRole('link', { name: /See my work/ })).toHaveAttribute('href', '#projects')
  })

  test('every section renders', async ({ page }) => {
    for (const id of ['about', 'experience', 'projects', 'skills', 'credentials', 'contact']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded()
      await expect(page.locator(`#${id} h2`)).toBeVisible()
    }
  })

  test('page never scrolls sideways', async ({ page }) => {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test('external links open safely in a new tab', async ({ page }) => {
    const links = page.locator('a[href^="http"]')
    const count = await links.count()
    expect(count).toBeGreaterThan(0)
    for (let i = 0; i < count; i++) {
      await expect(links.nth(i)).toHaveAttribute('target', '_blank')
      await expect(links.nth(i)).toHaveAttribute('rel', /noopener/)
    }
  })

  test('each project links to its GitHub repo', async ({ page }) => {
    const repos = page.locator('#projects a', { hasText: 'View on GitHub' })
    await expect(repos).toHaveCount(2)
    for (const href of await repos.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
      expect(href).toMatch(/^https:\/\/github\.com\/GorakhSawant\//)
    }
  })

  test('skill filter dims groups that do not match', async ({ page }) => {
    const testing = page.getByRole('button', { name: 'Testing', exact: true })
    await testing.scrollIntoViewIfNeeded()
    await testing.click()
    await expect(testing).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('[data-group="Cloud"]').first()).toHaveCSS('opacity', '0.3')
    await expect(page.locator('[data-group="Testing"]').first()).toHaveCSS('opacity', '1')
  })

  test('copy email button copies the address', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium-only')
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    const btn = page.getByRole('button', { name: /Copy email address/ })
    await btn.scrollIntoViewIfNeeded()
    await btn.click()
    await expect(btn).toContainText('Copied to clipboard')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('gorakh.r.sawant@gmail.com')
  })
})

test.describe('Navigation', () => {
  test('desktop nav highlights the section in view', async ({ page, isMobile }) => {
    test.skip(isMobile, 'desktop only')
    await page.goto('/')
    await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click()
    await expect(page.locator('#projects')).toBeInViewport()
    await expect(page.getByRole('navigation').getByRole('link', { name: 'Projects' })).toHaveClass(/text-ink/)
  })

  test('mobile menu opens, navigates and closes', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'mobile only')
    await page.goto('/')
    const toggle = page.getByRole('button', { name: 'Open menu' })
    await toggle.click()
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
    await page.locator('#mobile-nav').getByRole('link', { name: 'Skills' }).click()
    await expect(page.locator('#mobile-nav')).toBeHidden()
    await expect(page.locator('#skills')).toBeInViewport()
  })
})
