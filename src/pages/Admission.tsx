import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../components/Icons.tsx'
import { PageTitle, Picture } from '../components/Layout.tsx'
import { MessagePreview } from '../components/MessagePreview.tsx'
import { scrollToY } from '../smoothScroll.ts'
import { ADDRESS, COURSES, MAP, MAP_EMBED, PHONE, PHOTOS, TEL, WHATSAPP } from '../data.ts'

const ask = (text: string) => `${WHATSAPP}?text=${encodeURIComponent(text)}`

const COURSE_KEYS = [
  ...COURSES.map((c) => ({ id: c.id, name: c.short })),
  { id: 'languages', name: 'Japanese and Korean' },
  { id: 'tuition', name: 'Class 10–12 tuition' },
]

const JOIN_TEXT =
  'Hello Apex Computer Institute, I want to join. Please tell me the current fee, class times and which documents to bring.'

const STEPS: { name: string; text: string; body: () => ReactNode; visual: () => ReactNode }[] = [
  {
    name: 'Choose a course',
    text: 'Read the course list, or call us for advice.',
    visual: () => <Picture photo={PHOTOS.office} />,
    body: () => (
      <>
        <div className="journey-keys">
          {COURSE_KEYS.map((c, i) => (
            <a key={c.id} className="f-key" href={`/courses/#${c.id}`}>
              <span className="f-num" aria-hidden="true">
                F{i + 1}
              </span>
              {c.name}
            </a>
          ))}
        </div>
        <p className="journey-aside">
          Not sure which one? <a href={TEL}>Call {PHONE}</a> and we will help you pick.
        </p>
      </>
    ),
  },
  {
    name: 'Contact us',
    text: 'Ask for the current fee, class times and which documents to bring.',
    visual: () => (
      <MessagePreview text={JOIN_TEXT} note="Ask on WhatsApp sends this message for you." />
    ),
    body: () => (
      <div className="actions">
        <a className="button" href={TEL}>
          <Icon name="phone" />
          Call {PHONE}
        </a>
        <a className="button outline" href={ask(JOIN_TEXT)}>
          <Icon name="chat" />
          Ask on WhatsApp
        </a>
      </div>
    ),
  },
  {
    name: 'Visit the institute',
    text: 'Come to Yari Chowk, see the institute and fill in the admission form.',
    // A map of the area, not a photo: a stock classroom beside our address would pass as Apex.
    visual: () => (
      <iframe
        className="journey-map"
        title="Map of Yari Chowk, Birendranagar, Surkhet"
        src={MAP_EMBED}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    ),
    body: () => (
      <>
        <p className="journey-place">
          <Icon name="pin" />
          {ADDRESS}
        </p>
        <p className="journey-aside">Call before you come to check opening hours.</p>
        <div className="actions">
          <a className="button outline" href={MAP}>
            <Icon name="pin" />
            Get directions
          </a>
        </div>
      </>
    ),
  },
  {
    name: 'Start your class',
    text: 'Agree a class time that suits you and begin.',
    visual: () => <Picture photo={PHOTOS.grammarLesson} />,
    body: () => (
      <div className="actions">
        <a
          className="button"
          href={ask(
            'Hello Apex Computer Institute, I am ready to start. Which class times have seats?',
          )}
        >
          <Icon name="chat" />
          Ask which times have seats
        </a>
        <a className="button outline" href={TEL}>
          <Icon name="phone" />
          Call {PHONE}
        </a>
      </div>
    ),
  },
]

/**
 * The four steps as a pinned scroll section. On wide screens the stage stays in place while the
 * page scrolls past a runway; how far you are through the runway picks the step. The page keeps
 * its own scrolling: this only listens. Clicking a step scrolls to its place. On phones every step
 * is shown as a plain list.
 */
function Journey() {
  const [step, setStep] = useState(0)
  const wrap = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLSpanElement>(null)
  const pinned = () => matchMedia('(min-width: 961px)').matches

  // Where the stage pins, and how much page scrolls past while it is pinned.
  const measure = () => {
    const el = wrap.current!
    const top = parseFloat(getComputedStyle(stage.current!).top) || 0
    return { el, top, range: Math.max(1, el.offsetHeight - stage.current!.offsetHeight) }
  }

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (!pinned()) return
      const { el, top, range } = measure()
      const p = Math.min(1, Math.max(0, (top - el.getBoundingClientRect().top) / range))
      fill.current?.style.setProperty('--progress', String(p))
      setStep(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
    }
  }, [])

  const jump = (i: number) => {
    const { el, top, range } = measure()
    const start = el.getBoundingClientRect().top + scrollY - top
    scrollToY(start + (range * (i + 0.5)) / STEPS.length)
  }

  return (
    <div className="journey" ref={wrap}>
      <div className="journey-stage" ref={stage}>
        <nav className="journey-steps" aria-label="Steps to join">
          <span className="journey-track" aria-hidden="true">
            <span ref={fill} />
          </span>
          {STEPS.map((s, i) => (
            <button
              key={s.name}
              type="button"
              aria-current={i === step ? 'step' : undefined}
              className={i < step ? 'done' : undefined}
              onClick={() => jump(i)}
            >
              <span className="journey-key" aria-hidden="true">
                {i < step ? <Icon name="check" /> : i + 1}
              </span>
              <span className="journey-name">{s.name}</span>
            </button>
          ))}
        </nav>
        <ol className="journey-panels">
          {STEPS.map((s, i) => (
            <li
              key={s.name}
              className="journey-panel"
              data-on={i === step || undefined}
              aria-labelledby={`step-${i}`}
            >
              <div className="journey-copy">
                <p className="journey-count">
                  Step {i + 1} of {STEPS.length}
                </p>
                <h2 id={`step-${i}`}>{s.name}</h2>
                <p className="journey-text">{s.text}</p>
                {s.body()}
              </div>
              <div className="journey-visual">{s.visual()}</div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

const FAQ = [
  [
    'Do I need any computer knowledge to join?',
    'No. The Basic Computer & Office Package course starts from zero.',
  ],
  [
    'Do you teach Nepali typing for Lok Sewa?',
    'Yes. We teach Nepali typing in Unicode and Preeti, and English typing, with timed practice.',
  ],
  [
    'What are the class timings?',
    'Call or message us with the time that suits you, and we will tell you which classes have seats.',
  ],
  ['How much are the fees?', 'Fees depend on the course. Call or visit us for the current fees.'],
  [
    'Will I get a certificate?',
    'Ask us about the certificate for your course before you join, and we will explain who issues it.',
  ],
  [
    'Where are you located?',
    'At Yari Chowk, Birendranagar, Surkhet. Call us if you need help finding the building.',
  ],
]

export default function Admission() {
  return (
    <>
      <PageTitle title="Admission">Four steps to join. Ask us anything before you pay.</PageTitle>
      <section className="wrap admission" aria-label="How to join">
        <Journey />
      </section>
      <section className="faq">
        <div className="wrap faq-row">
          <div className="faq-intro">
            <h2>Questions before you join</h2>
            <p>About joining, fees, class times and certificates.</p>
            <p className="faq-ask">
              Not listed?{' '}
              <a href={ask('Hello Apex Computer Institute, I have a question about admission:')}>
                Ask us on WhatsApp
              </a>{' '}
              or <a href={TEL}>call {PHONE}</a>.
            </p>
          </div>
          <div>
            {FAQ.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Icon name="down" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
