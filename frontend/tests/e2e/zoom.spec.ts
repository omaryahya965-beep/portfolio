import { expect, test } from "@playwright/test"

// A 1280 px window at 200% browser zoom lays the page out 640 px wide, with twice the pixel density.
for (const path of ["/", "/ar", "/about", "/ar/contact", "/projects/raqeeb", "/ar/projects/raqeeb"]) {
  test(`${path} stays usable at 200% zoom`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 640, height: 400 }, deviceScaleFactor: 2 })
    const page = await context.newPage()
    await page.goto(path)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
    await expect(page.locator("h1")).toBeVisible()
    await page.locator(".menu-button").click()
    await expect(page.locator("#mobile-menu a").last()).toBeVisible()
    await context.close()
  })
}

test("the theme and the language can be changed from an event section and stay changed", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" })
  await page.goto("/#recognition")
  await page.getByRole("button", { name: "Switch to dark theme" }).click()
  await page.locator("header .tool-text").click()
  await expect(page.locator("html")).toHaveAttribute("lang", "ar")
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await page.locator("#recognition .event-open").click()
  await expect(page.locator("dialog[open]")).toHaveAccessibleName("ملتقى إندجو 2026")
  const paper = await page.locator(".viewer-frame").evaluate((e) => getComputedStyle(e).backgroundColor)
  expect(paper).toBe("rgb(10, 15, 21)")
})
