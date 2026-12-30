import { ArrowLeft, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { RouteMap } from "@/components/case/route-map"
import { ProjectActions } from "@/components/site/actions"
import { panels } from "@/content/home"
import { getProject } from "@/content/projects"
import type { Block, Project } from "@/content/types"
import ui from "@/content/ui"
import { fold } from "@/lib/fold"
import { href, type Locale } from "@/lib/i18n"
import saleemFindings from "@/public/images/projects/saleem/findings.webp"
import schoolMobile from "@/public/images/projects/school/mobile.webp"

const block = <T extends Block["type"]>(project: Project, type: T) =>
  project.sections.flatMap((s) => s.blocks).find((b): b is Extract<Block, { type: T }> => b.type === type)!

function Copy({ project, locale, children }: { project: Project; locale: Locale; children?: ReactNode }) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  return (
    <div className="panel-copy">
      <h3 className="panel-name stop">
        <Link href={href(locale, `/projects/${project.slug}`)}>{project.name[locale]}</Link>
        {project.altName && <span lang={locale === "ar" ? "en" : "ar"}>{project.altName[locale]}</span>}
      </h3>
      <p className="panel-summary">{project.summary[locale]}</p>
      <p className="status">{project.status[locale]}</p>
      {children}
      <div className="button-row">
        <Link className="button button-signal" href={href(locale, `/projects/${project.slug}`)}>
          {ui.work.read[locale]}
          <span className="sr-only">: {project.name[locale]}</span>
          <Arrow className="icon" aria-hidden="true" />
        </Link>
        <ProjectActions actions={project.actions.slice(0, 1)} locale={locale} />
      </div>
    </div>
  )
}

export function Work({ locale }: { locale: Locale }) {
  const [raqeeb, saleem, school, medsim, wasel] = ["raqeeb", "saleem", "school-management", "medsim-ai", "wasel"].map(
    (slug) => getProject(slug)!,
  )
  const stages = block(raqeeb, "workflow").stages
  const bench = block(saleem, "bars")
  const longest = bench.rows[1]

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="wrap run-inset work-head">
        <h2 id="work-title" className="display">{ui.work.title[locale]}</h2>
      </div>

      <article className={`panel ${fold(1)}`} data-tone="raqeeb">
        <div className="wrap run-inset panel-grid">
          <Copy project={raqeeb} locale={locale} />
          <Image className="panel-shot" src={raqeeb.cover.src} alt={raqeeb.cover.alt[locale]} placeholder="blur" sizes="(min-width: 1000px) 60vw, 90vw" />
          <div className="mini-line">
            <p>{panels.raqeeb[locale]}</p>
            <ol>{stages.map((stage) => <li key={stage.title.en}><span>{stage.title[locale]}</span></li>)}</ol>
          </div>
        </div>
      </article>

      <article className={`panel ${fold(2)}`} data-tone="saleem">
        <div className="wrap run-inset panel-grid">
          <Copy project={saleem} locale={locale}>
            <figure className="bench">
              <figcaption>{bench.caption[locale]}</figcaption>
              <p>
                <s>{longest.before} {bench.unit[locale]}</s>
                <span className="sr-only">{locale === "ar" ? " ثم " : " to "}</span>
                <strong>{longest.after} {bench.unit[locale]}</strong>
                <span>{longest.label[locale]}</span>
              </p>
            </figure>
          </Copy>
          <Image className="panel-shot" src={saleemFindings} alt={saleem.cover.alt[locale]} placeholder="blur" sizes="(min-width: 1000px) 60vw, 90vw" />
        </div>
      </article>

      <article className={`panel ${fold(3)}`} data-tone="school">
        <div className="wrap run-inset panel-grid">
          <Copy project={school} locale={locale} />
          <div className="panel-pair">
            <Image src={school.cover.src} alt={school.cover.alt[locale]} placeholder="blur" sizes="(min-width: 1000px) 46vw, 86vw" />
            <Image src={schoolMobile} alt="" placeholder="blur" sizes="(min-width: 1000px) 220px, 34vw" />
          </div>
        </div>
      </article>

      <article className={`panel ${fold(4)}`} data-tone="medsim">
        <Image className="panel-bleed" src={medsim.cover.src} alt={medsim.cover.alt[locale]} placeholder="blur" sizes="100vw" />
        <div className="wrap run-inset panel-grid">
          <Copy project={medsim} locale={locale} />
        </div>
      </article>

      <article className={`panel ${fold(5)}`} data-tone="wasel">
        <div className="panel-map"><RouteMap locale={locale} /></div>
        <div className="wrap run-inset panel-grid">
          <Copy project={wasel} locale={locale} />
          <Image className="panel-phone" src={wasel.cover.src} alt={wasel.cover.alt[locale]} placeholder="blur" sizes="(min-width: 1000px) 290px, 56vw" />
        </div>
      </article>
    </section>
  )
}
