import { Home } from "@/components/views/home"
import { homeDescription, homeTitle, pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata({
  locale: "ar",
  path: "/",
  title: homeTitle.ar,
  description: homeDescription.ar,
  image: "home",
})

export default function Page() {
  return <Home locale="ar" />
}
