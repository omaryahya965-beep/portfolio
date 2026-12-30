import Image from "next/image"
import Link from "next/link"
import { ArchiveRow } from "@/components/site/archive-list"
import { archive, projects } from "@/content/projects"
import ui from "@/content/ui"
import { href, type Locale } from "@/lib/i18n"
import { ProjectList, type ListEntry } from "./project-list"

const order = ["full-stack", "ai", "mobile", "vr", "systems", "hardware"] as const

export function Projects({ locale }: { locale: Locale }) {
  const used = new Set([...projects, ...archive].flatMap((p) => p.tags))
  const entries: ListEntry[] = [
    ...projects.map((project) => ({
      key: project.slug,
      tags: project.tags,
      group: "featured" as const,
      node: (
        <article className="index-row" data-tone={project.tone}>
          <div className="index-image" data-frame={project.cover.frame}>
            <Image src={project.cover.src} alt="" placeholder="blur" sizes="(min-width: 1000px) 520px, 92vw" />
          </div>
          <div className="index-copy">
            <h2><Link href={href(locale, `/projects/${project.slug}`)}>{project.name[locale]}</Link></h2>
            <p>{project.summary[locale]}</p>
            <p className="index-meta">{project.category[locale]}</p>
            <p className="index-meta">{project.status[locale]}</p>
          </div>
        </article>
      ),
    })),
    ...archive.map((item) => ({
      key: item.name.en,
      tags: item.tags,
      group: "archive" as const,
      node: <ArchiveRow item={item} locale={locale} />,
    })),
  ]
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1 className="display">{ui.projects.title[locale]}</h1>
        <p>{ui.projects.lead[locale]}</p>
      </header>
      <ProjectList
        entries={entries}
        filters={[
          { key: "all", label: ui.tags.all[locale] },
          ...order.filter((tag) => used.has(tag)).map((tag) => ({ key: tag, label: ui.tags[tag][locale] })),
        ]}
        t={{ filter: ui.projects.filter[locale], shown: ui.projects.shown[locale], archive: ui.work.archive[locale] }}
      />
    </div>
  )
}
