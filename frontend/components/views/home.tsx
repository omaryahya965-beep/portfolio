import { ArrowLeft, ArrowRight, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { EventCard } from "@/components/gallery/event-card"
import { Hero } from "@/components/home/hero"
import { Work } from "@/components/home/work"
import { ContactPanel } from "@/components/site/contact-panel"
import { Experience } from "@/components/site/experience"
import { JsonLd } from "@/components/site/json-ld"
import { publishedPhoto } from "@/content/events"
import { evidence, principles } from "@/content/home"
import { about, education, languages, profile } from "@/content/profile"
import { archive, getProject } from "@/content/projects"
import { recognition } from "@/content/recognition"
import ui from "@/content/ui"
import { bidi } from "@/lib/bidi"
import { fold } from "@/lib/fold"
import { href, type Locale } from "@/lib/i18n"
import { personSchema } from "@/lib/seo"

export function Home({ locale }: { locale: Locale }) {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight
  const facts = [
    { term: ui.facts.stack[locale], value: profile.coreStack.join(", ") },
    { term: ui.about.expected[locale], value: education.graduation[locale] },
    { term: ui.facts.languages[locale], value: languages.map((l) => l.name[locale]).join(locale === "ar" ? "، " : ", ") },
  ]
  const [win, festival, ...others] = recognition
  const aboutPhoto = publishedPhoto("indigo-2026", "laptops")
  return (
    <>
      <JsonLd data={personSchema(locale)} />
      <Hero locale={locale} />

      <section className="evidence" aria-label={ui.facts.title[locale]}>
        <div className="evidence-line" aria-hidden="true" />
        <div className="wrap evidence-grid">
          <div className="evidence-text">
            {evidence.map((sentence, i) => (
              <p key={i}>
                {sentence.map((phrase) =>
                  phrase.slug ? (
                    <Link key={phrase.text.en} href={href(locale, `/projects/${phrase.slug}`)}>{phrase.text[locale]}</Link>
                  ) : (
                    phrase.text[locale]
                  ),
                )}
              </p>
            ))}
          </div>
          <dl className="facts facts-short">
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Everything inside .run hangs on one continuous line that ends in the contact panel. */}
      <div className="run">
        <div className="run-line" aria-hidden="true" />
        <Work locale={locale} />

        <section id="experience" className={`wrap run-inset block ${fold(6)}`} aria-labelledby="experience-title">
          <div className="section-head">
            <h2 id="experience-title" className="stop">{ui.experience.title[locale]}</h2>
            <p>{ui.experience.note[locale]}</p>
          </div>
          <Experience locale={locale} />
        </section>

        <section id="recognition" className={`wrap run-inset block ${fold(7)}`} aria-labelledby="recognition-title">
          <div className="section-head">
            <h2 id="recognition-title" className="stop">{ui.recognition.title[locale]}</h2>
          </div>
          <div className="recognition">
            <article className="recognition-win">
              <Award aria-hidden="true" />
              <h3><bdi>{win.title[locale]}</bdi></h3>
              <p className="recognition-standing">{win.standing[locale]}</p>
              <p>{bidi(win.detail[locale], locale)}</p>
              <Link className="more" href={href(locale, `/projects/${win.slug}`)}>
                {ui.work.read[locale]} <Arrow className="icon" aria-hidden="true" />
              </Link>
            </article>
            <article className="recognition-event">
              <EventCard slug={festival.event!} pictures={["group", "screen", "portrait"]} locale={locale}>
                <div>
                  <h3>{festival.title[locale]}</h3>
                  <p className="recognition-standing">{festival.standing[locale]}</p>
                  <p>{festival.detail[locale]}</p>
                  <p className="recognition-date">{festival.date[locale]}</p>
                </div>
              </EventCard>
            </article>
          </div>
          <ul className="recognition-list">
            {others.map((item) => (
              <li key={item.title.en}>
                <h3>{bidi(item.title[locale], locale)}</h3>
                <p className="recognition-standing">{item.standing[locale]}</p>
                <p>{bidi(item.detail[locale], locale)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className={`about-band ${fold(8)}`} aria-labelledby="about-title">
          <div className="wrap run-inset about-short">
            {aboutPhoto && (
              <Image src={aboutPhoto.src} alt={aboutPhoto.alt[locale]} placeholder="blur" sizes="(min-width: 900px) 34vw, 88vw" />
            )}
            <div>
              <h2 id="about-title" className="stop about-title">{ui.about.title[locale]}</h2>
              <p className="about-lead">{about.lead[locale]}</p>
              <p>{about.short[locale]}</p>
              <Link className="more" href={href(locale, "/about")}>
                {ui.about.more[locale]} <Arrow className="icon" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className={`wrap run-inset block ${fold(9)}`} aria-labelledby="principles-title">
          <div className="section-head">
            <h2 id="principles-title" className="stop">{principles.title[locale]}</h2>
          </div>
          <div className="principle-list">
            {principles.items.map((item) => (
              <div key={item.slug}>
                <h3>{item.title[locale]}</h3>
                <p>{item.body[locale]}</p>
                <Link href={href(locale, `/projects/${item.slug}#${item.slug === "saleem" ? "reliability" : "decisions"}`)}>
                  {getProject(item.slug)!.name[locale]}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className={`wrap run-inset archive ${fold(10)}`} aria-labelledby="archive-title">
          <div className="section-head">
            <h2 id="archive-title" className="stop">{ui.work.archive[locale]}</h2>
          </div>
          <div className="archive-short">
            {archive.map((item) => (
              <details key={item.name.en} className="fold-out">
                <summary><span>{bidi(item.name[locale], locale)}</span></summary>
                <p>{bidi(item.summary[locale], locale)}</p>
                <p className="archive-tech"><bdi>{item.tech.map((t) => (typeof t === "string" ? t : t[locale])).join(", ")}</bdi></p>
              </details>
            ))}
          </div>
          <Link className="more" href={href(locale, "/projects")}>
            {ui.work.all[locale]} <Arrow className="icon" aria-hidden="true" />
          </Link>
        </section>

        <ContactPanel locale={locale} />
      </div>
    </>
  )
}
