import { PHONE } from '../data.ts'

/** Shows the WhatsApp message the enquiry form will send, updated as the visitor types. */
export function MessagePreview({
  text,
  note = 'This is the message you will send. It updates as you type.',
}: {
  text: string
  note?: string
}) {
  const [greeting, ...lines] = text.split('\n')
  return (
    <figure className="preview">
      <figcaption>
        <span className="preview-to">To Apex Computer Institute</span>
        <span className="preview-num">{PHONE}</span>
      </figcaption>
      <div className="bubble">
        <p>{greeting}</p>
        {lines.length > 0 && (
          <dl>
            {lines.map((line) => {
              const [label, ...rest] = line.split(': ')
              return (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{rest.join(': ')}</dd>
                </div>
              )
            })}
          </dl>
        )}
      </div>
      <p className="preview-note">{note}</p>
    </figure>
  )
}
