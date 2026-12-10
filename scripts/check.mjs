import { chromium } from 'playwright'
import fs from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

const url = process.env.URL ?? 'http://localhost:5173/'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
const errors = []
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})
page.on('pageerror', (e) => errors.push(e.message))

await page.goto(url, { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)

const links = await page.$$eval('a', (as) =>
  as.map((a) => ({
    text: a.innerText.replace(/\s+/g, ' ').trim(),
    href: a.getAttribute('href'),
    target: a.getAttribute('target'),
  })),
)
console.log(JSON.stringify(links, null, 1))

const images = await page.$$eval('img', (imgs) =>
  imgs.map((i) => ({
    src: i.currentSrc.split('/').pop(),
    w: i.naturalWidth,
    h: i.naturalHeight,
    complete: i.complete,
  })),
)
console.log('images', images)

const row = page.locator('.channel').first()
const before = await row.evaluate((el) => getComputedStyle(el).backgroundColor)
await row.hover()
await page.waitForTimeout(300)
const after = await row.evaluate((el) => getComputedStyle(el).backgroundColor)
console.log('hover bg', before, '->', after)
await page.screenshot({ path: 'shots/hover-desktop.png' })

await page.keyboard.press('Tab')
console.log('first tab', await page.evaluate(() => document.activeElement?.className || document.activeElement?.tagName))
await page.keyboard.press('Tab')
await page.keyboard.press('Tab')
console.log('third tab', await page.evaluate(() => document.activeElement?.className || document.activeElement?.tagName))

const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')
await page.evaluate(axe)
const res = await page.evaluate(async () =>
  window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] } }),
)
console.log(
  'axe violations',
  res.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help })),
)
console.log('console errors', errors)

// Reduced motion: nothing stays hidden, animations are off.
const reduced = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
await reduced.goto(url, { waitUntil: 'networkidle' })
await reduced.waitForTimeout(500)
console.log(
  'reduced',
  await reduced.evaluate(() => {
    const els = ['.name__word', '.panel', '.direct', '.footer', '.portrait__media img']
    return els.map((sel) => {
      const el = document.querySelector(sel)
      const cs = getComputedStyle(el)
      return { sel, opacity: cs.opacity, animation: cs.animationName, transform: cs.transform }
    })
  }),
)
await reduced.screenshot({ path: 'shots/reduced-mobile.png' })
await browser.close()
