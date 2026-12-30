import { About } from "@/components/views/about"
import { pages } from "@/content/pages"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  locale: "ar",
  path: "/about",
  title: pages.about.title.ar,
  description: pages.about.description.ar,
  image: "about",
})

export default function Page() {
  return <About locale="ar" />
}
