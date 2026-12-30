import { DirectContact } from "@/components/site/direct-contact"
import { profile } from "@/content/profile"
import ui from "@/content/ui"
import type { Locale } from "@/lib/i18n"
import { ContactForm } from "./contact-form"

const t = ui.contact
const e = ui.errors

export function Contact({ locale }: { locale: Locale }) {
  return (
    <>
      <div className="contact-head" data-band="signal">
        <div className="wrap">
          <h1 className="display">{t.title[locale]}</h1>
          <p className="end-lead">{t.lead[locale]}</p>
          <DirectContact locale={locale} />
        </div>
      </div>
      <div className="wrap contact-grid">
        <section aria-labelledby="form-title">
          <h2 id="form-title">{t.formTitle[locale]}</h2>
          <ContactForm
            mailto={`mailto:${profile.email}`}
            t={{
              name: t.name[locale],
              email: t.email[locale],
              message: t.message[locale],
              send: t.send[locale],
              sending: t.sending[locale],
              privacy: t.privacy[locale],
              sentTitle: t.sentTitle[locale],
              sentBody: t.sentBody[locale],
              another: t.another[locale],
              leaveEmpty: t.leaveEmpty[locale],
              rate: e.rate[locale],
              failed: e.failed[locale],
              byEmail: e.byEmail[locale],
              errors: {
                name: e.name[locale],
                nameLong: e.nameLong[locale],
                email: e.email[locale],
                message: e.message[locale],
                messageLong: e.messageLong[locale],
              },
            }}
          />
        </section>
        <aside className="contact-side" aria-labelledby="status-title">
          <h2 id="status-title">{ui.facts.status[locale]}</h2>
          <p>{profile.availability[locale]}</p>
          <p>{profile.availabilityDetail[locale]}</p>
        </aside>
      </div>
    </>
  )
}
