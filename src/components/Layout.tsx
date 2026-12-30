import { useState } from 'react'
import { ADDRESS, COURSES, MAP, PHONE, TEL, WHATSAPP } from '../data.ts'
import { Icon, Logo } from './Icons.tsx'

const LINKS = [
  ['courses', 'Courses'],
  ['about', 'About'],
  ['admission', 'Admission'],
  ['contact', 'Contact'],
]

export function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false)
  return (
    <header
      className={page === 'home' ? 'header over' : 'header'}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap header-row">
        <a href="/" aria-label="Apex Computer Institute, home">
          <Logo />
        </a>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
          Menu
        </button>
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`/${id}/`} aria-current={page === id ? 'page' : undefined}>
              {label}
            </a>
          ))}
          <a className="button" href={TEL}>
            <Icon name="phone" />
            Call {PHONE}
          </a>
        </nav>
      </div>
    </header>
  )
}

export function Footer({ page }: { page: string }) {
  return (
    <footer className="footer">
      {page !== 'contact' && (
        <div className="wrap closing">
          <h2>Start learning at Yari Chowk, Surkhet</h2>
          <p>
            Tell us what you want to learn. Call before you visit to check opening hours, current
            fees and batch times.
          </p>
          <div className="actions">
            <a className="button" href={TEL}>
              <Icon name="phone" />
              Call {PHONE}
            </a>
            <a className="button outline" href={MAP}>
              <Icon name="pin" />
              Get directions
            </a>
          </div>
        </div>
      )}
      <svg className="wrap wordmark" viewBox="0 0 1000 92" aria-hidden="true">
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a363c" />
          <stop offset="1" stopColor="#0f1518" />
        </linearGradient>
        <text x="0" y="89" textLength="1000" fontSize="122" fontWeight="800" fill="url(#fade)">
          APEX INSTITUTE
        </text>
      </svg>
      <div className="wrap footer-grid">
        <div className="footer-about">
          <Logo />
          <p>Computer, language and tuition classes in {ADDRESS}, Karnali Province, Nepal.</p>
        </div>
        <FooterLinks
          title="Computer courses"
          links={COURSES.map((c) => [`/courses/#${c.id}`, c.short])}
        />
        <FooterLinks
          title="More classes"
          links={[
            ['/courses/#languages', 'Japanese'],
            ['/courses/#languages', 'Korean'],
            ['/courses/#tuition', 'Class 10–12 tuition'],
          ]}
        />
        <FooterLinks
          title="Pages"
          links={[['/', 'Home'], ...LINKS.map(([id, label]) => [`/${id}/`, label])]}
        />
        <FooterLinks
          title="Contact"
          links={[
            [TEL, `Call ${PHONE}`],
            [WHATSAPP, 'WhatsApp'],
            [MAP, 'Yari Chowk on the map'],
          ]}
        />
      </div>
      <p className="wrap copyright">
        © {new Date().getFullYear()} Apex Computer Institute. All rights reserved.
      </p>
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

export function PageTitle({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="page-title">
      <div className="wrap">
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </div>
  )
}
