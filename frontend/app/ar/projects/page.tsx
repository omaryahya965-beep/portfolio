import { Projects } from "@/components/views/projects"
import { pages } from "@/content/pages"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  locale: "ar",
  path: "/projects",
  title: pages.projects.title.ar,
  description: pages.projects.description.ar,
  image: "projects",
})

export default function Page() {
  return <Projects locale="ar" />
}
