import { chromium } from 'playwright'

const url = process.env.URL ?? 'http://localhost:4173/'
const sizes = [
  [320, 568, 2, 'se-320'],
  [360, 740, 2, 'android-360'],
  [375, 667, 2, 'iphone-375'],
  [390, 844, 3, 'iphone-390'],
  [430, 932, 2, 'iphone-430'],
  [768, 1024, 2, 'ipad-768'],
  [820, 1180, 2, 'ipad-820'],
  [1024, 768, 1, 'laptop-1024'],
  [1280, 800, 1, 'desktop-1280'],
  [1440, 900, 1, 'desktop-1440'],
  [1920, 1080, 1, 'desktop-1920'],
  [844, 390, 2, 'landscape-844'],
]

const browser = await chromium.launch({ channel: 'chrome', headless: true })

for (const [width, height, dpr, name] of sizes) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: dpr })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1300)
  await page.screenshot({ path: `shots/vp-${name}.png`, fullPage: false })

  const metrics = await page.evaluate(() => {
    const all = [...document.querySelectorAll('a, button, [role="button"]')]
    const small = all
      .map((el) => {
        const r = el.getBoundingClientRect()
        return { text: el.textContent.replace(/\s+/g, ' ').trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) }
      })
      .filter((x) => x.h > 0 && x.h < 44)
    const overflowing = [...document.querySelectorAll('*')]
      .filter((el) => {
        const r = el.getBoundingClientRect()
        return r.right > document.documentElement.clientWidth + 1 || r.left < -1
      })
      .slice(0, 5)
      .map((el) => el.className || el.tagName)
    return {
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      scrollH: document.body.scrollHeight,
      small,
      overflowing,
    }
  })
  console.log(name, JSON.stringify(metrics))
  await page.close()
}

await browser.close()
