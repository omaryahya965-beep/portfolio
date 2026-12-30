import { expect, test } from "@playwright/test"
import { allPaths, settled } from "./pages"

test("late pictures never move the page", async ({ page, isMobile }) => {
  test.skip(!isMobile)
  test.slow()
  const height = () => page.evaluate(() => document.documentElement.scrollHeight)
  for (const path of allPaths) {
    let release = () => {}
    const gate = new Promise<void>((resolve) => (release = resolve))
    await page.route(/_next\/image/, async (route) => { await gate; await route.continue().catch(() => {}) })
    await page.goto(path, { waitUntil: "domcontentloaded" })
    // Safari reports its fonts only after all pictures, so do not wait for longer than a second.
    await page.evaluate(() => Promise.race([document.fonts.ready.then(() => {}), new Promise<void>((r) => setTimeout(r, 1000))]))
    // Pictures hold back the load event, so the steps of lib/fold.ts are opened here.
    await page.evaluate(() => delete document.documentElement.dataset.fold)
    const before = await height()
    release()
    await settled(page)
    await page.evaluate(async () => {
      for (const image of document.images) image.loading = "eager"
      await Promise.all([...document.images].map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r })))
    })
    expect(Math.abs((await height()) - before), path).toBeLessThanOrEqual(2)
    await page.unrouteAll({ behavior: "ignoreErrors" })
  }
})

// Phones, tablets, and sideways phones
const SMALL = [[320, 568], [360, 640], [360, 800], [375, 553], [375, 667], [390, 664], [390, 844], [393, 852], [412, 915], [430, 932], [768, 1024], [834, 1194], [667, 375], [844, 390]]
const LARGE = [[1024, 768], [1180, 820], [1280, 720], [1440, 900], [1920, 1080]]

for (const path of ["/", "/ar"]) {
  test(`${path} shows the portrait and both buttons early on every phone and tablet`, async ({ page, isMobile }) => {
    test.skip(!isMobile)
    await page.goto(path)
    for (const [width, height] of SMALL) {
      await page.setViewportSize({ width, height })
      const size = `${width}x${height}`
      const box = async (selector: string) => (await page.locator(selector).boundingBox())!
      const portrait = await box(".hero-portrait")
      // The face is in the top third of the picture.
      expect(portrait.y + portrait.height / 3, size).toBeLessThan(height * 0.65)
      expect(portrait.x, size).toBeGreaterThanOrEqual(0)
      expect(portrait.x + portrait.width, size).toBeLessThanOrEqual(width)
      const [first, second] = await Promise.all((await page.locator(".hero-act .button").all()).map((b) => b.boundingBox()))
      expect(Math.abs(first!.y - second!.y), `${size}: one row`).toBeLessThan(2)
      expect(first!.height, size).toBeGreaterThanOrEqual(44)
      expect(first!.y + first!.height, `${size}: actions in the first screen`).toBeLessThanOrEqual(height)
      const name = await box(".hero-name")
      expect(name.y + name.height, `${size}: name above the portrait`).toBeLessThan(portrait.y + portrait.height / 3)
    }
  })

  test(`${path} keeps the text and the stations clear of the portrait and on the route`, async ({ page, isMobile }) => {
    await page.goto(path)
    for (const [width, height] of isMobile ? SMALL : LARGE) {
      await page.setViewportSize({ width, height })
      const found = await page.evaluate(() => {
        const portrait = document.querySelector(".hero-portrait")!.getBoundingClientRect()
        const line = document.querySelector(".hero-line")!
        const track = line.getBoundingClientRect().top + parseFloat(getComputedStyle(line).borderBlockStartWidth) / 2
        const shown = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)].filter((e) => e.getClientRects().length > 0)
        const text = (e: Element) => {
          const range = document.createRange()
          range.selectNodeContents(e)
          return range.getBoundingClientRect()
        }
        const covered = shown(".hero-open, .hero-place, .hero-stops a, .hero-act .button").filter((e) => {
          const box = text(e)
          return box.right > portrait.left && box.left < portrait.right && box.bottom > portrait.top && box.top < portrait.bottom
        })
        // A station is a ring drawn by ::before. It must sit on the middle of the line.
        const off = shown(".hero-place, .hero-stops a").filter((e) => {
          const ring = getComputedStyle(e, "::before")
          if (ring.display === "none" || ring.content === "none") return false
          return Math.abs(e.getBoundingClientRect().top + parseFloat(ring.top) + parseFloat(ring.height) / 2 - track) > 1
        })
        return { covered: covered.map((e) => e.textContent), off: off.map((e) => e.textContent), place: shown(".hero-place").map((e) => text(e).height)[0] }
      })
      expect(found.covered, `${width}x${height}`).toEqual([])
      expect(found.off, `${width}x${height}`).toEqual([])
      expect(found.place, `${width}x${height}: the city on one line`).toBeLessThan(35)
    }
  })
}

test("tablets have no large gap between the job title and the text below it", async ({ page, isMobile }) => {
  test.skip(!isMobile)
  for (const path of ["/", "/ar"]) {
    await page.goto(path)
    for (const [width, height] of [[768, 1024], [820, 1180], [834, 1194]]) {
      await page.setViewportSize({ width, height })
      const role = (await page.locator(".hero-role").boundingBox())!
      const next = (await page.locator(".hero-statement.hero-short").boundingBox())!
      expect(next.y - role.y - role.height, `${path} ${width}x${height}`).toBeLessThan(40)
    }
  }
})

test("the mobile menu opens, traps attention, closes and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile)
  await page.goto("/")
  const button = page.locator(".menu-button")
  await expect(button).toHaveAccessibleName("Open menu")
  const place = () => page.evaluate(() => Math.round(window.scrollY))
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }))
  await expect.poll(place).toBe(900)
  await expect(page.locator(".header")).toHaveAttribute("data-scrolled", /.*/)
  await button.click()
  await expect(button).toHaveAttribute("aria-expanded", "true")
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY + getComputedStyle(document.body).overflowY)).toMatch(/hidden|clip/)
  await expect(page.locator("#main")).toHaveAttribute("inert", "")
  await expect(page.locator("#mobile-menu").getByRole("link", { name: "Resume" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.locator("#mobile-menu")).toBeHidden()
  await expect(button).toBeFocused()
  expect(await place()).toBe(900)
  await button.click()
  await page.locator("#mobile-menu").getByRole("link", { name: "Experience" }).click()
  await expect(page.locator("#mobile-menu")).toBeHidden()
  await expect(page.locator("#experience-title")).toBeInViewport()
  await expect(page.locator("#main")).not.toHaveAttribute("inert", "")
})
