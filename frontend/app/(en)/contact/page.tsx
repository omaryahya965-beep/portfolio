import { Contact } from "@/components/views/contact"
import { pages } from "@/content/pages"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  locale: "en",
  path: "/contact",
  title: pages.contact.title.en,
  description: pages.contact.description.en,
  image: "contact",
})

export default function Page() {
  return <Contact locale="en" />
}
