import { useRef, useState } from 'react'
import { COURSES, type CourseId } from '../data.ts'
import { Icon } from './Icons.tsx'

function OfficeTask() {
  const [marks, setMarks] = useState(['72', '65', '81'])
  const total = marks.reduce((sum, m) => sum + (Number(m) || 0), 0)
  return (
    <div>
      <h3>Add up marks in a spreadsheet</h3>
      <p>Change any mark. The total updates itself, as it does with a formula in Excel.</p>
      <table className="sheet">
        <thead>
          <tr>
            <td />
            <th scope="col">A</th>
            <th scope="col">B</th>
          </tr>
        </thead>
        <tbody>
          {['English', 'Nepali', 'Mathematics'].map((subject, i) => (
            <tr key={subject}>
              <th scope="row">{i + 1}</th>
              <td>{subject}</td>
              <td>
                <input
                  type="number"
                  min="0"
                  max="100"
                  inputMode="numeric"
                  aria-label={`${subject} mark`}
                  value={marks[i]}
                  onChange={(e) => setMarks(marks.map((m, j) => (j === i ? e.target.value : m)))}
                />
              </td>
            </tr>
          ))}
          <tr className="total">
            <th scope="row">4</th>
            <td>
              Total <code>=SUM(B1:B3)</code>
            </td>
            <td>
              <output>{total}</output>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

const LINE = 'Practise a little every day and your fingers will learn the keys.'

function TypingTask() {
  const [text, setText] = useState('')
  const [start, setStart] = useState(0)
  const [result, setResult] = useState('')
  const input = useRef<HTMLInputElement>(null)

  function type(value: string) {
    if (result) return
    const now = performance.now()
    const began = text ? start : now
    if (!text) setStart(now)
    setText(value)
    if (value.length >= LINE.length) {
      const minutes = Math.max((now - began) / 60000, 0.01)
      const right = [...LINE].filter((c, i) => value[i] === c).length
      const wpm = Math.round(LINE.length / 5 / minutes)
      setResult(`${wpm} words per minute, ${Math.round((right / LINE.length) * 100)}% correct`)
    }
  }

  return (
    <div>
      <h3>Type one line and see your speed</h3>
      <p>The timer starts with your first letter.</p>
      <p className="typing-line">
        {[...LINE].map((c, i) => (
          <span key={i} className={i < text.length ? (text[i] === c ? 'ok' : 'bad') : ''}>
            {c}
          </span>
        ))}
      </p>
      <input
        ref={input}
        className="typing-input"
        aria-label="Type the line above"
        placeholder="Start typing here"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        maxLength={LINE.length}
        value={text}
        readOnly={!!result}
        onPaste={(e) => e.preventDefault()}
        onChange={(e) => type(e.target.value)}
      />
      <p className="result" role="status">
        {result}
      </p>
      {result && (
        <button
          type="button"
          className="button outline"
          onClick={() => {
            setText('')
            setResult('')
            input.current?.focus()
          }}
        >
          Try again
        </button>
      )}
    </div>
  )
}

const ANSWERS = ['Ctrl + P', 'Ctrl + S', 'Ctrl + V', 'Ctrl + Z']

function LokSewaTask() {
  const [picked, setPicked] = useState('')
  return (
    <div>
      <fieldset className="quiz">
        <legend>Which shortcut saves a document in MS Word?</legend>
        {ANSWERS.map((answer) => (
          <label key={answer}>
            <input
              type="radio"
              name="quiz"
              checked={picked === answer}
              onChange={() => setPicked(answer)}
            />
            {answer}
          </label>
        ))}
      </fieldset>
      <p className="result" role="status">
        {picked &&
          (picked === 'Ctrl + S'
            ? 'Correct. Ctrl + S saves your work.'
            : `Not quite. ${picked} ${{ 'Ctrl + P': 'prints', 'Ctrl + V': 'pastes', 'Ctrl + Z': 'undoes the last change' }[picked]}. Try another.`)}
      </p>
    </div>
  )
}

const rupees = (n: number) =>
  `Rs. ${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

function TallyTask() {
  const [amount, setAmount] = useState('20000')
  const value = Math.min(Math.max(Number(amount) || 0, 0), 99999999)
  const vat = Math.round(value * 13) / 100
  return (
    <div>
      <h3>Work out VAT on a sales bill</h3>
      <p>Enter a price. Nepal’s 13% VAT is added, as in a sales voucher.</p>
      <div className="bill">
        <label htmlFor="bill-amount">Price before VAT (Rs.)</label>
        <input
          id="bill-amount"
          type="number"
          min="0"
          max="99999999"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <span>VAT at 13%</span>
        <output htmlFor="bill-amount">{rupees(vat)}</output>
        <strong>Bill total</strong>
        <output htmlFor="bill-amount" className="bill-total">
          {rupees(value + vat)}
        </output>
      </div>
    </div>
  )
}

const SCHEMES = [
  { name: 'Red and yellow', bg: '#d9341d', ink: '#fff', cup: '#ffd04a' },
  { name: 'Green and cream', bg: '#0d5c46', ink: '#fff3cf', cup: '#f2a541' },
  { name: 'Yellow and navy', bg: '#ffc93c', ink: '#14234a', cup: '#d9341d' },
]

function DesignTask() {
  const [index, setIndex] = useState(0)
  const [big, setBig] = useState(true)
  const { bg, ink, cup } = SCHEMES[index]
  return (
    <div className="design-task">
      <div>
        <h3>Design a tea shop poster</h3>
        <p>Change the colours and the heading size. Which version can you read from far away?</p>
        <fieldset className="choices">
          <legend>Colours</legend>
          {SCHEMES.map((s, i) => (
            <label key={s.name}>
              <input
                type="radio"
                name="scheme"
                checked={i === index}
                onChange={() => setIndex(i)}
              />
              {s.name}
            </label>
          ))}
        </fieldset>
        <label className="toggle">
          <input type="checkbox" checked={big} onChange={(e) => setBig(e.target.checked)} />
          Large heading
        </label>
      </div>
      <svg
        className="poster"
        viewBox="0 0 300 400"
        role="img"
        aria-label={`Sample tea shop poster in ${SCHEMES[index].name.toLowerCase()}`}
      >
        <rect width="300" height="400" fill={bg} />
        <text x="24" y={big ? 84 : 52} fill={ink} fontWeight="800" fontSize={big ? 72 : 28}>
          Hot tea
        </text>
        <text x="24" y={big ? 118 : 78} fill={ink} fontWeight="600" fontSize="20">
          Fresh every morning
        </text>
        <g fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round">
          <path d="M112 202q-14-18 0-34t0-32M150 202q-14-18 0-34t0-32M188 202q-14-18 0-34t0-32" />
          <path d="M218 250h18a28 28 0 0 1 0 56h-28" strokeWidth="14" />
        </g>
        <path d="M78 222h144l-14 112a22 22 0 0 1-22 19h-72a22 22 0 0 1-22-19Z" fill={cup} />
        <ellipse cx="150" cy="222" rx="72" ry="13" fill={ink} />
        <ellipse cx="150" cy="223" rx="60" ry="8" fill="#8a4a1f" />
        <rect x="52" y="362" width="196" height="9" rx="4.500" fill={ink} />
      </svg>
    </div>
  )
}

const TASKS: Record<CourseId, () => React.ReactNode> = {
  office: OfficeTask,
  typing: TypingTask,
  'lok-sewa': LokSewaTask,
  tally: TallyTask,
  design: DesignTask,
}

export function TryIt() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const course = COURSES[active]
  const Task = TASKS[course.id]

  function onKeyDown(event: React.KeyboardEvent) {
    const last = COURSES.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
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
    <section className="try">
      <div className="wrap">
        <h2>Try a small piece of each course</h2>
        <p className="lede">Five one-minute tasks, made for this page. Nothing is saved.</p>
        <div className="tabs" role="tablist" aria-label="Courses to try" onKeyDown={onKeyDown}>
          {COURSES.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-controls="try-panel"
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              {c.short}
            </button>
          ))}
        </div>
        <div
          className="try-panel"
          id="try-panel"
          role="tabpanel"
          aria-labelledby={`tab-${course.id}`}
        >
          <div className="task" key={course.id}>
            <Task />
          </div>
          <div className="try-about">
            <h3>{course.name}</h3>
            <p>{course.description}</p>
            <a className="text-link" href={`/courses/#${course.id}`}>
              See what the course covers <Icon name="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
