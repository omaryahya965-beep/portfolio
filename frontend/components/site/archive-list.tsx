import type { ArchiveProject } from "@/content/types"
import ui from "@/content/ui"
import type { Locale } from "@/lib/i18n"

export function ArchiveRow({ item, locale }: { item: ArchiveProject; locale: Locale }) {
  return (
    <>
      <h3>{item.name[locale]}</h3>
      <p>{item.summary[locale]}</p>
      <p className="archive-tech">
        <bdi>{item.tech.map((t) => (typeof t === "string" ? t : t[locale])).join(", ")}</bdi>
        {item.href && (
          <>
            {" · "}
            <a href={item.href} rel="noopener">{ui.work.source[locale]}</a>
          </>
        )}
      </p>
    </>
  )
}
