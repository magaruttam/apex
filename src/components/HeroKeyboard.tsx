import { useEffect, useRef, useState } from 'react'
import { COURSES, WHATSAPP } from '../data.ts'

type KeyDef = { id: string; label?: string; w?: number }
const k = (id: string, w = 1, label?: string): KeyDef => ({ id, w, label })
const letters = (s: string) => [...s].map((c) => k(c))

// Each row adds up to 15 key widths, like a real keyboard.
const ROWS: KeyDef[][] = [
  [...letters('`1234567890-='), k('Backspace', 2, 'Backspace')],
  [k('Tab', 1.5, 'Tab'), ...letters('qwertyuiop[]'), k('\\', 1.5)],
  [k('Caps', 1.75, 'Caps'), ...letters("asdfghjkl;'"), k('Enter', 2.25, 'Enter')],
  [k('Shift', 2.25, 'Shift'), ...letters('zxcvbnm,./'), k('Shift', 2.75, 'Shift')],
  [
    k('Ctrl', 1.5, 'Ctrl'),
    k('Alt', 1.5, 'Alt'),
    k(' ', 9),
    k('Alt', 1.5, 'Alt'),
    k('Ctrl', 1.5, 'Ctrl'),
  ],
]

// What the screen types by itself until the visitor takes over. Every phrase is a class Apex runs.
const PHRASES = [
  'MS Word and Excel',
  'Nepali typing',
  'Lok Sewa preparation',
  'Tally accounting',
  'Japanese',
  'Korean',
  'Class 12 accounts',
]

// When the visitor types, the hero headline follows if their words match a class. Order matters.
const MATCH: [RegExp, string][] = [
  [/japan/, 'Japanese'],
  [/korea/, 'Korean'],
  [/lok|sewa/, 'Computer'],
  [/tally/, 'Tally'],
  [/typ|nepali|preeti|unicode/, 'Typing'],
  [/math/, 'Maths'],
  [/science/, 'Science'],
  [/account/, 'Accounts'],
  [/economic/, 'Economics'],
  [/computer|office|word|excel|powerpoint|basic/, 'Computer'],
]

function topicOf(text: string) {
  const find = (t: string) => MATCH.find(([re]) => re.test(t))?.[1]
  const t = text.toLowerCase()
  // The newest word wins, so "korean or tally" follows the visitor to Tally.
  for (let i = t.length - 1; i >= 0; i--) {
    const found = find(t.slice(i))
    if (found) return found
  }
  return undefined
}

const F_KEYS = [
  ...COURSES.map((c) => ({ href: `#course-${c.id}`, label: c.short })),
  { href: '#course-languages', label: 'Japanese & Korean' },
  { href: '#course-tuition', label: 'Class 10–12' },
]

const MAX = 40

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function keyId(key: string) {
  if (key === 'CapsLock') return 'Caps'
  if (key === 'Control') return 'Ctrl'
  return key.length === 1 ? key.toLowerCase() : key
}

