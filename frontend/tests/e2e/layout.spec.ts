import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import { allPaths, settled } from "./pages"

const widths = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]

for (const path of allPaths) {
  test(`${path} fits every width`, async ({ page, isMobile }) => {
    test.skip(isMobile)
    await page.goto(path)
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 })
      const wide = await page.evaluate(() => {
        const limit = document.documentElement.clientWidth
        const scrolls = (e: Element | null): boolean => !!e && (/(auto|scroll|hidden|clip)/.test(getComputedStyle(e).overflowX) || scrolls(e.parentElement))
        const outside = [...document.querySelectorAll("main :is(h1,h2,h3,p,a,button,li,dd,dt,td,th,label,input)")].filter((e) => {
          const box = e.getBoundingClientRect()
          return box.width > 1 && (box.right > limit + 1 || box.left < -1) && !scrolls(e.parentElement!.closest(".table-scroll"))
        })
        return { page: document.documentElement.scrollWidth - limit, outside: outside.map((e) => e.textContent!.slice(0, 40)) }
      })
      expect(wide, `${width}px`).toEqual({ page: 0, outside: [] })
    }
  })

  for (const colorScheme of ["light", "dark"] as const) {
    test(`${path} passes axe in ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" })
      await page.goto(path)
      await settled(page)
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze()
      expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([])
    })
  }
}
