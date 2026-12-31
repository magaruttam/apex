import { EnquiryForm } from '../components/EnquiryForm.tsx'
import { Icon } from '../components/Icons.tsx'
import { PageTitle } from '../components/Layout.tsx'
import { MAP, MAP_EMBED, PHONE, TEL, WHATSAPP } from '../data.ts'

export default function Contact() {
  return (
    <>
      <PageTitle title="Contact us">
        Call, message or visit. One number for calls and WhatsApp.
      </PageTitle>
      <div className="wrap contact">
        <section className="reach" aria-labelledby="reach-title">
          <h2 id="reach-title" className="reach-label">
            Call or WhatsApp
          </h2>
          <a className="reach-number" href={TEL}>
            {PHONE}
          </a>
          <div className="reach-actions">
            <a className="button raised yellow" href={TEL}>
              <span className="chip">
                <Icon name="phone" />
              </span>
              Call now
            </a>
            <a className="button raised white" href={WHATSAPP}>
              <span className="chip">
                <Icon name="chat" />
              </span>
              Chat on WhatsApp
            </a>
          </div>
        </section>

        <EnquiryForm full />

        <section className="visit-us" aria-labelledby="visit-title">
          <h2 id="visit-title">Visit us</h2>
          <address>Yari Chowk, Birendranagar, Surkhet, Karnali Province, Nepal</address>
          <p>Call before you come to check opening hours.</p>
          <div className="map-frame">
            <iframe
              className="map"
              title="Map of Yari Chowk, Birendranagar, Surkhet"
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a className="button raised white map-button" href={MAP}>
              <span className="chip">
                <Icon name="pin" />
              </span>
              Get directions
            </a>
          </div>
        </section>
      </div>
    </>
  )
}
