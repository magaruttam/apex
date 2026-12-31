import { useEffect } from 'react'

// Content that rises into view as the visitor scrolls. Whole blocks only: a heading, a paragraph,
// a photo, the course window, the form; never the pieces inside them.
const TARGETS = [
  'h2',
  'h3',
  'p',
  'ul',
  'ol',
  'dl',
  'figure',
  'form',
  'table',
  'details',
  'iframe',
  '.window',
  '.actions',
  '.visit-photos',
  '.filters',
  '.text-link',
].join(',')

// Already moving, or must be there at once: the hero, page titles, the gallery rows, the inside
// of the course window and the form, and anything inside a block that is itself revealed.
const SKIP =
  '.hero, .page-title, .photo-rows, .window, form, figure, details, .actions, table, .sr-only'

/**
 * Reveals blocks in `root` as they scroll into view, once each. Blocks already on screen when the
 * page opens are left alone, so nothing flashes. Off with reduced motion: nothing is hidden.
 */
export function useReveal(root: string) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const scope = document.querySelector(root)
    if (!scope) return

    const blocks = [...scope.querySelectorAll<HTMLElement>(TARGETS)].filter(
      // Outermost blocks only: a paragraph inside a revealed figure moves with the figure.
      (el) => !el.parentElement?.closest(`${SKIP},${TARGETS}`) && !el.matches('.sr-only'),
    )
    const fold = innerHeight
    const hidden = blocks.filter((el) => el.getBoundingClientRect().top > fold * 0.92)

    const show = (el: HTMLElement, delay: number) => {
      el.style.setProperty('--reveal-delay', `${delay}ms`)
      el.classList.add('shown')
      // Hand the element back to its own styles once it has arrived.
      const done = (e: TransitionEvent) => {
        // Ignore children's transitions (a button's hover) and the shorter opacity fade.
        if (e.target !== el || e.propertyName !== 'transform') return
        el.removeEventListener('transitionend', done)
        el.removeAttribute('data-reveal')
        el.classList.remove('shown')
        el.style.removeProperty('--reveal-delay')
      }
      el.addEventListener('transitionend', done)
    }

    const watch = new IntersectionObserver(
      (entries) => {
        // Blocks that arrive together come in one after another, at most four steps apart.
        let step = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          watch.unobserve(entry.target)
          show(entry.target as HTMLElement, Math.min(step++, 4) * 70)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    for (const el of hidden) {
      el.setAttribute('data-reveal', '')
      watch.observe(el)
    }
    return () => {
      watch.disconnect()
      for (const el of hidden) el.removeAttribute('data-reveal')
    }
  }, [root])
}
