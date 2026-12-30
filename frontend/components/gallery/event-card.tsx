import Image from "next/image"
import type { ReactNode } from "react"
import { getEvent, publishedPhotos } from "@/content/events"
import type { Locale } from "@/lib/i18n"
import { EventGallery } from "./event-gallery"

/** Two pictures of an event and the button that opens its gallery. Pending photos are skipped, so the next one takes their place. */
export function EventCard({ slug, pictures, locale, children }: { slug: string; pictures: string[]; locale: Locale; children?: ReactNode }) {
  const event = getEvent(slug)
  if (!event) return null
  const approved = publishedPhotos(event)
  const shown = pictures.flatMap((id) => approved.find((p) => p.id === id) ?? []).slice(0, 2)
  return (
    <div className="event-card">
      <EventGallery event={event} locale={locale} body={children}>
        {shown.map((photo, i) => (
          <Image
            key={photo.id}
            src={photo.src}
            alt={photo.alt[locale]}
            placeholder="blur"
            sizes={i === 0 ? "(min-width: 1000px) 34vw, 62vw" : "(min-width: 1000px) 17vw, 34vw"}
          />
        ))}
      </EventGallery>
    </div>
  )
}
