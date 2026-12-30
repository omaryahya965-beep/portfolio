import { expect, test, type Page } from "@playwright/test"
import { allPaths, slugs } from "./pages"

const collectErrors = (page: Page) => {
  const errors: string[] = []
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()))
  page.on("pageerror", (e) => errors.push(e.message))
  return errors
}

for (const path of allPaths) {
  test(`${path} loads with correct language, metadata and no errors`, async ({ page }) => {
    const errors = collectErrors(page)
    const arabic = path.startsWith("/ar")
    expect((await page.goto(path))?.status()).toBe(200)
    await expect(page.locator("html")).toHaveAttribute("lang", arabic ? "ar" : "en")
    await expect(page.locator("html")).toHaveAttribute("dir", arabic ? "rtl" : "ltr")
    await expect(page.locator("h1")).toHaveCount(1)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://omaryahya.vercel.app${path === "/" ? "" : path}`)
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3)
    expect((await page.locator('meta[name="description"]').getAttribute("content"))!.length).toBeGreaterThan(50)
    const share = new URL((await page.locator('meta[property="og:image"]').getAttribute("content"))!)
    expect((await page.request.get(share.pathname)).status()).toBe(200)
    for (const block of await page.locator('script[type="application/ld+json"]').allTextContents()) JSON.parse(block)
    await page.waitForLoadState("networkidle")
    expect(errors).toEqual([])
  })
}

test("titles are unique", async ({ request }) => {
  const titles = await Promise.all(allPaths.map(async (p) => /<title>(.*?)<\/title>/.exec(await (await request.get(p)).text())![1]))
  expect(new Set(titles).size).toBe(allPaths.length)
})

test("every internal link and anchor works", async ({ page, request }) => {
  const targets = new Set<string>()
  for (const path of allPaths) {
    await page.goto(path)
    for (const link of await page.locator("a[href]").evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href))) {
      const url = new URL(link)
      if (url.origin === new URL(page.url()).origin) targets.add(url.pathname + url.hash)
    }
  }
  const html = new Map<string, string>()
  for (const target of targets) {
    const [path, hash] = target.split("#")
    if (!html.has(path)) {
      const response = await request.get(path)
      expect(response.status(), path).toBe(200)
      html.set(path, await response.text())
    }
    if (hash) expect(html.get(path)!.includes(`id="${hash}"`), target).toBe(true)
  }
  expect(targets.size).toBeGreaterThan(30)
})

test("the header leads to each section and back and forward work", async ({ page }) => {
  await page.goto("/")
  const nav = page.locator("header .nav")
  await nav.getByRole("link", { name: "Work" }).click()
  await expect(page).toHaveURL(/\/projects$/)
  await expect(nav.getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "page")
  await page.locator(".work-index a").first().click()
  await expect(page.locator("h1")).toContainText("Raqeeb")
  await page.goBack()
  await expect(page.locator("h1")).toHaveText("Work")
  await page.goForward()
  await expect(page.locator("h1")).toContainText("Raqeeb")
  await page.reload()
  await expect(page.locator("h1")).toContainText("Raqeeb")
  await nav.getByRole("link", { name: "Recognition" }).click()
  await expect(page).toHaveURL(/\/#recognition$/)
  await expect(page.locator("#recognition-title")).toBeInViewport()
  await expect(nav.getByRole("link", { name: "Recognition" })).toHaveAttribute("aria-current", "location")
  await expect(page.locator("header")).toHaveAttribute("data-scrolled", "true")
})

test("the resume downloads as a PDF", async ({ page }) => {
  await page.goto("/")
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "Download Resume" }).click()])
  expect(download.suggestedFilename()).toBe("Omar_Yahya_Resume.pdf")
})

test("the language switch keeps the page and is remembered", async ({ page }) => {
  await page.goto("/projects/wasel")
  await page.locator("header .tool-text").click()
  await expect(page).toHaveURL(/\/ar\/projects\/wasel$/)
  await expect(page.locator("h1")).toContainText("واصل")
  await page.goto("/")
  await expect(page).toHaveURL(/\/ar$/)
  await page.locator("header .tool-text").click()
  await expect(page).toHaveURL(/:\d+\/$/)
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await page.reload()
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
})

