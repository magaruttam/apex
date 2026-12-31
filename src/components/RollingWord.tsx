import { useState, type CSSProperties } from 'react'

function letters(word: string) {
  return [...word].map((c, i) => (
    <span className="ch" key={i} style={{ '--i': i } as CSSProperties}>
      {c === ' ' ? ' ' : c}
    </span>
  ))
}

/**
 * A word that rolls to a new one letter by letter: the old letters slide up and out while the
 * new ones roll in from below, one after another. Purely visual: give the heading a text
 * version for screen readers. With reduced motion the CSS turns the roll off and it just swaps.
 */
export function RollingWord({ word }: { word: string }) {
  const [roll, setRoll] = useState({ now: word, before: '', turn: 0 })
  // Remember the word we are leaving so it can roll out (React's "previous render" pattern).
  if (word !== roll.now) setRoll({ now: word, before: roll.now, turn: roll.turn + 1 })

  return (
    <span className="roll">
      {roll.before && (
        <span className="roll-layer out" key={`out-${roll.turn}`}>
          {letters(roll.before)}
        </span>
      )}
      <span className={roll.turn ? 'roll-layer in' : 'roll-layer'} key={`in-${roll.turn}`}>
        {letters(roll.now)}
      </span>
    </span>
  )
}
