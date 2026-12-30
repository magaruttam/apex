import { PageTitle } from '../components/Layout.tsx'

const VALUES = [
  ['Practice over memorising', 'You learn a program by using it to finish real tasks.'],
  ['Patience with beginners', 'It is fine if you have never used a computer before.'],
  ['Honest guidance', 'We help you choose the course that fits your goal.'],
  ['Respect for every student', 'Every question is worth asking.'],
]

export default function About() {
  return (
    <>
      <PageTitle title="About Apex Computer Institute">
        A computer training institute at Yari Chowk, Birendranagar, in the capital of Karnali
        Province.
      </PageTitle>
      <div className="wrap about">
        <div className="prose">
          <p className="lede">
            We help students, job seekers, office workers and anyone new to computers learn the
            skills they need for study, work and daily life.
          </p>
          <p>
            We focus on practice. Students learn by doing real tasks: typing letters, making
            spreadsheets, preparing presentations, keeping accounts and designing posters.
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
        <div className="values">
          <h2>What we value</h2>
          <dl>
            {VALUES.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  )
}
