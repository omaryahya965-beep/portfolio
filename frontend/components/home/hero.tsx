import { ArrowDown, FileText, Mail } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { GitHubMark, LinkedInMark } from "@/components/site/icons"
import { profile, resume, social } from "@/content/profile"
import { projects } from "@/content/projects"
import ui from "@/content/ui"
import { href, type Locale } from "@/lib/i18n"
import portrait from "@/public/images/profile/omar-yahya-portrait.webp"

/** The first screen. Its styles are in styles/hero.css. */
export function Hero({ locale }: { locale: Locale }) {
  return (
    <section className="hero" data-band="dark" aria-labelledby="hero-name">
      <h1 id="hero-name" className="hero-name">
        <span>{profile.firstName[locale]}</span> <span>{profile.lastName[locale]}</span>
      </h1>
      <Image
        src={portrait}
        alt={ui.hero.portrait[locale]}
        className="hero-portrait"
        priority
        fetchPriority="high"
        sizes="(min-width: 1000px) 31vw, (min-width: 640px) 44vw, 52vw"
      />
      <div className="hero-line" aria-hidden="true" />
      <div className="hero-who">
        <p className="hero-role">{profile.role[locale]}</p>
        <p className="hero-statement hero-long">{profile.statement[locale]}</p>
        <p className="hero-statement hero-short">{profile.statementShort[locale]}</p>
      </div>
      <div className="hero-act">
        <p className="hero-open hero-long">{profile.availability[locale]}</p>
        <p className="hero-open hero-short">{profile.availabilityShort[locale]}</p>
        <p className="hero-place">{profile.location[locale]}</p>
        <div className="button-row">
          <Link className="button button-signal" href={href(locale, "/#work")}>
            {ui.hero.explore[locale]}
            <ArrowDown className="icon" aria-hidden="true" />
          </Link>
          <a className="button button-quiet" href={resume.href} download>
            <FileText className="icon" aria-hidden="true" />
            {ui.hero.resume[locale]}
          </a>
        </div>
        <ul className="hero-links">
          <li><a href={social.github} rel="me noopener"><GitHubMark />GitHub</a></li>
          <li><a href={social.linkedin} rel="me noopener"><LinkedInMark />LinkedIn</a></li>
          <li><a href={`mailto:${profile.email}`}><Mail className="icon" aria-hidden="true" />{ui.hero.email[locale]}</a></li>
        </ul>
      </div>
      <nav className="hero-stops" aria-label={ui.hero.stations[locale]}>
        <ol>
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={href(locale, `/projects/${project.slug}`)}>{(project.shortName ?? project.name)[locale]}</Link>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  )
}
