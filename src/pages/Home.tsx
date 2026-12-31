import { useCallback, useEffect, useRef, useState } from 'react'
import { CourseWindow } from '../components/CourseWindow.tsx'
import { EnquiryForm } from '../components/EnquiryForm.tsx'
import { Reviews } from '../components/Proof.tsx'
import { HeroKeyboard } from '../components/HeroKeyboard.tsx'
import { Icon } from '../components/Icons.tsx'
import { Picture } from '../components/Layout.tsx'
import { MessagePreview } from '../components/MessagePreview.tsx'
import { RollingWord } from '../components/RollingWord.tsx'
import { MAP, PHONE, PHOTOS, TEL, WHATSAPP } from '../data.ts'

const GREETING = 'Hello Apex Computer Institute, I would like to ask about a class.'

// What the hero headline rolls through, in order: "Learn [word] at Apex". Tuition shows its
// subjects by name. Lok Sewa is left out: "Learn Lok Sewa" doesn't read, and it is a computer course.
const TOPICS = ['Computer', 'Typing', 'Tally', 'Japanese', 'Korean', 'Maths', 'Science', 'Accounts']

export default function Home() {
  const [draft, setDraft] = useState(GREETING)
  const [topic, setTopic] = useState(TOPICS[0])
  // Once the visitor types on the screen, the headline follows them instead of its own clock.
  const [typed, setTyped] = useState(false)
  const hero = useRef<HTMLElement>(null)
  const follow = useCallback((t: string) => {
    setTyped(true)
    setTopic(t)
  }, [])

  // The headline names a new class every 1.8s while the hero is on screen.
  useEffect(() => {
    if (typed || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let visible = true
    const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    if (hero.current) watch.observe(hero.current)
    const timer = setInterval(() => {
      if (visible && !document.hidden)
        setTopic((t) => TOPICS[(TOPICS.indexOf(t) + 1) % TOPICS.length])
    }, 1800)
    return () => {
      clearInterval(timer)
      watch.disconnect()
    }
  }, [typed])
  return (
    <>
      <section className="hero" ref={hero}>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            {/* The red word follows the screen beside it; screen readers get one steady heading. */}
            <h1 className="hero-title">
              <span className="sr-only">
                Learn computer, typing, Tally, Japanese, Korean, maths, science or accounts at Apex
                Computer Institute, Surkhet
              </span>
              <span aria-hidden="true">
                <span className="hero-line">
                  Learn <RollingWord word={topic} />
                </span>
                at Apex
              </span>
            </h1>
            <p className="hero-lede">
              Computer courses, Japanese and Korean, and Class 10–12 tuition at Yari Chowk,
              Birendranagar, Surkhet. Beginners are welcome.
            </p>
            <div className="actions">
              <a className="button" href="#enquire">
                Send an enquiry
              </a>
              <a className="button outline" href={WHATSAPP}>
                <Icon name="chat" />
                WhatsApp us
              </a>
            </div>
          </div>
          <HeroKeyboard onTopic={follow} />
        </div>
      </section>

      <section className="classes" aria-labelledby="classes-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="classes-title">Find your class</h2>
            <p>
              Pick a class to see what you will learn. Each computer course has a one-minute task
              you can try here.
            </p>
          </div>
          <CourseWindow />
        </div>
      </section>

      <Reviews />

      <section className="wrap visit" aria-labelledby="visit-title">
        <div className="visit-photos">
          <Picture photo={PHOTOS.classDoorway} className="vp-main" />
          <Picture photo={PHOTOS.test} className="vp-a" />
          <Picture photo={PHOTOS.grammarLesson} className="vp-b" />
        </div>
        <div className="visit-copy">
          <h2 id="visit-title">Come and see a class</h2>
          <p className="lede">
            The institute is at Yari Chowk, Birendranagar, Surkhet. Call before you come to check
            opening hours, current fees and class times.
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
          <a className="text-link visit-gallery" href="/gallery/">
            See more photos in the gallery
          </a>
        </div>
      </section>

      <section className="enquire" id="enquire" aria-labelledby="enquire-title">
        <div className="wrap enquire-row">
          <div className="enquire-copy">
            <h2 id="enquire-title">Tell us what you want to learn</h2>
            <p className="lede">
              Fill in the form and WhatsApp opens with your message ready. We will reply with the
              current fee and which class times have seats.
            </p>
            <MessagePreview text={draft} />
          </div>
          <EnquiryForm onDraft={setDraft} />
        </div>
      </section>
    </>
  )
}
