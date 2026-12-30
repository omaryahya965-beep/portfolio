import { Home } from "@/components/views/home"
import { homeDescription, homeTitle, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  locale: "en",
  path: "/",
  title: homeTitle.en,
  description: homeDescription.en,
  image: "home",
})

export default function Page() {
  return <Home locale="en" />
}
