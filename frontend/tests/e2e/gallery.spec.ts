import { readFileSync } from "node:fs"
import AxeBuilder from "@axe-core/playwright"
import { expect, test, type Page } from "@playwright/test"
import { allPaths, settled } from "./pages"

// Read as text, because the pictures it imports only exist in a build. The first event is INDIGO.
const source = readFileSync("content/events.ts", "utf8")
const total = source.match(/status: "approved",/g)!.length
const pending = [...source.matchAll(/status: "pending",\s+file: "([^"]+)"[\s\S]*?alt: \{\s+en: "([^"]+)",\s+ar: "([^"]+)"/g)]
const files = [...source.matchAll(/images\/events\/[\w-]+\/([\w-]+)\.webp/g)].map((m) => m[1])
const count = (n: number) => `${n} / ${total}`

async function open(page: Page, path = "/") {
  await page.goto(path)
  // The button moves until then, and a script is fast enough to tap where it was.
  await settled(page)
  const button = page.locator("#recognition .event-open")
  await button.click()
  const dialog = page.locator("dialog[open]")
  await expect(dialog.locator(".viewer-count")).toContainText(count(1))
  return { button, dialog }
}
const loaded = (page: Page) => expect.poll(() => page.locator(".viewer-stage img").evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth)).toBeGreaterThan(0)

async function swipe(page: Page, dx: number, dy = 0) {
  const box = (await page.locator(".viewer-stage").boundingBox())!
  const x = box.x + box.width / 2 - dx / 2, y = box.y + box.height / 2
  const cdp = await page.context().newCDPSession(page)
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] })
  for (let i = 1; i <= 4; i++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + (dx * i) / 4, y: y + (dy * i) / 4 }] })
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] })
}

test("the event gallery shows the facts, moves both ways and closes", async ({ page }) => {
  const { button, dialog } = await open(page)
  await loaded(page)
  await expect(dialog).toHaveAccessibleName("INDIGO Festival 2026")
  const { width } = page.viewportSize()!
  expect(await dialog.evaluate((d) => { const box = d.getBoundingClientRect(); return [box.left, box.right] })).toEqual([0, width])
  for (const text of ["December 16, 2026", "Ramallah, Palestine", "Raqeeb project presenter"]) await expect(dialog).toContainText(text)
  await dialog.getByRole("button", { name: "Next image" }).click()
  await expect(dialog).toContainText(count(2))
  await dialog.getByRole("button", { name: "Previous image" }).click()
  await dialog.getByRole("button", { name: "Previous image" }).click()
  await expect(dialog).toContainText(count(total))
  const third = dialog.locator(".viewer-thumbs button").nth(2)
  await third.click()
  await expect(third).toHaveAttribute("aria-current", "true")
  await dialog.getByRole("button", { name: "Close gallery" }).click()
  await expect(dialog).toHaveCount(0)
  await expect(button).toBeFocused()
})

test("the event gallery works with the keyboard alone and keeps the focus inside", async ({ page, isMobile }) => {
  test.skip(isMobile)
  await page.goto("/")
  const button = page.locator("#recognition .event-open")
  await button.focus()
  await page.keyboard.press("Enter")
  const dialog = page.locator("dialog[open]")
  await expect(dialog).toContainText(count(1))
  await page.keyboard.press("ArrowRight")
  await expect(dialog).toContainText(count(2))
  await page.keyboard.press("End")
  await expect(dialog).toContainText(count(total))
  await page.keyboard.press("Home")
  await expect(dialog).toContainText(count(1))
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press("Tab")
    // The browser itself may take the focus between the last and the first control, never the page behind.
    expect(await page.evaluate(() => document.activeElement === document.body || Boolean(document.activeElement!.closest("dialog")))).toBe(true)
  }
  await page.keyboard.press("Escape")
  await expect(dialog).toHaveCount(0)
  await expect(button).toBeFocused()
})

test("pictures can be enlarged and shown full screen", async ({ page, isMobile }) => {
  test.skip(isMobile)
  const { dialog } = await open(page)
  await loaded(page)
  const image = dialog.locator(".viewer-stage img")
  const before = (await image.boundingBox())!.width
  await dialog.getByRole("button", { name: "Zoom in" }).click()
  expect((await image.boundingBox())!.width).toBeGreaterThan(before)
  await dialog.getByRole("button", { name: "Zoom out" }).click()
  await dialog.getByRole("button", { name: "Enter full screen" }).click()
  await expect(dialog.getByRole("button", { name: "Exit full screen" })).toBeVisible()
  await expect(image).toBeVisible()
  await dialog.getByRole("button", { name: "Exit full screen" }).click()
  await expect(dialog.getByRole("button", { name: "Enter full screen" })).toBeVisible()
})

test("the Arabic gallery is in Arabic and runs right to left", async ({ page }) => {
  const { dialog } = await open(page, "/ar")
  await expect(dialog).toHaveAccessibleName("ملتقى إندجو 2026")
  await expect(dialog).toContainText("16 كانون الأول 2026")
  const next = (await dialog.getByRole("button", { name: "الصورة التالية" }).boundingBox())!
  const previous = (await dialog.getByRole("button", { name: "الصورة السابقة" }).boundingBox())!
  expect(next.x).toBeLessThan(previous.x)
  await page.keyboard.press("ArrowLeft")
  await expect(dialog).toContainText(count(2))
  await page.keyboard.press("ArrowRight")
  await expect(dialog).toContainText(count(1))
})

for (const [path, forward] of [["/", -160], ["/ar", 160]] as const) {
  test(`${path} gallery follows a swipe and ignores a vertical one`, async ({ page, isMobile, browserName }) => {
    // Real touch input is only available in Chrome.
    test.skip(!isMobile || browserName !== "chromium")
    const { dialog } = await open(page, path)
    await loaded(page)
    await swipe(page, forward)
    await expect(dialog).toContainText(count(2))
    await swipe(page, -forward)
    await expect(dialog).toContainText(count(1))
    await swipe(page, 60, 200)
    await expect(dialog).toContainText(count(1))
    await expect(dialog.locator(".viewer-thumbs button").first()).toBeInViewport({ ratio: 1 })
  })
}

test("a picture that cannot load leaves a message and a working gallery", async ({ page }) => {
  await page.route(/booth-discussion/, (route) => route.abort())
  await page.goto("/")
  await page.locator("#recognition .event-open").click()
  const dialog = page.locator("dialog[open]")
  await expect(dialog.getByText("This image could not be loaded.")).toBeVisible()
  await dialog.getByRole("button", { name: "Next image" }).click()
  await loaded(page)
  await expect(dialog).toContainText(count(2))
})

for (const path of ["/", "/ar"]) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${path} gallery passes axe in ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" })
      await open(page, path)
      await loaded(page)
      const { violations } = await new AxeBuilder({ page }).include("dialog").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze()
      expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([])
    })
  }
}

test("photos without consent are in no page", async ({ request }) => {
  for (const path of allPaths) {
    const html = await (await request.get(path)).text()
    for (const [, file, en, ar] of pending) {
      expect(html.includes(file.replace(".webp", ".")) || html.includes(en) || html.includes(ar), `${file} in ${path}`).toBe(false)
    }
  }
})

test("the gallery's own pictures are requested only after it opens", async ({ page }) => {
  const asked: string[] = []
  page.on("request", (r) => files.some((f) => r.url().includes(f)) && asked.push(r.url()))
  await page.goto("/", { waitUntil: "networkidle" })
  expect(asked).toEqual([])
  await open(page)
  await expect.poll(() => asked.length).toBeGreaterThan(0)
})
