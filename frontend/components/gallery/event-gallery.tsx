import type { ReactNode } from "react"
import { publishedPhotos, type PortfolioEvent } from "@/content/events"
import ui from "@/content/ui"
import type { Locale } from "@/lib/i18n"
import { EventTrigger } from "./event-trigger"
import type { ViewerText } from "./viewer"

const g = ui.gallery

export const viewerText = (locale: Locale): ViewerText => ({
  label: g.label[locale],
  close: g.close[locale],
  next: g.next[locale],
  previous: g.previous[locale],
  zoomIn: g.zoomIn[locale],
  zoomOut: g.zoomOut[locale],
  enterFull: g.enterFull[locale],
  exitFull: g.exitFull[locale],
  show: g.show[locale],
  missing: g.missing[locale],
})

/** Opens the gallery of any event in content/events.ts. Without an approved photo only the text remains. */
export function EventGallery({ event, locale, children, body }: { event: PortfolioEvent; locale: Locale; children?: ReactNode; body?: ReactNode }) {
  const photos = publishedPhotos(event)
  if (photos.length === 0) return body
  return (
    <EventTrigger
      items={photos.map((p) => ({ src: p.src, alt: p.alt[locale], caption: p.caption[locale], frame: "photo" }))}
      info={{
        title: event.name[locale],
        subtitle: event.fullName?.[locale],
        facts: [
          { term: g.date[locale], value: event.date[locale] },
          { term: g.location[locale], value: event.location[locale] },
          { term: g.role[locale], value: event.roles[locale].join(locale === "ar" ? "، " : ", ") },
        ],
        description: event.description[locale],
      }}
      t={viewerText(locale)}
      rtl={locale === "ar"}
      label={g.open[locale]}
      body={body}
    >
      {children}
    </EventTrigger>
  )
}
