import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ui from "@/content/ui"

export const metadata: Metadata = { title: ui.notFound.title.en, robots: { index: false } }

/** Any unknown address lands here, so the 404 page keeps the right language and layout. */
export default function Page() {
  notFound()
}
