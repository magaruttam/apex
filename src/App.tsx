import { useEffect } from 'react'
import { Footer, Header, MobileBar } from './components/Layout.tsx'
import About from './pages/About.tsx'
import Admission from './pages/Admission.tsx'
import Contact from './pages/Contact.tsx'
import Courses from './pages/Courses.tsx'
import Gallery from './pages/Gallery.tsx'
import Home from './pages/Home.tsx'
import { useReveal } from './components/useReveal.ts'

function Page({ page }: { page: string }) {
  switch (page) {
    case 'courses':
      return <Courses />
    case 'about':
      return <About />
    case 'admission':
      return <Admission />
    case 'contact':
      return <Contact />
    case 'gallery':
      return <Gallery />
    default:
      return <Home />
  }
}

export default function App({ page }: { page: string }) {
  // The page renders after the browser has looked for the #anchor, so go there now.
  useEffect(() => {
    if (location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])
  // Scroll animation for the page and the footer's invitation; runs after the jump above.
  useReveal('#main')
  useReveal('.footer-cta')

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header page={page} />
      <main id="main" tabIndex={-1}>
        <Page page={page} />
      </main>
      <Footer page={page} />
      <MobileBar />
    </>
  )
}
