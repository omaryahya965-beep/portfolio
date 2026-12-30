import Image from "next/image"
import { EventCard } from "@/components/gallery/event-card"
import { viewerText } from "@/components/gallery/event-gallery"
import { Gallery } from "@/components/gallery/gallery"
import { Walkthrough } from "@/components/gallery/walkthrough"
import { publishedPhoto } from "@/content/events"
import type { Block, Media } from "@/content/types"
import ui from "@/content/ui"
import { bidi } from "@/lib/bidi"
import type { Locale } from "@/lib/i18n"
import { RouteMap } from "./route-map"
import { Workflow } from "./workflow"

const t = ui.case
const viewerItem = (m: Media, locale: Locale) => ({ src: m.src, alt: m.alt[locale], caption: m.caption[locale], frame: m.frame })

/** Renders one typed content block. Adding a block type means adding a case here. */
export function CaseBlock({ block, locale }: { block: Block; locale: Locale }) {
  switch (block.type) {
    case "prose":
      return <div className="prose">{block.body[locale].map((p) => <p key={p}>{bidi(p, locale)}</p>)}</div>

    case "list":
      return <ul className="plain-list">{block.items[locale].map((item) => <li key={item}>{bidi(item, locale)}</li>)}</ul>

    case "decisions":
      return (
        <div className="decisions">
          {block.items.map((item) => (
            <div key={item.title.en}>
              <h3>{item.title[locale]}</h3>
              <p>{bidi(item.body[locale], locale)}</p>
            </div>
          ))}
        </div>
      )

    case "pipeline":
      return (
        <ol className="pipeline">
          {block.steps.map((step) => (
            <li key={step.title.en}>
              <h3>{step.title[locale]}</h3>
              <p>{bidi(step.body[locale], locale)}</p>
            </li>
          ))}
        </ol>
      )

    case "workflow":
      return (
        <div>
          <Workflow
            roles={block.roles.map((r) => ({ key: r.key, name: r.name[locale] }))}
            stages={block.stages.map((s) => ({
              title: s.title[locale],
              body: s.body[locale],
              outcome: s.outcome[locale],
              roles: s.roles,
            }))}
            t={{
              everyone: t.everyone[locale],
              showRole: t.showRole[locale],
              who: t.who[locale],
              outcome: t.outcome[locale],
              stage: t.stage[locale],
              comma: locale === "ar" ? "، " : ", ",
            }}
          />
        </div>
      )

    case "gallery":
      return (
        <div>
          <Gallery items={block.items.map((m) => viewerItem(m, locale))} t={viewerText(locale)} enlarge={t.enlarge[locale]} rtl={locale === "ar"} />
        </div>
      )

    case "layers":
      return (
        <figure className="layers">
          <figcaption>{block.caption[locale]}</figcaption>
          <ol>
            {block.layers.map((layer) => (
              <li key={layer.name.en}>
                <div className="layer">
                  <h3>{layer.name[locale]}</h3>
                  <ul>
                    {(Array.isArray(layer.nodes) ? layer.nodes : layer.nodes[locale]).map((node) => (
                      <li key={node}><bdi>{node}</bdi></li>
                    ))}
                  </ul>
                </div>
                {layer.link && <p className="layer-link">{layer.link[locale]}</p>}
              </li>
            ))}
          </ol>
        </figure>
      )

    case "bars": {
      const max = Math.max(...block.rows.flatMap((r) => [r.before, r.after]))
      const value = (n: number) => `${n % 1 === 0 ? n.toFixed(1) : n} ${block.unit[locale]}`
      return (
        <figure className="bars">
          <figcaption>{block.caption[locale]}</figcaption>
          <p className="bars-legend" aria-hidden="true">
            <span data-series="before">{t.before[locale]}</span>
            <span data-series="after">{t.after[locale]}</span>
          </p>
          <table>
            <thead className="sr-only">
              <tr>
                <td />
                <th scope="col">{t.before[locale]}</th>
                <th scope="col">{t.after[locale]}</th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.label.en}>
                  <th scope="row">{row.label[locale]}</th>
                  {(["before", "after"] as const).map((series) => (
                    <td key={series} data-series={series} title={`${t[series][locale]}: ${value(row[series])}`}>
                      <span className="bar" style={{ "--size": row[series] / max } as React.CSSProperties} />
                      <span className="bar-value">{value(row[series])}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">{block.note[locale]}</p>
        </figure>
      )
    }

    case "results":
      return (
        <div className="results">
          <dl>
            {block.rows.map((row) => (
              <div key={row.label.en}>
                <dt>{row.label[locale]}</dt>
                <dd>{row.value[locale]}</dd>
              </div>
            ))}
          </dl>
          <p className="note">{block.note[locale]}</p>
        </div>
      )

    case "table":
      return (
        <div className="table-scroll" tabIndex={0} role="region" aria-label={block.caption[locale]}>
          <table className="table">
            <caption>{block.caption[locale]}</caption>
            <thead>
              <tr>{block.head[locale].map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.en[0]}>
                  {row[locale].map((cell, i) =>
                    i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i} data-label={block.head[locale][i]}>{cell}</td>,
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case "walkthrough":
      return (
        <Walkthrough
          steps={block.steps.map((step) => ({ title: step.title[locale], body: step.body[locale], media: step.media && viewerItem(step.media, locale) }))}
          t={viewerText(locale)}
          enlarge={t.enlarge[locale]}
          rtl={locale === "ar"}
        />
      )

    case "clips":
      return (
        <div className="clips" data-count={block.items.length}>
          {block.items.map((clip) => (
            <figure key={clip.src}>
              <video src={clip.src} poster={clip.poster.src} width={clip.poster.width} height={clip.poster.height} controls muted={!clip.captions} loop={!clip.captions} playsInline preload="none" aria-label={clip.title[locale]}>
                {clip.captions && <track kind="captions" src={clip.captions[locale]} srcLang={locale} label={locale === "ar" ? "العربية" : "English"} default />}
              </video>
              <figcaption>{clip.title[locale]}</figcaption>
            </figure>
          ))}
          <p className="note">{block.note[locale]}</p>
        </div>
      )

    case "photo": {
      const photo = publishedPhoto(block.event, block.id)
      if (!photo) return null
      return (
        <figure className="case-photo">
          <Image src={photo.src} alt={photo.alt[locale]} placeholder="blur" sizes="(min-width: 1100px) 900px, 94vw" />
          <figcaption>{photo.caption[locale]}</figcaption>
        </figure>
      )
    }

    case "event":
      return <EventCard slug={block.event} pictures={block.pictures} locale={locale} />

    case "route":
      return <div className="route-block"><RouteMap locale={locale} /></div>
  }
}
