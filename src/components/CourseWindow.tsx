import { useEffect, useRef, useState } from 'react'
import { COURSES, PHOTOS, SUBJECTS, type Course } from '../data.ts'
import { Ask } from './Ask.tsx'
import { Icon } from './Icons.tsx'
import { Picture } from './Layout.tsx'
import { TASKS } from './Tasks.tsx'

type Item =
  | { id: Course['id']; group: string; name: string; course: Course }
  | { id: 'languages' | 'tuition'; group: string; name: string; course?: undefined }

const ITEMS: Item[] = [
  ...COURSES.map((c) => ({ id: c.id, group: 'Computer', name: c.short, course: c })),
  { id: 'languages', group: 'Languages', name: 'Japanese and Korean' },
  { id: 'tuition', group: 'School tuition', name: 'Class 10, 11 and 12' },
]
const GROUPS = [...new Set(ITEMS.map((i) => i.group))]

function fromHash() {
  const id = location.hash.replace('#course-', '')
  const index = ITEMS.findIndex((i) => i.id === id)
  return index < 0 ? undefined : index
}

/** The courses as one window: pick a class on the left, read and try it on the right. */
export function CourseWindow() {
  const [active, setActive] = useState(() => fromHash() ?? 0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const item = ITEMS[active]

  // On phones the tabs are one row that scrolls sideways: keep the chosen one in view. Only the
  // row scrolls (never the page), and only when the tab is cut off. The first move is instant: a
  // smooth one would be cut short by the page jumping to a #course- link.
  const moved = useRef(false)
  useEffect(() => {
    const tab = tabs.current[active]
    const row = tab?.closest<HTMLElement>('.window-side')
    if (!tab || !row || row.scrollWidth <= row.clientWidth) return
    const t = tab.getBoundingClientRect()
    const r = row.getBoundingClientRect()
    const pad = 16
    if (t.left < r.left + pad || t.right > r.right - pad * 2.5)
      row.scrollBy({ left: t.left - r.left - pad, behavior: moved.current ? 'smooth' : 'instant' })
    moved.current = true
  }, [active])

  // Links to #course-<id> (the hero's F-keys) open that class. Listen to the click as well as
  // hashchange: a link to the hash already in the address fires no hashchange.
  useEffect(() => {
    const open = () => {
      const index = fromHash()
      if (index !== undefined) setActive(index)
    }
    const click = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="#course-"]')
      if (!link) return
      const id = link.getAttribute('href')!.slice('#course-'.length)
      const index = ITEMS.findIndex((i) => i.id === id)
      if (index !== -1) setActive(index)
    }
    addEventListener('hashchange', open)
    document.addEventListener('click', click)
    return () => {
      removeEventListener('hashchange', open)
      document.removeEventListener('click', click)
    }
  }, [])

  function onKeyDown(event: React.KeyboardEvent) {
    const last = ITEMS.length - 1
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="window">
      <div className="window-bar">
        <span className="window-path">
          Courses <span aria-hidden="true">›</span> {item.group} <span aria-hidden="true">›</span>{' '}
          <strong>{item.name}</strong>
        </span>
        <span className="window-count">{ITEMS.length} classes</span>
      </div>
      <div className="window-body">
        <div
          className="window-side"
          role="tablist"
          aria-label="Classes"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
        >
          {GROUPS.map((group) => (
            <div key={group} className="side-group" role="presentation">
              <p className="side-title" role="presentation">
                {group}
              </p>
              {ITEMS.map((it, i) =>
                it.group === group ? (
                  <button
                    key={it.id}
                    ref={(el) => {
                      tabs.current[i] = el
                    }}
                    type="button"
                    role="tab"
                    id={`course-${it.id}`}
                    aria-controls="course-pane"
                    aria-selected={i === active}
                    tabIndex={i === active ? 0 : -1}
                    onClick={() => setActive(i)}
                  >
                    {it.name}
                  </button>
                ) : null,
              )}
            </div>
          ))}
        </div>
        <div
          className="window-pane"
          id="course-pane"
          role="tabpanel"
          aria-labelledby={`course-${item.id}`}
        >
          <div className="pane" key={item.id}>
            {item.course ? <CoursePane course={item.course} /> : <OtherPane id={item.id} />}
          </div>
        </div>
      </div>
    </div>
  )
}

function CoursePane({ course }: { course: Course }) {
  const Task = TASKS[course.id]
  return (
    <>
      <div className="pane-head">
        <h3>{course.name}</h3>
        <p className="lede">{course.description}</p>
        <p className="pane-who">
          <strong>Who it is for:</strong> {course.who}
        </p>
      </div>
      <ul className="topics">
        {course.topics.map((t) => (
          <li key={t}>
            <Icon name="check" />
            {t}
          </li>
        ))}
      </ul>
      <div className="actions">
        <Ask about={course.name} />
        <a className="button outline" href={`/courses/#${course.id}`}>
          Read the full course
        </a>
      </div>
      {/* The task comes after the actions, so asking about the course stays on screen. */}
      <div className="pane-try">
        <div className="task">
          <Task />
        </div>
      </div>
    </>
  )
}

function OtherPane({ id }: { id: 'languages' | 'tuition' }) {
  if (id === 'languages') {
    return (
      <>
        <div className="pane-head">
          <p className="glyphs" aria-hidden="true">
            <span lang="ja">日本語</span> <span lang="ko">한국어</span>
          </p>
          <h3>Japanese and Korean</h3>
          <p className="lede">
            Study either language at Yari Chowk. Ask us which levels and class times are running
            now.
          </p>
        </div>
        <Picture photo={PHOTOS.office} className="pane-photo" />
        <div className="actions">
          <Ask about="Japanese / Korean language" />
          <a className="button outline" href="/courses/#languages">
            Read more
          </a>
        </div>
      </>
    )
  }
  return (
    <>
      <div className="pane-head">
        <h3>Tuition for Class 10, 11 and 12</h3>
        <p className="lede">
          Subject tuition for school and +2 students. Tell us your class and we will confirm which
          subjects are running.
        </p>
      </div>
      <ul className="subjects">
        {SUBJECTS.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <Picture photo={PHOTOS.fullClass} className="pane-photo" />
      <div className="actions">
        <Ask about="Class 10–12 tuition" />
        <a className="button outline" href="/courses/#tuition">
          Read more
        </a>
      </div>
    </>
  )
}
