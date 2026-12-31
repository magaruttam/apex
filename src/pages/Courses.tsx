import { useEffect, useState, type ReactNode } from 'react'
import { Ask } from '../components/Ask.tsx'
import { TASKS } from '../components/Tasks.tsx'
import { Icon } from '../components/Icons.tsx'
import { PageTitle, Picture } from '../components/Layout.tsx'
import { COURSES, PHONE, PHOTOS, SUBJECTS, TEL, type Course } from '../data.ts'

const INDEX = [
  ...COURSES.map((c) => ({
    id: c.id,
    name: c.short,
    words: [c.name, c.short, c.description, c.who, ...c.topics].join(' '),
  })),
  {
    id: 'languages',
    name: 'Japanese and Korean',
    words: 'Japanese Korean language Japan Korea 日本語 한국어',
  },
  {
    id: 'tuition',
    name: 'Class 10–12 tuition',
    words: ['Class 10 11 12 +2 school tuition SEE maths', ...SUBJECTS].join(' '),
  },
]

/** Type what you want to learn; the courses that teach it appear as keys that jump to them. */
function CourseFinder() {
  const [query, setQuery] = useState('')
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = words.length
    ? INDEX.map((item, i) => ({ ...item, key: i + 1 })).filter((item) =>
        words.every((w) => item.words.toLowerCase().includes(w)),
      )
    : []
  return (
    <div className="finder">
      <label htmlFor="find">What do you want to learn?</label>
      <input
        id="find"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Excel, VAT, Preeti…"
        autoComplete="off"
        aria-describedby="find-result"
      />
      <div id="find-result" className="finder-result" aria-live="polite">
        {!words.length ? null : found.length ? (
          <>
            <p>
              {found.length === 1 ? 'Taught in this course:' : `Taught in ${found.length} courses:`}
            </p>
            <div className="finder-keys">
              {found.map((item) => (
                <a key={item.id} className="f-key" href={`#${item.id}`}>
                  <span className="f-num" aria-hidden="true">
                    F{item.key}
                  </span>
                  {item.name}
                </a>
              ))}
            </div>
          </>
        ) : (
          <p>
            Not in our course lists. <a href={TEL}>Call {PHONE}</a> and ask: we will tell you if a
            class covers it.
          </p>
        )}
      </div>
    </div>
  )
}

/** The id of the section being read: the one crossing a band near the top of the screen. */
function useReading() {
  const [reading, setReading] = useState<string>()
  useEffect(() => {
    const sections = INDEX.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setReading(e.target.id)
      },
      { rootMargin: '-30% 0px -65% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])
  return reading
}

/** A section's heading with its F-key, which lights while the section is being read. */
function CourseHead({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <div className="course-head">
      <span className="course-key" aria-hidden="true">
        F{INDEX.findIndex((i) => i.id === id) + 1}
      </span>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  )
}

/** Ask about this course, or open its small task right here. */
function CourseActions({ course }: { course: Course }) {
  const [open, setOpen] = useState(false)
  const Task = TASKS[course.id]
  const tray = `try-${course.id}`
  return (
    <>
      <div className="actions">
        <Ask about={course.name} label={`Ask about ${course.short} fees`} />
        <button
          type="button"
          className="button outline"
          aria-expanded={open}
          aria-controls={tray}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close the task' : 'Try a small task'}
        </button>
      </div>
      <div id={tray} className="try-tray" hidden={!open}>
        {open && (
          <div className="task">
            <Task />
          </div>
        )}
      </div>
    </>
  )
}

export default function Courses() {
  const reading = useReading()
  return (
    <>
      <PageTitle title="Courses" aside={<CourseFinder />}>
        Pick a course for your goal. Not sure? Call us.
      </PageTitle>
      <div className="wrap course-page">
        {/* Labelled F1–F6 like the homepage keyboard's function keys. */}
        <nav className="course-index" aria-label="Courses on this page">
          {INDEX.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={reading === item.id ? 'location' : undefined}
            >
              <span className="index-key" aria-hidden="true">
                F{i + 1}
              </span>
              <span>{item.name}</span>
            </a>
          ))}
        </nav>
        <div>
          {COURSES.map((c) => (
            <section
              key={c.id}
              id={c.id}
              className="course"
              data-reading={reading === c.id || undefined}
            >
              <CourseHead id={c.id} title={c.name} />
              <p className="lede">{c.description}</p>
              <h3>Who it is for</h3>
              <p>{c.who}</p>
              <h3>What you will learn</h3>
              <ul className="topics">
                {c.topics.map((t) => (
                  <li key={t}>
                    <Icon name="check" />
                    {t}
                  </li>
                ))}
              </ul>
              {c.note && <p className="note">{c.note}</p>}
              <CourseActions course={c} />
            </section>
          ))}
          <section
            id="languages"
            className="course"
            data-reading={reading === 'languages' || undefined}
          >
            <CourseHead id="languages" title="Japanese and Korean">
              <p className="glyphs small" aria-hidden="true">
                <span lang="ja">日本語</span> <span lang="ko">한국어</span>
              </p>
            </CourseHead>
            <Picture photo={PHOTOS.office} className="course-photo" />
            <p className="lede">
              Classes in both languages at Yari Chowk. Contact us for the levels and class times
              running now.
            </p>
            <Ask about="Japanese / Korean language" label="Ask about language class fees" />
          </section>
          <section
            id="tuition"
            className="course"
            data-reading={reading === 'tuition' || undefined}
          >
            <CourseHead id="tuition" title="Tuition for Class 10, 11 and 12" />
            <Picture photo={PHOTOS.fullClass} className="course-photo" />
            <p className="lede">
              Subject tuition for school and +2 students. Tell us your class and we will confirm
              which subjects are running.
            </p>
            <h3>Subjects</h3>
            <ul className="topics">
              {SUBJECTS.map((s) => (
                <li key={s}>
                  <Icon name="check" />
                  {s}
                </li>
              ))}
            </ul>
            <Ask about="Class 10–12 tuition" label="Ask about tuition fees" />
          </section>
        </div>
      </div>
    </>
  )
}
