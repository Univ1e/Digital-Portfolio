# Artem Kuzmin — digital identity

A single-page personal site built as a quiet, obsidian-black business card: one portrait, one name,
five channels, three ways to get in touch. Mobile first, static, and deployed on GitHub Pages.

**Live:** https://univ1e.github.io/Digital-Portfolio/

![Artem Kuzmin — digital identity](public/share.jpg)

## Stack

- **Vite 7 + TypeScript** — a tiny build for a static page, with type checking on every build.
- **Hand-written CSS** — custom properties, fluid type, glass surfaces and motion; no UI framework.
- **Archivo + Geist Mono** — self-hosted variable fonts (SIL OFL), no third-party font requests.
- **Sharp** — a repeatable image pipeline for AVIF/WebP crops.
- **GitHub Actions → GitHub Pages** — build and deploy on every push to `main`.

No backend, database, analytics or tracking. The whole page is a few hundred kilobytes.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # preview the production build
```

Requires Node 20+ (Node 22 is used in CI).

## Where to change things

| What | File |
| --- | --- |
| Name, page title, description | `index.html` (`<title>`, `<meta name="description">`, the `<h1>`) |
| Tagline | `index.html` (`.lead`) and the same line in the meta description |
| Social and project links (Telegram, Instagram, TikTok, PlayStation, SideTrackIt) | `index.html` — the five `.channel` anchors |
| Phone, SMS, email | `index.html` — the three `.action` anchors in the **Direct** block |
| Contact card | `public/artem-kuzmin.vcf` |
| Profile photo | `assets-source/portrait.jpg` → run `npm run images` |
| Background image | `assets-source/background.png` → run `npm run images` |
| Share card (Open Graph image) | `scripts/share.mjs` → run `npm run share` |
| Colours, type scale, spacing, radii | `src/styles/tokens.css` |
| Hero, portrait and name layout | `src/styles/hero.css` |
| Glass panel, channels, contact tiles | `src/styles/panel.css` |
| Background crop and lighting | `src/styles/scene.css` |
| Entrance, hover and reduced-motion rules | `src/styles/motion.css` |
| Responsive refinements | `src/styles/responsive.css` |
| Behaviour (clock, cursor light, footer year) | `src/main.ts` |
| Favicon and app icons | `public/favicon.svg`, `public/apple-touch-icon.png`, `public/icon-*.png` |

### Updating the photo or background

Replace the source file in `assets-source/` and run:

```bash
npm run images   # creates the AVIF/WebP crops in src/assets/images
npm run share    # regenerates public/share.jpg
```

The portrait is cropped to a 3:4 frame and converted to monochrome. The phone background is a
pre-cropped tall frame, so it stays sharp instead of being stretched by the browser.

### Changing links

The visible links, the vCard and the share card are separate files. If a handle changes, update all
three places:

1. `index.html` — the link itself.
2. `public/artem-kuzmin.vcf` — the `TEL`, `EMAIL`, `URL` and `X-SOCIALPROFILE` lines.
3. `scripts/share.mjs` — only if the name or tagline changes; social handles are not printed there.

### If the site moves

The build uses a relative `base`, so it works under any repository name or custom domain. Update the
three absolute URLs in the `<head>` (`canonical`, `og:url`, `og:image`/`twitter:image`) and the
`start_url`/`scope` in `public/site.webmanifest` when the final address is known.

## Deployment

The repository is set up for GitHub Pages with GitHub Actions:

1. Push to `main`.
2. The workflow in `.github/workflows/deploy.yml` installs, type-checks and builds the site.
3. The built `dist/` is uploaded and published to Pages.

In the repository settings, **Pages → Build and deployment → Source** must be **GitHub Actions**.
No `gh-pages` branch is needed.

## Structure

```text
index.html                 markup and copy
src/main.ts                clock, pointer light, footer year
src/styles/                design tokens and page styles
src/assets/fonts/          self-hosted Archivo + Geist Mono
src/assets/images/         optimised portrait and background
src/assets/noise.svg       film grain tile
public/                    favicon, app icons, vCard, share.jpg, licenses
assets-source/             original photo + background (not shipped)
scripts/prepare-images.mjs image pipeline
scripts/share.mjs          Open Graph image renderer
scripts/check.mjs          link, image, hover, focus and axe checks
scripts/viewports.mjs      responsive screenshots and overflow checks
```

## Accessibility and performance notes

- Text contrast passes WCAG AA (axe-core, 1440px). Links have visible `:focus-visible` rings.
- Every control is at least 44px tall; the layout has no horizontal overflow from 320px to 1920px.
- `prefers-reduced-motion` removes the entrance and hover transitions; `prefers-reduced-transparency`
  makes the glass opaque; `prefers-contrast: more` raises borders and muted text.
- The page works without JavaScript: the only hidden element is the live clock.
- Images are AVIF with WebP fallbacks, sized for phones and desktops. Fonts are preloaded and
  self-hosted. No third-party scripts.

## Credits and licensing

- **Archivo** — Copyright 2020 The Archivo Project Authors, SIL Open Font License 1.1.
- **Geist Mono** — Copyright 2024 The Geist Project Authors, SIL Open Font License 1.1.
- **Simple Icons** (Telegram, Instagram, TikTok, PlayStation paths) — CC0 1.0.
- **Lucide** (phone, message, mail, download, arrow paths) — ISC.
- The full licence texts are in `public/licenses/`.

The portrait and background photographs are personal assets supplied by Artem Kuzmin and are **not**
licensed for reuse. The code may be used as a reference; please replace the photographs and personal
details if you fork it.
