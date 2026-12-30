import { Contact } from "@/components/views/contact"
import { pages } from "@/content/pages"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  locale: "ar",
  path: "/contact",
  title: pages.contact.title.ar,
  description: pages.contact.description.ar,
  image: "contact",
})

export default function Page() {
  return <Contact locale="ar" />
}
