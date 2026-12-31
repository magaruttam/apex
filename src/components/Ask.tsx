import { WHATSAPP } from '../data.ts'
import { Icon } from './Icons.tsx'

/** Opens WhatsApp with a question about one class already written. */
export function Ask({
  about,
  label = 'Ask about fees and times',
  className = 'button',
}: {
  about: string
  label?: string
  className?: string
}) {
  const text = `Hello Apex Computer Institute, please tell me the fee and class times for: ${about}`
  return (
    <a className={className} href={`${WHATSAPP}?text=${encodeURIComponent(text)}`}>
      <Icon name="chat" />
      {label}
    </a>
  )
}
