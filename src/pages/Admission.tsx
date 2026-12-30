import { Icon } from '../components/Icons.tsx'
import { PageTitle } from '../components/Layout.tsx'

const STEPS = [
  ['Choose a course', 'Read the course list, or call us for advice.'],
  ['Contact us', 'Ask for the current fee, class times and which documents to bring.'],
  ['Visit the institute', 'Come to Yari Chowk, see the institute and fill in the admission form.'],
  ['Start your class', 'Agree a class time that suits you and begin.'],
]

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
      <PageTitle title="Admission">
        Joining takes four steps, and you can ask us anything before you pay.
      </PageTitle>
      <section className="wrap admission" aria-label="How to join">
        <ol className="steps">
          {STEPS.map(([name, text]) => (
            <li key={name}>
              <h2>{name}</h2>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <a className="button" href="/contact/">
          Send an enquiry
        </a>
      </section>
      <section className="faq">
        <div className="wrap faq-row">
          <h2>Common questions</h2>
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
