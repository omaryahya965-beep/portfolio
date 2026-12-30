import type { ReactNode } from "react"
import type { Locale } from "./i18n"

// A Latin word or phrase, including the signs that belong to it: C++, C#, Next.js, REST APIs.
const latin = /([A-Za-z][A-Za-z0-9]*(?:[ .\-/&'’]?[A-Za-z0-9]+)*(?:\+\+|#)?)/

/** In Arabic text, isolates each Latin phrase so that its signs and the punctuation around it stay in place. */
export function bidi(text: string, locale: Locale): ReactNode {
  if (locale !== "ar" || !latin.test(text)) return text
  return text.split(latin).map((part, i) => (i % 2 ? <bdi key={i} dir="ltr">{part}</bdi> : part))
}
