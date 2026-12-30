import type { MetadataRoute } from "next"
import { projects } from "@/content/projects"
import { href } from "@/lib/i18n"
import { absolute } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects", ...projects.map((p) => `/projects/${p.slug}`), "/about", "/contact"]
  return paths.flatMap((path) => {
    const languages = { en: absolute(href("en", path)), ar: absolute(href("ar", path)) }
    return (["en", "ar"] as const).map((locale) => ({ url: languages[locale], alternates: { languages } }))
  })
}
