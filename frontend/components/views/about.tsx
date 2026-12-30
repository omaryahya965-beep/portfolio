import { FileText } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { ContactPanel } from "@/components/site/contact-panel"
import { JsonLd } from "@/components/site/json-ld"
import { publishedPhoto } from "@/content/events"
import { about, education, languages, profile, resume } from "@/content/profile"
import { getProject } from "@/content/projects"
import { coreSkills, exploredSkills, type SkillGroup } from "@/content/skills"
import ui from "@/content/ui"
import { bidi } from "@/lib/bidi"
import { fold } from "@/lib/fold"
import { href, type Locale } from "@/lib/i18n"
import { personSchema } from "@/lib/seo"

const t = ui.about

function Skills({ groups, locale }: { groups: SkillGroup[]; locale: Locale }) {
  return (
    <dl className="skills">
      {groups.map((group) => (
        <div key={group.title.en}>
          <dt>{group.title[locale]}</dt>
          <dd><bdi>{group.items.join(", ")}</bdi></dd>
          {group.usedIn.length > 0 && (
            <dd className="skills-used">
              {t.usedIn[locale]}{" "}
              {group.usedIn.map((slug, i) => (
                <span key={slug}>
                  {i > 0 && (locale === "ar" ? "، " : ", ")}
                  <Link href={href(locale, `/projects/${slug}`)}>{getProject(slug)!.name[locale]}</Link>
                </span>
              ))}
            </dd>
          )}
        </div>
      ))}
    </dl>
  )
}

export function About({ locale }: { locale: Locale }) {
  const photo = publishedPhoto("indigo-2026", "laptops")
  return (
    <>
      <JsonLd data={personSchema(locale)} />
      <div className="about-head" data-band="dark">
        <div className="wrap about-head-grid">
          <div>
            <h1 className="display">{t.title[locale]}</h1>
            <p className="about-lead">{about.lead[locale]}</p>
          </div>
          {photo && (
            <figure>
              <Image src={photo.src} alt={photo.alt[locale]} priority fetchPriority="high" placeholder="blur" sizes="(min-width: 900px) 40vw, 85vw" />
              <figcaption>{t.photo[locale]}</figcaption>
            </figure>
          )}
        </div>
      </div>
      <div className="wrap about-page">
        <div className="about-story">
          <div className="prose">{about.story[locale].map((p) => <p key={p}>{bidi(p, locale)}</p>)}</div>
          <a className="button button-quiet" href={resume.href} download>
            <FileText className="icon" aria-hidden="true" />
            {ui.hero.resume[locale]}
          </a>
        </div>
        <section aria-labelledby="ways" className={`about-ways ${fold(1)}`}>
          <h2 id="ways">{t.ways[locale]}</h2>
          <div className="decisions">
            {about.ways.map((way) => (
              <div key={way.title.en}>
                <h3>{way.title[locale]}</h3>
                <p>{way.body[locale]}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="expertise" className={fold(2)} aria-labelledby="skills">
          <h2 id="skills">{t.skills[locale]}</h2>
          <div className="skill-columns">
            <div>
              <h3>{t.core[locale]}</h3>
              <p className="note">{t.coreNote[locale]}</p>
              <Skills groups={coreSkills} locale={locale} />
            </div>
            <div>
              <h3>{t.explored[locale]}</h3>
              <p className="note">{t.exploredNote[locale]}</p>
              <Skills groups={exploredSkills} locale={locale} />
            </div>
          </div>
        </section>
        <section id="education" className={fold(3)} aria-labelledby="education-title">
          <h2 id="education-title">{t.education[locale]}</h2>
          <div className="education">
            <div>
              <h3>{education.school[locale]}</h3>
              <p>{education.degree[locale]}</p>
              <p>{education.department[locale]}</p>
              <p>{education.level[locale]}. {t.expected[locale]}: {education.graduation[locale]}.</p>
            </div>
            <div>
              <h3>{t.coursework[locale]}</h3>
              <ul>{education.areas[locale].map((area) => <li key={area}>{area}</li>)}</ul>
            </div>
            <div>
              <h3>{ui.facts.languages[locale]}</h3>
              <ul>{languages.map((l) => <li key={l.name.en}>{l.name[locale]}: {l.level[locale]}</li>)}</ul>
              <p>{profile.location[locale]}</p>
            </div>
          </div>
        </section>
      </div>
      <ContactPanel locale={locale} />
    </>
  )
}
