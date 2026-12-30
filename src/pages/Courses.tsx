import { Icon } from '../components/Icons.tsx'
import { PageTitle } from '../components/Layout.tsx'
import { COURSES, SUBJECTS, WHATSAPP } from '../data.ts'

function Ask({ about }: { about: string }) {
  const text = `Hello Apex Computer Institute, please tell me the fee and class times for: ${about}`
  return (
    <a className="button" href={`${WHATSAPP}?text=${encodeURIComponent(text)}`}>
      <Icon name="chat" />
      Ask about fees and times
    </a>
  )
}

export default function Courses() {
  return (
    <>
      <PageTitle title="Courses">
        Choose the course that matches your goal. Not sure? Call us and we will help you pick.
      </PageTitle>
      <div className="wrap course-page">
        <nav className="course-index" aria-label="Courses on this page">
          {COURSES.map((c) => (
            <a key={c.id} href={`#${c.id}`}>
              {c.short}
            </a>
          ))}
          <a href="#languages">Japanese and Korean</a>
          <a href="#tuition">Class 10–12 tuition</a>
        </nav>
        <div>
          {COURSES.map((c) => (
            <section key={c.id} id={c.id} className="course">
              <h2>{c.name}</h2>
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
              <Ask about={c.name} />
            </section>
          ))}
          <section id="languages" className="course">
            <h2>Japanese and Korean</h2>
            <p className="lede">
              Classes in both languages at Yari Chowk. Contact us for the levels and class times
              running now.
            </p>
            <Ask about="Japanese / Korean language" />
          </section>
          <section id="tuition" className="course">
            <h2>Tuition for Class 10, 11 and 12</h2>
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
            <Ask about="Class 10–12 tuition" />
          </section>
        </div>
      </div>
    </>
  )
}