test("the theme follows the system, then the visitor's choice", async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: "dark" })
  const page = await context.newPage()
  await page.goto("/")
  const html = page.locator("html")
  await expect(html).toHaveAttribute("data-theme", "dark")
  await page.getByRole("button", { name: "Switch to light theme" }).click()
  await expect(html).toHaveAttribute("data-theme", "light")
  await page.goto("/about", { waitUntil: "commit" })
  await expect(html).toHaveAttribute("data-theme", "light")
  await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible()
  await context.close()
})

test("unknown addresses give a real 404 in the right language", async ({ page }) => {
  for (const [path, lang] of [["/nothing-here", "en"], ["/projects/nope", "en"], ["/ar/nothing/here", "ar"], ["/ar/projects/nope", "ar"]]) {
    expect((await page.goto(path))?.status(), path).toBe(404)
    await expect(page.locator("html")).toHaveAttribute("lang", lang)
    await expect(page.locator(".lost-code")).toHaveText("404")
  }
})

test("robots, sitemap and manifest are served", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("https://omaryahya.vercel.app/sitemap.xml")
  const sitemap = await (await request.get("/sitemap.xml")).text()
  expect(sitemap.match(/<loc>/g)).toHaveLength(allPaths.length)
  const manifest = await (await request.get("/manifest.webmanifest")).json()
  for (const icon of manifest.icons) expect((await request.get(icon.src)).status()).toBe(200)
})

test("the workflow opens one stage at a time and filters by role", async ({ page }) => {
  await page.goto("/projects/raqeeb")
  const stops = page.locator(".workflow-stop")
  await expect(stops).toHaveCount(10)
  await stops.nth(3).click()
  await expect(page.locator(".workflow-panel:visible")).toHaveCount(1)
  await expect(page.locator(".workflow-panel:visible")).toContainText("becomes binding")
  await stops.nth(4).focus()
  await page.keyboard.press("Enter")
  await expect(stops.nth(4)).toHaveAttribute("aria-expanded", "true")
  await page.getByRole("button", { name: "Employee", exact: true }).click()
  await expect(stops.nth(5)).toHaveAttribute("aria-expanded", "true")
  await expect(page.locator(".workflow-line li[data-dim]")).toHaveCount(8)
})

test("the gallery opens, moves with the keyboard, closes and returns focus", async ({ page }) => {
  await page.goto("/projects/raqeeb")
  const first = page.locator(".shot").first()
  await first.click()
  const dialog = page.locator("dialog[open]")
  await expect(dialog).toContainText("1 / 4")
  await page.keyboard.press("ArrowRight")
  await expect(dialog).toContainText("2 / 4")
  await page.keyboard.press("ArrowLeft")
  await page.keyboard.press("ArrowLeft")
  await expect(dialog).toContainText("4 / 4")
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
  await expect(first).toBeFocused()
})

test("the project filter shows matching work only", async ({ page }) => {
  await page.goto("/projects")
  await expect(page.locator(".work-index > li")).toHaveCount(5)
  await page.getByRole("button", { name: "Mobile" }).click()
  await expect(page.locator(".work-index h2")).toHaveText(["Wasel"])
  await page.getByRole("button", { name: "Hardware" }).click()
  await expect(page.locator(".work-index")).toHaveCount(0)
  await expect(page.locator(".archive-list li")).toHaveCount(2)
})

test("a keyboard visitor can skip to the content and always sees focus", async ({ page }) => {
  await page.goto("/")
  await page.keyboard.press("Tab")
  await expect(page.locator(".skip")).toBeFocused()
  await expect(page.locator(".skip")).toBeInViewport()
  await page.keyboard.press("Enter")
  await expect(page.locator("#main")).toBeFocused()
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab")
    const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle)
    expect(outline).not.toBe("none")
  }
})

test("everything can be read without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto("/")
  await expect(page.locator("#work-title")).toBeVisible()
  await page.evaluate(() => scrollTo(0, 2000))
  await expect(page.locator("header")).not.toBeInViewport()
  await page.goto(`/projects/${slugs[0]}`)
  await expect(page.locator(".workflow-stop")).toHaveCount(10)
  await context.close()
})
