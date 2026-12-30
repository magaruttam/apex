import { EnquiryForm } from '../components/EnquiryForm.tsx'
import { Icon } from '../components/Icons.tsx'
import { PageTitle } from '../components/Layout.tsx'
import { MAP, PHONE, TEL, WHATSAPP } from '../data.ts'

export default function Contact() {
  return (
    <>
      <PageTitle title="Contact us">
        Call, message or visit. We are happy to help you choose a course.
      </PageTitle>
      <div className="wrap contact">
        <div className="ways">
          <section>
            <h2>Call</h2>
            <a className="phone" href={TEL}>
              {PHONE}
            </a>
          </section>
          <section>
            <h2>WhatsApp</h2>
            <p>Use the same number, or start a chat now.</p>
            <a className="text-link" href={WHATSAPP}>
              <Icon name="chat" /> Open WhatsApp
            </a>
          </section>
          <section>
            <h2>Visit</h2>
            <address>
              Yari Chowk, Birendranagar
              <br />
              Surkhet, Karnali Province, Nepal
            </address>
            <p>Call before you come to check opening hours.</p>
            <a className="text-link" href={MAP}>
              <Icon name="pin" /> Get directions to Yari Chowk
            </a>
          </section>
        </div>
        <EnquiryForm full />
      </div>
    </>
  )
}
