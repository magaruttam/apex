import { EnquiryForm } from '../components/EnquiryForm.tsx'
import { HeroLight } from '../components/HeroLight.tsx'
import { Icon } from '../components/Icons.tsx'
import { TryIt } from '../components/TryIt.tsx'
import { COURSES, PHONE, SUBJECTS, TEL } from '../data.ts'

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroLight />
        <div className="wrap hero-copy">
          <h1>Learn practical computer skills in Surkhet</h1>
          <p>
            Office package, typing, Lok Sewa preparation, Tally and graphic design at Yari{'\u00a0'}Chowk,
            Birendranagar. Beginners are welcome.
          </p>
          <div className="actions">
            <a className="button" href="#enquire">
              Send an enquiry
            </a>
            <a className="button outline" href="/courses/">
              View courses
            </a>
          </div>
          <p className="hero-more">
            We also teach <a href="/courses/#languages">Japanese and Korean</a> and{' '}
            <a href="/courses/#tuition">Class 10–12 tuition</a>.
          </p>
        </div>
      </section>

      <section className="wrap courses" aria-labelledby="courses-title">
        <h2 id="courses-title">Computer courses</h2>
        <div className="course-grid">
          {COURSES.map((c, i) => (
            <a key={c.id} className={i === 0 ? 'card lead' : 'card'} href={`/courses/#${c.id}`}>
              <h3>{i === 0 ? c.name : c.short}</h3>
              <p>{c.summary}</p>
              <span className="text-link">
                View course <Icon name="arrow" />
              </span>
            </a>
          ))}
          <div className="advice">
            <h3>Not sure which to choose?</h3>
            <p>Tell us what you want to do and we will help you pick.</p>
            <a className="text-link" href={TEL}>
              <Icon name="phone" /> Call {PHONE}
            </a>
          </div>
        </div>
      </section>

      <section className="enquire" id="enquire">
        <div className="wrap enquire-row">
          <div>
            <h2>Tell us what you want to learn</h2>
            <p className="lede">
              Send your name, phone number and course. We will tell you the current fee and which
              class times have seats.
            </p>
            <p>
              Prefer to talk? <a href={TEL}>Call {PHONE}</a>.
            </p>
          </div>
          <EnquiryForm />
        </div>
      </section>

      <TryIt />

      <section className="wrap also" aria-labelledby="also-title">
        <h2 id="also-title">Languages and school tuition, at the same institute</h2>
        <div className="also-grid">
          <a className="language" href="/courses/#languages">
            <span className="glyphs" aria-hidden="true">
              <span lang="ja">日本語</span>
              <span lang="ko">한국어</span>
            </span>
            <h3>Japanese and Korean</h3>
            <p>Study either language at Yari Chowk. Ask us which classes are running now.</p>
            <span className="text-link">
              View language classes <Icon name="arrow" />
            </span>
          </a>
          <a className="tuition" href="/courses/#tuition">
            <h3>Tuition for Class 10, 11 and 12</h3>
            <ul>
              {SUBJECTS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <span className="text-link">
              View tuition <Icon name="arrow" />
            </span>
          </a>
        </div>
      </section>
    </>
  )
}
