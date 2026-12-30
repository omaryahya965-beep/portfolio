import type { Page } from "@playwright/test"

export const slugs = ["raqeeb", "saleem", "school-management", "medsim-ai", "wasel"]
export const paths = ["/", "/projects", "/about", "/contact", ...slugs.map((s) => `/projects/${s}`)]
export const allPaths = paths.flatMap((p) => [p, p === "/" ? "/ar" : `/ar${p}`])

/** Waits until every step of lib/fold.ts is laid out. axe reads all positions once, and must not do so halfway. */
export const settled = (page: Page) =>
  page.waitForFunction(() => [...document.querySelectorAll('[class*="fold-"]')].every((e) => getComputedStyle(e).contentVisibility === "visible"))
