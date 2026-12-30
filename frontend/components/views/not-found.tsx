import Link from "next/link"
import ui from "@/content/ui"
import { href, type Locale } from "@/lib/i18n"

export function NotFoundView({ locale }: { locale: Locale }) {
  return (
    <div className="wrap page lost">
      <div className="lost-line" aria-hidden="true" />
      <p className="lost-code">404</p>
      <h1 className="display">{ui.notFound.title[locale]}</h1>
      <p>{ui.notFound.body[locale]}</p>
      <div className="button-row">
        <Link className="button button-signal" href={href(locale)}>{ui.notFound.home[locale]}</Link>
        <Link className="button button-quiet" href={href(locale, "/projects")}>{ui.notFound.work[locale]}</Link>
      </div>
    </div>
  )
}
