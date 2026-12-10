/**
 * Renders public/share.jpg (1200x630) with the same type and scene as the site.
 * Run `npm run share` after changing the portrait, background or name.
 */
import { chromium } from 'playwright'
import fs from 'node:fs'

const b64 = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString('base64')}`

const archivo = b64('src/assets/fonts/archivo-latin-wdth.woff2', 'font/woff2')
const mono = b64('src/assets/fonts/geist-mono-latin-wght.woff2', 'font/woff2')
const background = b64('src/assets/images/background-1536.avif', 'image/avif')
const portrait = b64('src/assets/images/portrait-480.avif', 'image/avif')

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family: Archivo; src: url(${archivo}) format('woff2-variations'); font-weight: 100 900; font-stretch: 62% 125%; }
  @font-face { font-family: Mono; src: url(${mono}) format('woff2-variations'); font-weight: 100 900; }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; background: #050607; }
  .card { position: relative; width: 1200px; height: 630px; overflow: hidden; color: #f3f5f7; font-family: Archivo, sans-serif; }
  .bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 46%; filter: brightness(.72) contrast(1.05) saturate(.7); }
  .veil { position: absolute; inset: 0; background:
    linear-gradient(90deg, rgba(4,5,6,.86) 0%, rgba(4,5,6,.5) 46%, rgba(4,5,6,.25) 70%, rgba(4,5,6,.62) 100%),
    linear-gradient(180deg, rgba(4,5,6,.55) 0%, transparent 30%, rgba(4,5,6,.7) 100%);
  }
  .grain { position: absolute; inset: 0; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E"); opacity: .28; mix-blend-mode: soft-light; }
  .rail { position: absolute; top: 42px; bottom: 42px; left: 64px; right: 64px; border-left: 1px solid rgba(255,255,255,.12); border-right: 1px solid rgba(255,255,255,.12); }
  .content { position: absolute; left: 96px; top: 112px; width: 660px; }
  .eyebrow { display: flex; align-items: center; gap: 12px; font-family: Mono; font-size: 13px; letter-spacing: .22em; color: #c7cbd1; text-transform: uppercase; }
  .eyebrow i { display: block; width: 34px; height: 1px; background: rgba(255,255,255,.4); }
  .eyebrow b { color: #7b8087; font-weight: 400; }
  h1 { margin-top: 22px; font-size: 116px; line-height: .86; font-weight: 560; font-stretch: 112%; letter-spacing: -.045em; text-transform: uppercase; background: linear-gradient(180deg, #fff 6%, #eef1f4 46%, #bcc2c9 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
  p { margin-top: 26px; font-size: 23px; line-height: 1.5; color: #a4a9b0; letter-spacing: -.005em; max-width: 28ch; text-wrap: balance; }
  .portrait { position: absolute; right: 96px; top: 138px; width: 252px; height: 336px; border-radius: 999px 999px 22px 22px; overflow: hidden; border: 1px solid rgba(255,255,255,.22); box-shadow: 0 40px 80px -30px #000; }
  .portrait img { width: 100%; height: 100%; object-fit: cover; }
  .portrait:after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 58%, rgba(5,6,7,.6)); }
  .footer { position: absolute; left: 96px; right: 96px; bottom: 58px; display: flex; justify-content: space-between; font-family: Mono; font-size: 12px; letter-spacing: .16em; text-transform: uppercase; color: #8d9299; }
  .footer span:last-child { color: #c7cbd1; }
</style>
</head>
<body>
  <div class="card">
    <img class="bg" src="${background}" alt="">
    <div class="veil"></div>
    <div class="grain"></div>
    <div class="rail"></div>
    <div class="content">
      <div class="eyebrow"><i></i><span>Digital identity</span><b>/ 001</b></div>
      <h1>Artem<br>Kuzmin</h1>
      <p>Here you can find my socials and get in touch with me.</p>
    </div>
    <div class="portrait"><img src="${portrait}" alt=""></div>
    <div class="footer"><span>© 2026 Artem Kuzmin</span><span>Artem Kuzmin</span></div>
  </div>
</body>
</html>`

const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.setContent(html, { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(500)
await page.screenshot({ path: 'public/share.jpg', type: 'jpeg', quality: 90 })
await browser.close()
console.log('share.jpg written')
