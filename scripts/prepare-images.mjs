/**
 * Image pipeline for the Artem Kuzmin site.
 *
 * Source files live in assets-source/ (originals, never shipped).
 * Run `npm run images` after replacing a source file.
 */
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const OUT = 'src/assets/images'
const SRC_BG = 'assets-source/background.png'
const SRC_PORTRAIT = 'assets-source/portrait.jpg'

await mkdir(OUT, { recursive: true })

const bgMeta = await sharp(SRC_BG).metadata()
const portraitMeta = await sharp(SRC_PORTRAIT).metadata()

// --- Background: full frame, desktop / tablet -------------------------------
for (const width of [768, 1200, 1536]) {
  const base = sharp(SRC_BG).resize({ width, withoutEnlargement: true })
  await base.clone().avif({ quality: 55, effort: 6 }).toFile(`${OUT}/background-${width}.avif`)
  await base.clone().webp({ quality: 80, effort: 6 }).toFile(`${OUT}/background-${width}.webp`)
}

// --- Background: pre-cropped tall frame for phones --------------------------
// The phone crop keeps the left monolith and the fog pocket the card sits on.
const mobileHeight = bgMeta.height
const mobileWidth = Math.round(mobileHeight * 0.5)
const mobileLeft = Math.round((bgMeta.width - mobileWidth) * 0.34)
const mobile = sharp(SRC_BG)
  .extract({ left: mobileLeft, top: 0, width: mobileWidth, height: mobileHeight })
  .resize({ width: 900 })
  .sharpen({ sigma: 0.6 })

await mobile.clone().avif({ quality: 52, effort: 6 }).toFile(`${OUT}/background-mobile.avif`)
await mobile.clone().webp({ quality: 78, effort: 6 }).toFile(`${OUT}/background-mobile.webp`)

// --- Portrait: full-body 3:4 crop, monochrome ------------------------------
// Crop from the bottom so the whole subject stays visible, and centre the
// frame on the person rather than on the source image.
const cropHeight = Math.round(portraitMeta.height * 0.615)
const cropWidth = Math.round(cropHeight * 0.75)
const portrait = sharp(SRC_PORTRAIT)
  .extract({
    left: Math.round(portraitMeta.width * 0.143),
    top: portraitMeta.height - cropHeight,
    width: cropWidth,
    height: cropHeight,
  })
  .modulate({ saturation: 0 })
  .linear(1.04, -4)

for (const width of [480, 960]) {
  await portrait
    .clone()
    .resize({ width })
    .avif({ quality: 58, effort: 6 })
    .toFile(`${OUT}/portrait-${width}.avif`)
  await portrait
    .clone()
    .resize({ width })
    .webp({ quality: 82, effort: 6 })
    .toFile(`${OUT}/portrait-${width}.webp`)
}

console.log('images ready')
