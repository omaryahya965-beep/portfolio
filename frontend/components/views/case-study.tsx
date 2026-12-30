import { ArrowLeft, ArrowRight, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { CaseBlock } from "@/components/case/blocks"
import { RouteMap } from "@/components/case/route-map"
import { Toc } from "@/components/case/toc"
import { ProjectActions } from "@/components/site/actions"
import { JsonLd } from "@/components/site/json-ld"
import { experience } from "@/content/experience"
import { neighbours } from "@/content/projects"
import type { Project } from "@/content/types"
import ui from "@/content/ui"
import { bidi } from "@/lib/bidi"
import { fold } from "@/lib/fold"
import { href, type Locale } from "@/lib/i18n"
import { breadcrumbSchema, projectSchema } from "@/lib/seo"

const t = ui.case

export function CaseStudy({ project, locale }: { project: Project; locale: Locale }) {
  const { previous, next } = neighbours(project.slug)
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  const work = experience.find((job) => job.slug === project.slug)
  const facts = [
    { term: t.role[locale], value: project.role[locale] },
    { term: t.team[locale], value: project.team[locale] },
    { term: t.setting[locale], value: project.setting[locale] },
    { term: t.year[locale], value: project.year },
  ]
  return (
    <article className="case" data-tone={project.tone}>
      <JsonLd data={projectSchema(project, locale)} />
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: ui.home[locale], path: "/" },
            { name: ui.projects.title[locale], path: "/projects" },
            { name: project.name[locale], path: `/projects/${project.slug}` },
          ],
          locale,
        )}
      />
      <header className="case-head" data-band="dark" data-cover={project.cover.frame}>
        <div className="wrap case-head-grid">
          <div className="case-intro">
            <p className="case-category">
              <Link href={href(locale, "/projects")}>{ui.projects.title[locale]}</Link>
              <span aria-hidden="true"> / </span>
              {project.category[locale]}
            </p>
            <h1>
              {project.name[locale]}
              {project.altName && (
                <span className="case-alt" lang={locale === "ar" ? "en" : "ar"}>{project.altName[locale]}</span>
              )}
            </h1>
            {project.award && (
              <a className="award" href={`#${project.award.section}`}>
                <Award className="icon" aria-hidden="true" />
                <bdi>{project.award.text[locale]}</bdi>
              </a>
            )}
            <p className="case-summary">{project.summary[locale]}</p>
            <p className="status">{project.status[locale]}</p>
            <div className="button-row">
              <ProjectActions actions={project.actions} locale={locale} lead />
            </div>
          </div>
          <div className="case-cover">
            {project.tone === "wasel" && <RouteMap locale={locale} labels={false} />}
            <Image
              src={project.cover.src}
              alt={project.cover.alt[locale]}
              priority
              fetchPriority="high"
              placeholder="blur"
              sizes={project.cover.frame === "phone" ? "(min-width: 1000px) 320px, 60vw" : "(min-width: 1000px) 60vw, 94vw"}
            />
          </div>
        </div>
      </header>

      <div className="wrap case-brief">
        <section aria-labelledby="brief">
          <h2 id="brief">{t.brief[locale]}</h2>
          <ul>{project.brief[locale].map((line) => <li key={line}>{line}</li>)}</ul>
          {work && (
            <details className="fold-out case-part">
              <summary>{t.part[locale]}</summary>
              <ul className="plain-list">{work.points[locale].map((point) => <li key={point}>{bidi(point, locale)}</li>)}</ul>
            </details>
          )}
        </section>
        <dl className="facts">
          {facts.map((fact) => (
            <div key={fact.term}>
              <dt>{fact.term}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          <div className="facts-stack">
            <dt>{t.stack[locale]}</dt>
            <dd><bdi>{project.stack.join(", ")}</bdi></dd>
          </div>
        </dl>
      </div>

      <div className="wrap case-body">
        <Toc title={t.contents[locale]} items={project.sections.map((s) => ({ id: s.id, title: s.title[locale] }))} />
        <div className="case-sections">
          {project.sections.map((section, i) => (
            <section key={section.id} id={section.id} className={fold(i + 1)} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title[locale]}</h2>
              {section.blocks.map((block, n) => <CaseBlock key={n} block={block} locale={locale} />)}
            </section>
          ))}
        </div>
      </div>

      <nav className="case-next" data-tone={next.tone} aria-label={ui.hero.stations[locale]}>
        <div className="wrap">
          <Link href={href(locale, `/projects/${next.slug}`)} className="case-next-main">
            <span className="case-next-label">{t.next[locale]}</span>
            <span className="case-next-name">
              {next.name[locale]} <Arrow aria-hidden="true" />
            </span>
            <span className="case-next-summary">{next.summary[locale]}</span>
          </Link>
          <p>
            {t.previous[locale]}{": "}
            <Link href={href(locale, `/projects/${previous.slug}`)}>{previous.name[locale]}</Link>
          </p>
        </div>
      </nav>
    </article>
  )
}
