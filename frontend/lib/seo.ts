import type { Metadata } from "next"
import type { Project } from "@/content/types"
import { education, languages, profile, site, social } from "@/content/profile"
import { coreSkills } from "@/content/skills"
import { href, type Loc, type Locale } from "./i18n"

export const homeTitle: Loc = {
  en: "Omar Yahya | Full-Stack Developer & Computer Engineering Student",
  ar: "عمر يحيى | مطوّر تطبيقات ويب متكاملة وطالب هندسة حاسوب",
}
export const homeDescription: Loc = {
  en: "Explore Omar Yahya's engineering portfolio featuring full-stack applications, AI-powered platforms, municipal technology, and immersive simulation projects from Palestine.",
  ar: "تعرّف إلى مشاريع عمر يحيى من فلسطين: تطبيقات ويب متكاملة، ومنصات تعتمد على الذكاء الاصطناعي، وحلول رقمية للبلديات، ومحاكاة بالواقع الافتراضي.",
}

export const absolute = (path: string) => new URL(path, site.url).toString()

interface PageMeta {
  locale: Locale
  /** Path without the locale prefix. */
  path: string
  title: string
  description: string
  /** File name of the share image in public/og, without the locale and extension. */
  image: string
}

export function pageMetadata({ locale, path, title, description, image }: PageMeta): Metadata {
  const url = absolute(href(locale, path))
  const en = absolute(href("en", path))
  const picture = { url: `/og/${image}-${locale}.jpg`, width: 1200, height: 630, alt: title }
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    authors: [{ name: profile.name.en, url: site.url }],
    alternates: {
      canonical: url,
      languages: { en, ar: absolute(href("ar", path)), "x-default": en },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: profile.name[locale],
      locale: locale === "ar" ? "ar_PS" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_PS",
      images: [picture],
    },
    twitter: { card: "summary_large_image", title, description, images: [picture] },
  }
}

export function personSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: profile.name[locale],
    alternateName: profile.name[locale === "en" ? "ar" : "en"],
    url: absolute(href(locale)),
    image: absolute("/images/events/indigo-2026/booth-portrait.webp"),
    jobTitle: profile.role[locale],
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Ramallah", addressCountry: "PS" },
    affiliation: { "@type": "CollegeOrUniversity", name: education.school[locale] },
    knowsLanguage: languages.map((l) => l.name.en),
    knowsAbout: coreSkills.flatMap((g) => g.items),
    sameAs: [social.github, social.linkedin],
  }
}

export function projectSchema(project: Project, locale: Locale) {
  const source = project.actions.find((a) => a.kind === "source")
  const live = project.actions.find((a) => a.kind === "live")
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name[locale],
    description: project.summary[locale],
    url: absolute(href(locale, `/projects/${project.slug}`)),
    image: absolute(project.cover.src.src),
    inLanguage: locale,
    creativeWorkStatus: project.status[locale],
    dateCreated: project.year,
    programmingLanguage: project.stack,
    ...(source && { codeRepository: source.href }),
    ...(live && { targetProduct: { "@type": "WebApplication", name: project.name[locale], url: live.href } }),
    contributor: { "@id": `${site.url}/#person`, "@type": "Person", name: profile.name[locale] },
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absolute(href(locale, item.path)),
    })),
  }
}

export function projectMetadata(project: Project, locale: Locale) {
  return pageMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: `${project.name[locale]} | ${profile.name[locale]}`,
    description: project.summary[locale],
    image: project.slug,
  })
}
