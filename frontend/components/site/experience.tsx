import Link from "next/link"
import { experience, training } from "@/content/experience"
import ui from "@/content/ui"
import { bidi } from "@/lib/bidi"
import { href, type Locale } from "@/lib/i18n"

/** One line per role. The full list of contributions is on each case study. */
export function Experience({ locale }: { locale: Locale }) {
  return (
    <div className="experience">
      <ol>
        {experience.map((item) => (
          <li key={item.slug} className="job">
            <div className="job-head">
              <h3 className="stop stop-small">
                <Link href={href(locale, `/projects/${item.slug}`)}>{item.project[locale]}</Link>
              </h3>
              <p>{item.role[locale]}</p>
            </div>
            <p>{bidi(item.summary[locale], locale)}</p>
            <p className="job-setting">
              {bidi(item.setting[locale], locale)}{" "}
              <span>{item.period}</span>
            </p>
          </li>
        ))}
      </ol>
      <details className="fold-out training">
        <summary>{ui.experience.training[locale]}</summary>
        <ul>
          {training.map((item) => (
            <li key={item.title.en}>
              <strong>{item.title[locale]}</strong>
              <span>{item.org[locale]}</span>
              <span>{bidi(item.detail[locale], locale)}</span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}
