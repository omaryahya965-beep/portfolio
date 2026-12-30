import { FileText, Mail } from "lucide-react"
import { profile, resume, social } from "@/content/profile"
import ui from "@/content/ui"
import type { Locale } from "@/lib/i18n"
import { CopyEmail } from "./copy-email"
import { GitHubMark, LinkedInMark } from "./icons"

const t = ui.contact

/** The address and the four quickest ways to reach me. */
export function DirectContact({ locale }: { locale: Locale }) {
  return (
    <div className="direct">
      <p className="end-mail"><a href={`mailto:${profile.email}`} dir="ltr">{profile.email}</a></p>
      <div className="button-row">
        <a className="button button-ink" href={`mailto:${profile.email}`}>
          <Mail className="icon" aria-hidden="true" />
          {t.mail[locale]}
        </a>
        <CopyEmail email={profile.email} t={{ copy: t.copy[locale], copied: t.copied[locale], failed: t.copyFailed[locale] }} />
        <a className="button button-quiet" href={social.linkedin} rel="me noopener"><LinkedInMark />LinkedIn</a>
        <a className="button button-quiet" href={resume.href} download>
          <FileText className="icon" aria-hidden="true" />
          {ui.nav.resume[locale]}
        </a>
        <a className="button button-quiet" href={social.github} rel="me noopener"><GitHubMark />GitHub</a>
      </div>
    </div>
  )
}
