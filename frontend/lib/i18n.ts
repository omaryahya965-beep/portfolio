export const locales = ["en", "ar"] as const
export type Locale = (typeof locales)[number]

/** A value that exists in both languages. TypeScript refuses content with a missing translation. */
export type Loc<T = string> = Record<Locale, T>

export const dir = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr")

/** English lives at the root, Arabic under /ar. */
export function href(locale: Locale, path = "/") {
  if (locale === "en") return path
  return path === "/" ? "/ar" : path.startsWith("/#") ? `/ar${path.slice(1)}` : `/ar${path}`
}

/** The same page in the other language. */
export function swapLocale(pathname: string): { locale: Locale; path: string } {
  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    return { locale: "en", path: pathname.replace(/^\/ar/, "") || "/" }
  }
  return { locale: "ar", path: pathname === "/" ? "/ar" : `/ar${pathname}` }
}
