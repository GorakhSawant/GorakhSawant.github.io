// Captures full-page screenshots after scrolling, so scroll animations have played.
// Usage: node tests/screens.mjs <outDir>
import { chromium } from '@playwright/test'
const out = process.argv[2] || 'screens'
const browser = await chromium.launch({ channel: 'chrome' })
for (const [name, opts] of [
  ['desktop-dark', { viewport: { width: 1440, height: 900 }, colorScheme: 'dark' }],
  ['desktop-light', { viewport: { width: 1440, height: 900 }, colorScheme: 'light' }],
  ['mobile-dark', { viewport: { width: 390, height: 844 }, colorScheme: 'dark', isMobile: true, hasTouch: true }],
]) {
  const page = await browser.newPage(opts)
  await page.goto('http://localhost:4173/')
  const h = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < h; y += 400) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120) }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(1500)
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true })
  await page.close()
}
await browser.close()
