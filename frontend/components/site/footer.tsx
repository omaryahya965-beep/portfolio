import Link from "next/link"
import { profile, resume, social } from "@/content/profile"
import ui from "@/content/ui"
import { href, type Locale } from "@/lib/i18n"
import { Monogram } from "./monogram"

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <Link href={href(locale)} className="footer-brand" aria-label={`${profile.name[locale]}, ${ui.home[locale]}`}>
          <Monogram className="brand-mark" />
        </Link>
        <p>
          <strong>{profile.name[locale]}</strong>
          <br />
          {ui.footer.note[locale]}
        </p>
        <ul className="footer-links">
          <li><Link href={href(locale, "/projects")}>{ui.nav.work[locale]}</Link></li>
          <li><Link href={href(locale, "/about")}>{ui.nav.about[locale]}</Link></li>
          <li><Link href={href(locale, "/contact")}>{ui.nav.contact[locale]}</Link></li>
          <li><a href={social.github} rel="me noopener">GitHub</a></li>
          <li><a href={social.linkedin} rel="me noopener">LinkedIn</a></li>
          <li><a href={resume.href} download>{ui.nav.resume[locale]}</a></li>
        </ul>
        <a className="footer-top" href="#main">{ui.footer.top[locale]}</a>
      </div>
    </footer>
  )
}
