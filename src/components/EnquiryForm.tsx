import { useId, useRef, useState } from 'react'
import { ENQUIRY_OPTIONS, PHONE, TEL, WHATSAPP } from '../data.ts'
import { Icon } from './Icons.tsx'

type Errors = Partial<Record<'name' | 'phone' | 'course', string>>

function validate(data: FormData): Errors {
  const errors: Errors = {}
  if (!String(data.get('name')).trim()) errors.name = 'Enter your name.'
  const digits = String(data.get('phone')).replace(/[\s\-()+]/g, '')
  if (!/^\d{7,15}$/.test(digits)) errors.phone = 'Enter a phone number we can call, like 98XXXXXXXX.'
  if (!data.get('course')) errors.course = 'Choose a course, or pick “Not sure yet”.'
  return errors
}

function message(data: FormData) {
  const line = (label: string, key: string) => {
    const value = String(data.get(key) ?? '').trim()
    return value ? `${label}: ${value}` : ''
  }
  return [
    'Hello Apex Computer Institute, I would like to ask about a class.',
    line('Name', 'name'),
    line('Phone', 'phone'),
    line('Course', 'course'),
    line('Preferred time', 'time'),
    line('Message', 'message'),
  ]
    .filter(Boolean)
    .join('\n')
}

export function EnquiryForm({ full = false }: { full?: boolean }) {
  const id = useId()
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [link, setLink] = useState('')

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const found = validate(data)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      setLink('')
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const url = `${WHATSAPP}?text=${encodeURIComponent(message(data))}`
    setLink(url)
    window.open(url, '_blank', 'noopener')
  }

  const field = (name: keyof Errors) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
    onChange: () => errors[name] && setErrors({ ...errors, [name]: undefined }),
  })
  const error = (name: keyof Errors) =>
    errors[name] && (
      <p className="error" id={`${id}-${name}-error`}>
        {errors[name]}
      </p>
    )

  return (
    <form ref={form} className="enquiry" onSubmit={submit} noValidate>
      <h2>Send an enquiry</h2>
      <div className="field">
        <label htmlFor={`${id}-name`}>Your name</label>
        <input {...field('name')} autoComplete="name" />
        {error('name')}
      </div>
      <div className="field">
        <label htmlFor={`${id}-phone`}>Phone number</label>
        <input {...field('phone')} type="tel" autoComplete="tel" />
        {error('phone')}
      </div>
      <div className="field">
        <label htmlFor={`${id}-course`}>Course</label>
        <select {...field('course')} defaultValue="">
          <option value="" disabled>
            Choose a course
          </option>
          {ENQUIRY_OPTIONS.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        {error('course')}
      </div>
      {full && (
        <>
          <div className="field">
            <label htmlFor={`${id}-time`}>Time that suits you (optional)</label>
            <select id={`${id}-time`} name="time" defaultValue="">
              <option value="">Any time</option>
              <option>Morning</option>
              <option>Daytime</option>
              <option>Evening</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor={`${id}-message`}>Your question (optional)</label>
            <textarea id={`${id}-message`} name="message" rows={4} maxLength={800} />
          </div>
        </>
      )}
      <button type="submit" className="button">
        <Icon name="chat" />
        Send on WhatsApp
      </button>
      <p className="form-note" role="status">
        {link ? (
          <>
            Now press send in WhatsApp. If it did not open, <a href={link}>open it here</a> or{' '}
            <a href={TEL}>call {PHONE}</a>.
          </>
        ) : (
          'WhatsApp opens with your details filled in.'
        )}
      </p>
    </form>
  )
}
