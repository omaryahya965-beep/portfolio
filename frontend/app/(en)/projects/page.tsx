import { Projects } from "@/components/views/projects"
import { pages } from "@/content/pages"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  locale: "en",
  path: "/projects",
  title: pages.projects.title.en,
  description: pages.projects.description.en,
  image: "projects",
})

export default function Page() {
  return <Projects locale="en" />
}
