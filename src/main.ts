import './styles/tokens.css'
import './styles/base.css'
import './styles/scene.css'
import './styles/shell.css'
import './styles/hero.css'
import './styles/panel.css'
import './styles/motion.css'
import './styles/responsive.css'

/* ── Local time ───────────────────────────────────────────────────────── */
const clock = document.querySelector<HTMLTimeElement>('[data-clock]')

if (clock) {
  const format = new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })

  const tick = () => {
    const now = new Date()
    clock.textContent = format.format(now)
    clock.dateTime = now.toISOString()
  }

  tick()
  window.setInterval(tick, 20_000)
}

/* ── Footer year ──────────────────────────────────────────────────────── */
const year = document.querySelector<HTMLElement>('[data-year]')
if (year) year.textContent = String(new Date().getFullYear())

/* ── Specular highlight that follows a fine pointer ───────────────────── */
const glass = document.querySelector<HTMLElement>('[data-glass]')
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

/* ── A soft light that follows the cursor across the obsidian ─────────── */
const torch = document.querySelector<HTMLElement>('.scene__torch')

if (torch && finePointer.matches && !reducedMotion.matches) {
  let frame = 0
  let x = window.innerWidth / 2
  let y = window.innerHeight * 0.38

  const render = () => {
    frame = 0
    torch.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }

  window.addEventListener(
    'pointermove',
    (event) => {
      x = event.clientX
      y = event.clientY
      torch.classList.add('is-on')
      if (!frame) frame = window.requestAnimationFrame(render)
    },
    { passive: true },
  )

  document.documentElement.addEventListener('mouseleave', () => {
    torch.classList.remove('is-on')
  })

  window.addEventListener('blur', () => {
    torch.classList.remove('is-on')
  })
}

if (glass && finePointer.matches && !reducedMotion.matches) {
  let frame = 0
  let x = 0
  let y = 0

  glass.addEventListener(
    'pointermove',
    (event) => {
      x = event.clientX
      y = event.clientY

      if (frame) return

      frame = window.requestAnimationFrame(() => {
        frame = 0
        const rect = glass.getBoundingClientRect()
        glass.style.setProperty('--mx', `${x - rect.left}px`)
        glass.style.setProperty('--my', `${y - rect.top}px`)
      })
    },
    { passive: true },
  )

  glass.addEventListener('pointerleave', () => {
    glass.style.removeProperty('--mx')
    glass.style.removeProperty('--my')
  })
}
