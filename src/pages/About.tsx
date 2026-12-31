import { PageTitle, Picture } from '../components/Layout.tsx'
import { COURSES, PHOTOS } from '../data.ts'

const VALUES = [
  ['Practice over memorising', 'You learn a program by using it to finish real tasks.'],
  ['Patience with beginners', 'It is fine if you have never used a computer before.'],
  ['Honest guidance', 'We help you choose the course that fits your goal.'],
  ['Respect for every student', 'Every question is worth asking.'],
]

const STUDY = [
  ...COURSES.map((c) => ({ id: c.id, name: c.short })),
  { id: 'languages', name: 'Japanese and Korean' },
  { id: 'tuition', name: 'Class 10–12 tuition' },
]

export default function About() {
  return (
    <>
      <PageTitle title="About Apex">
        A computer institute at Yari Chowk, Birendranagar, Surkhet, Karnali Province, Nepal.
      </PageTitle>
      <div className="wrap about">
        <div className="prose">
          <p className="lede">
            We help students, job seekers, office workers and anyone new to computers learn the
            skills they need for study, work and daily life.
          </p>
          <p>
            We focus on practice. Students learn by doing real tasks: typing letters, making
            spreadsheets, preparing presentations and keeping accounts.
          </p>
          <p>
            Apex also teaches Japanese and Korean, and offers tuition for Class 10, 11 and 12, so
            you can study different subjects at one institute.
          </p>
          <h2>Our mission</h2>
          <p>
            To make practical computer skills easy, affordable and available to every learner in
            Surkhet and Karnali.
          </p>
          <h2>Our vision</h2>
          <p>
            To be a trusted place in Karnali where people gain the digital skills to find work,
            start businesses and serve their communities.
          </p>
        </div>
        <Picture photo={PHOTOS.classBoard} className="about-photo" />
      </div>
      <section className="wrap values" aria-labelledby="values-title">
        <h2 id="values-title">What we value</h2>
        <dl>
          {VALUES.map(([name, text]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="study" aria-labelledby="study-title">
        <div className="wrap">
          <h2 id="study-title">What you can study here</h2>
          <p>Pick a class to see what you will learn.</p>
          {/* The same F-keys as the homepage keyboard, each opening its course. */}
          <nav className="study-keys" aria-label="Classes at Apex">
            {STUDY.map((s, i) => (
              <a key={s.id} className="f-key" href={`/courses/#${s.id}`}>
                <span className="f-num" aria-hidden="true">
                  F{i + 1}
                </span>
                {s.name}
              </a>
            ))}
          </nav>
        </div>
      </section>
    </>
  )
}
