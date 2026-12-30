import { About } from "@/components/views/about"
import { pages } from "@/content/pages"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  locale: "en",
  path: "/about",
  title: pages.about.title.en,
  description: pages.about.description.en,
  image: "about",
})

export default function Page() {
  return <About locale="en" />
}