export function HeroKeyboard({ onTopic }: { onTopic?: (topic: string) => void }) {
  const board = useRef<HTMLDivElement>(null)
  const desk = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  // With reduced motion the screen shows one phrase and does not type.
  const [text, setText] = useState(() => (still() ? PHRASES[0] : ''))
  const [mine, setMine] = useState(false)

  function flash(id: string) {
    const keys = board.current?.querySelectorAll<HTMLElement>(`[data-k="${CSS.escape(id)}"]`)
    keys?.forEach((el) => {
      el.classList.remove('lit')
      // Restart the press even when the same key comes twice in a row.
      void el.offsetWidth
      el.classList.add('lit')
      setTimeout(() => el.classList.remove('lit'), 140)
    })
  }

  // The self-typing demo. It stops for good once the visitor types.
  useEffect(() => {
    if (mine) return
    if (still()) return
    let timer = 0
    let phrase = 0
    let shown = ''
    let deleting = false
    let visible = true

    function step() {
      if (!visible || document.hidden) {
        timer = window.setTimeout(step, 400)
        return
      }
      const target = PHRASES[phrase]
      if (!deleting && shown.length < target.length) {
        const next = target[shown.length]
        shown += next
        flash(next === next.toUpperCase() && next !== next.toLowerCase() ? 'Shift' : keyId(next))
        if (next !== next.toLowerCase()) flash(next.toLowerCase())
        setText(shown)
        timer = window.setTimeout(step, 70 + Math.random() * 90)
      } else if (!deleting) {
        deleting = true
        timer = window.setTimeout(step, 1500)
      } else if (shown.length > 0) {
        shown = shown.slice(0, -1)
        flash('Backspace')
        setText(shown)
        timer = window.setTimeout(step, 38)
      } else {
        deleting = false
        phrase = (phrase + 1) % PHRASES.length
        timer = window.setTimeout(step, 350)
      }
    }

    const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    // Watch the whole desk: on phones the keyboard sits below the fold, but the screen and the
    // headline it drives are in view.
    if (desk.current) watch.observe(desk.current)
    timer = window.setTimeout(step, 600)
    return () => {
      clearTimeout(timer)
      watch.disconnect()
    }
  }, [mine])

  // Once the visitor types, the headline follows what they type.
  useEffect(() => {
    const topic = mine ? topicOf(text) : undefined
    if (topic) onTopic?.(topic)
  }, [mine, text, onTopic])

  function takeOver() {
    if (mine) return
    setMine(true)
    setText('')
  }

  // Tapping a key on screen types without opening the phone's own keyboard.
  function tap(id: string) {
    takeOver()
    flash(id)
    setText((t) => {
      const now = mine ? t : ''
      if (id === 'Backspace') return now.slice(0, -1)
      if (id.length !== 1) return now
      return (now + id).slice(0, MAX)
    })
  }

  const ask = `${WHATSAPP}?text=${encodeURIComponent(
    `Hello Apex Computer Institute, I want to learn ${text.trim()}. Please tell me the fee and class times.`,
  )}`

  return (
    <div className="desk" ref={desk}>
      <div className="monitor">
        {/* The whole screen starts typing, not only the text line. */}
        <div className="screen" onClick={() => input.current?.focus()}>
          <div className="screen-line">
            <label htmlFor="try-type" className="prompt">
              I want to learn
            </label>
            <input
              ref={input}
              id="try-type"
              className="screen-input"
              value={text}
              maxLength={MAX}
              autoComplete="off"
              spellCheck={false}
              onFocus={takeOver}
              onKeyDown={(e) => {
                flash(keyId(e.key))
                if (e.key === 'Enter' && text.trim()) window.open(ask, '_blank', 'noopener')
              }}
              onChange={(e) => {
                setMine(true)
                setText(e.target.value)
              }}
            />
          </div>
          <p className="screen-hint" aria-live="polite">
            {mine && text.trim() ? (
              <a href={ask}>Ask about {text.trim()} on WhatsApp</a>
            ) : (
              'Click here and type what you want to learn'
            )}
          </p>
        </div>
      </div>

      <nav className="f-keys" aria-label="Choose a class">
        {F_KEYS.map((f, i) => (
          <a key={f.href} className="f-key" href={f.href}>
            <span className="f-num" aria-hidden="true">
              F{i + 1}
            </span>
            {f.label}
          </a>
        ))}
      </nav>

      <div className="keyboard" ref={board} aria-hidden="true">
        {ROWS.map((row, r) => (
          <div className="kb-row" key={r}>
            {row.map((key, i) => (
              <span
                key={i}
                className={key.label ? 'kb-key mod' : 'kb-key'}
                data-k={key.id}
                style={{ flexGrow: key.w }}
                onPointerDown={(e) => {
                  e.preventDefault()
                  tap(key.id)
                }}
              >
                {key.label ?? (key.id === ' ' ? '' : key.id)}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
