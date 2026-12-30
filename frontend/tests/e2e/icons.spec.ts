import { expect, test, type Page } from "@playwright/test"

// Reported bug: icons grew to the width of the screen on phones. Without their own size they do so whenever the stylesheet is late.
const ICONS = "svg:not(.route-map):not(figure svg)"
const pages = ["/", "/ar", "/projects/raqeeb", "/ar/contact"]
const sizes = (page: Page) => page.locator(ICONS).evaluateAll((all) => all.map((s) => { const b = s.getBoundingClientRect(); return [Math.round(b.width), Math.round(b.height)] }))

test.beforeEach(({ isMobile }) => test.skip(!isMobile))

for (const path of pages) {
  test(`${path}: every icon keeps its size while it is tapped, again and again`, async ({ page }) => {
    test.slow() // about 60 real taps
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto(path)
    // Links would leave the page and downloads would start: only the navigation is stopped, the tap is real.
    await page.evaluate(() => document.addEventListener("click", (e) => (e.target as Element).closest("a") && e.preventDefault(), true))
    const controls = page.locator(`:is(a, button, summary):visible:has(svg)`)
    const count = await controls.count()
    expect(count).toBeGreaterThan(5)
    let tapped = 0
    for (let i = 0; i < count; i++) {
      const control = controls.nth(i)
      if (await control.evaluate((e) => Boolean(e.closest("dialog, form")) || e.matches(".menu-button, .event-open, .shot"))) continue
      if (!(await control.locator("svg:visible").count())) continue
      tapped++
      // Read again each time: the theme button holds two icons and shows one.
      const measure = () => control.locator("svg:visible").first().evaluate((s) => { const b = s.getBoundingClientRect(); return [b.width, b.height] })
      const before = await measure()
      expect(Math.max(...before), await control.innerText()).toBeLessThanOrEqual(36)
      const box = (await control.boundingBox())!
      expect(Math.max(box.width, box.height), await control.innerText()).toBeGreaterThanOrEqual(44)
      for (let n = 0; n < 3; n++) {
        await control.dispatchEvent("pointerdown")
        expect(await measure()).toEqual(before)
        await control.tap()
        expect(await measure()).toEqual(before)
      }
    }
    expect(tapped).toBeGreaterThan(4)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
  })

  test(`${path}: icons stay small when the stylesheet does not arrive`, async ({ page }) => {
    await page.route(/\.css(\?|$)/, (route) => route.abort())
    await page.goto(path)
    for (const [width, height] of await sizes(page)) expect(Math.max(width, height)).toBeLessThanOrEqual(40)
  })
}

test("icons keep their size through the menu, the theme, the language and a rotation", async ({ page }) => {
  await page.goto("/")
  const header = () => page.locator(".header svg").evaluateAll((all) => all.map((s) => Math.round(s.getBoundingClientRect().width)).filter(Boolean).sort())
  const start = await header()
  for (let i = 0; i < 3; i++) {
    await page.locator(".menu-button").tap()
    await expect(page.locator("#mobile-menu")).toBeVisible()
    await page.locator(".menu-button").tap()
    await expect(page.locator("#mobile-menu")).toBeHidden()
    await page.locator(".theme-button, .header button").first().tap()
  }
  expect(await header()).toEqual(start)
  const { width, height } = page.viewportSize()!
  await page.setViewportSize({ width: height, height: width })
  if (height < 1000) expect(await header()).toEqual(start)
  await page.setViewportSize({ width, height })
  await page.locator(".header a[hreflang='ar'], .header a[lang='ar']").first().tap()
  await expect(page.locator("html")).toHaveAttribute("lang", "ar")
  expect(await header()).toEqual(start)
})

test("hover styles exist only for devices that can hover", async ({ page }) => {
  await page.goto("/")
  const loose = await page.evaluate(() => {
    const found: string[] = []
    const walk = (rules: CSSRuleList, guarded: boolean) => {
      for (const rule of rules) {
        if (rule instanceof CSSStyleRule && rule.selectorText.includes(":hover") && !guarded) found.push(rule.selectorText)
        if ("cssRules" in rule) walk((rule as CSSGroupingRule).cssRules, guarded || (rule instanceof CSSMediaRule && rule.conditionText.includes("hover")))
      }
    }
    for (const sheet of document.styleSheets) walk(sheet.cssRules, false)
    return found
  })
  expect(loose).toEqual([])
})
