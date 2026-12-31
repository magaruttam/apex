import { useRef, useState } from 'react'
import type { CourseId } from '../data.ts'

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
      <h3>Answer a Lok Sewa practice question</h3>
      <p>Pick one answer. You will see straight away if it is right.</p>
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

export const TASKS: Record<CourseId, () => React.ReactNode> = {
  office: OfficeTask,
  typing: TypingTask,
  'lok-sewa': LokSewaTask,
  tally: TallyTask,
}
