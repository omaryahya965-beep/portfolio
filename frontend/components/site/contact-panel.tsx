import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import { profile } from "@/content/profile"
import ui from "@/content/ui"
import { href, type Locale } from "@/lib/i18n"
import { DirectContact } from "./direct-contact"

const t = ui.contact

/** The line ends here. */
export function ContactPanel({ locale }: { locale: Locale }) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  return (
    <section id="contact" className="end" aria-labelledby="contact-title">
      <div className="wrap run-inset">
        <h2 id="contact-title" className="display stop">{t.title[locale]}</h2>
        <p className="end-lead">{t.lead[locale]}</p>
        <DirectContact locale={locale} />
        <Link className="more" href={href(locale, "/contact")}>
          {t.write[locale]} <Arrow className="icon" aria-hidden="true" />
        </Link>
        <p className="end-where">{profile.availabilityDetail[locale]}</p>
      </div>
    </section>
  )
}
