import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ADDRESS, COURSES, MAP, PHONE, TEL, WHATSAPP, type Photo } from '../data.ts'
import { Icon, Logo } from './Icons.tsx'

const LINKS = [
  ['courses', 'Courses'],
  ['about', 'About'],
  ['admission', 'Admission'],
  ['gallery', 'Gallery'],
  ['contact', 'Contact'],
]

/** Link text that rolls up on hover: a second copy, hidden from screen readers, rises into place. */
function Roll({ children }: { children: string }) {
  return (
    <span className="nav-roll">
      <span className="nav-roll-track">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  )
}

/**
 * The site header. The navy address bar scrolls away; the row with the logo, the links and the
 * call button stays at the top and turns white once the page moves under it. A red bar sits under
 * the current page and slides to whichever link is pointed at or focused.
 */
export function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false)
  const [stuck, setStuck] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const top = useRef<HTMLDivElement>(null)

  // Move the bar under a link's text, or hide it when there is none (the home page).
  const place = (link: Element | null | undefined) => {
    const b = bar.current
    const text = link?.querySelector('.nav-roll')
    if (!b || !nav.current) return
    if (!text) {
      b.style.opacity = '0'
      return
    }
    const n = nav.current.getBoundingClientRect()
    const r = text.getBoundingClientRect()
    b.style.setProperty('--x', `${r.left - n.left}px`)
    b.style.setProperty('--s', String(r.width / 100))
    b.style.opacity = '1'
  }
  // Back to the focused link if the keyboard is in the nav, else the current page.
  const rest = () =>
    place(
      nav.current?.querySelector('a:focus-visible:not(.button)') ??
        nav.current?.querySelector('a[aria-current]'),
    )

  useEffect(() => {
    // The first placement must not glide in from the left: the header stays still between pages.
    rest()
    document.fonts?.ready.then(() => {
      rest()
      requestAnimationFrame(() => bar.current?.classList.add('ready'))
    })
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        setStuck(scrollY > (top.current?.offsetHeight ?? 0))
      })
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', rest)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', rest)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <header
      className={stuck ? 'header stuck' : 'header'}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div className="topbar" ref={top}>
        <div className="wrap topbar-row">
          <a href={MAP}>
            <Icon name="pin" />
            {ADDRESS}
          </a>
          <a href={WHATSAPP}>
            <Icon name="chat" />
            WhatsApp {PHONE}
          </a>
        </div>
      </div>
      <div className="header-bar">
        <div className="wrap header-row">
          <a href="/" className="home-link" aria-label="Apex Computer Institute, home">
            <Logo layout="stacked" />
          </a>
          <button
            type="button"
            className="menu-button"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} />
            <span className="menu-label">{open ? 'Close' : 'Menu'}</span>
          </button>
          <nav
            id="nav"
            ref={nav}
            className={open ? 'nav open' : 'nav'}
            aria-label="Main"
            onPointerLeave={rest}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) rest()
            }}
          >
            <span className="nav-bar" ref={bar} aria-hidden="true" />
            {LINKS.map(([id, label], i) => (
              <a
                key={id}
                href={`/${id}/`}
                aria-current={page === id ? 'page' : undefined}
                style={{ '--i': i } as CSSProperties}
                onPointerEnter={(e) => e.pointerType === 'mouse' && place(e.currentTarget)}
                onFocus={(e) => place(e.currentTarget)}
              >
                <Roll>{label}</Roll>
              </a>
            ))}
            <a
              className="button call"
              href={TEL}
              onFocus={rest}
              style={{ '--i': LINKS.length } as CSSProperties}
            >
              <Icon name="phone" />
              Call {PHONE}
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}

export function Footer({ page }: { page: string }) {
  return (
    <footer className="footer">
      {/* The invitation. Contact already ends with every way to reach us. */}
      {page !== 'contact' && (
        <div className="wrap footer-cta">
          <h2>Start learning at Apex.</h2>
          <div>
            <p>
              Call or WhatsApp us to ask about fees and class times, or come and see a class at Yari
              Chowk, Birendranagar.
            </p>
            <div className="actions">
              <a className="button" href={TEL}>
                <Icon name="phone" />
                Call {PHONE}
              </a>
              <a className="button outline" href={WHATSAPP}>
                <Icon name="chat" />
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      )}
      <div className="footer-base">
        <div className="wrap footer-grid">
          <div className="footer-about">
            <p>
              Apex Computer Institute: computer, language and tuition classes in {ADDRESS}, Karnali
              Province, Nepal.
            </p>
            <a className="footer-map" href={MAP}>
              <Icon name="pin" />
              Get directions
            </a>
          </div>
          <FooterLinks
            title="Computer courses"
            links={COURSES.map((c) => [`/courses/#${c.id}`, c.short])}
          />
          <FooterLinks
            title="More classes"
            links={[
              ['/courses/#languages', 'Japanese and Korean'],
              ['/courses/#tuition', 'Class 10–12 tuition'],
            ]}
          />
          <FooterLinks title="Pages" links={LINKS.map(([id, label]) => [`/${id}/`, label])} />
          <div className="footer-contact">
            <FooterLinks
              title="Contact"
              links={[
                [TEL, `Call ${PHONE}`],
                [WHATSAPP, 'WhatsApp'],
              ]}
            />
            <p className="copyright">
              © {new Date().getFullYear()} Apex Computer Institute, Birendranagar, Surkhet
            </p>
          </div>
        </div>
        {/* The name, set large and pressed into the page. Decoration only. */}
        <FooterMark />
      </div>
    </footer>
  )
}

function FooterLinks({ title, links }: { title: string; links: string[][] }) {
  return (
    <nav aria-label={title}>
      <h3>{title}</h3>
      <ul>
        {links.map(([href, label]) => (
          <li key={label}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={TEL}>
        <Icon name="phone" />
        Call
      </a>
      <a href={WHATSAPP}>
        <Icon name="chat" />
        WhatsApp
      </a>
    </div>
  )
}

/** The page's title and one line of purpose, leading straight into its content. `aside` sits on
 * the right on wide screens (the course finder on Courses). */
export function PageTitle({
  title,
  aside,
  children,
}: {
  title: string
  aside?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className={aside ? 'page-title with-aside' : 'page-title'}>
      <div className="wrap page-title-row">
        <div>
          <h1>{title}</h1>
          <p>{children}</p>
        </div>
        {aside}
      </div>
    </div>
  )
}

export function Picture({ photo, className }: { photo: Photo; className?: string }) {
  return (
    <figure className={className ? `picture ${className}` : 'picture'}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
      {/* A reminder while developing; samples must be replaced before launch. */}
      {photo.sample && import.meta.env.DEV && <span className="sample-tag">Sample photo</span>}
    </figure>
  )
}

/**
 * The big embossed APEX at the foot of every page. Where the pointer is, the letters glow in the
 * logo's red and yellow: a second copy of the word, coloured, shows only inside a soft circle
 * that follows the pointer. Decoration only, so hidden from screen readers.
 */
function FooterMark() {
  const ref = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left
    const y = e.clientY - box.top
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      ref.current?.style.setProperty('--mx', `${x}px`)
      ref.current?.style.setProperty('--my', `${y}px`)
    })
  }
  return (
    <div className="footer-mark" aria-hidden="true" ref={ref} onPointerMove={move}>
      <span className="mark-base">APEX</span>
      <span className="mark-glow">APEX</span>
    </div>
  )
}
