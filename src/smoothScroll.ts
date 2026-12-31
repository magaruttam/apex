import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Eased scrolling for mouse wheels and trackpads. Touch screens keep their own scrolling, and
 * nothing changes with reduced motion. In-page links (#…) glide to their target, update the
 * address and move keyboard focus there, as the browser's own jump would.
 */
let lenis: Lenis | undefined

/** Scroll the page to `y`, eased the same way as the wheel (instantly with reduced motion). */
export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 0.9 })
  else scrollTo({ top: y, behavior: 'auto' })
}

export function startSmoothScroll() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

  lenis = new Lenis({ autoRaf: true, lerp: 0.1, smoothWheel: true })

  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
    // The skip link moves keyboard focus, so it keeps the browser's own jump.
    if (!link || link.classList.contains('skip') || e.defaultPrevented) return
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    const hash = link.getAttribute('href')!
    const target =
      hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
    if (!target) return
    e.preventDefault()
    if (location.hash !== hash) history.pushState(null, '', hash)
    // A course tab lives inside the course window: show the whole window, title bar included.
    // Lenis already keeps the page's scroll-padding-top (the sticky header bar plus a gap), so
    // the target lands below the header, the same as the browser's own jump.
    lenis!.scrollTo(target.closest<HTMLElement>('.window') ?? target, {
      offset: 0,
      duration: 1.1,
    })
    // The browser's own jump would move keyboard focus here; do the same.
    if (!target.matches('a, button, input, select, textarea, [tabindex]'))
      target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  })
}
