import { expect, test } from "@playwright/test"

// lib/fold.ts skips parts of long pages while they load. These tests keep that invisible to readers.
for (const path of ["/", "/ar", "/projects/raqeeb", "/about"]) {
  test(`${path} is complete soon after it has loaded`, async ({ page }) => {
    await page.goto(path, { waitUntil: "load" })
    const skipped = () =>
      page.evaluate(() => [...document.querySelectorAll('[class*="fold-"]')].filter((e) => getComputedStyle(e).contentVisibility !== "visible").length)
    await expect.poll(skipped, { timeout: 2000, intervals: [50] }).toBe(0)
    expect(await page.locator('[class*="fold-"]').count()).toBeGreaterThan(2)
  })
}

test("a link to a section lands on it, also after a reload", async ({ page }) => {
  await page.goto("/#recognition")
  for (const step of ["first visit", "reload"]) {
    if (step === "reload") await page.reload()
    await expect(page.locator("#recognition-title"), step).toBeInViewport()
  }
})

test("a menu click during loading lands on its section", async ({ page }) => {
  await page.goto("/", { waitUntil: "commit" })
  await page.locator('.nav a[href="/#recognition"]').click()
  await expect(page.locator("#recognition-title")).toBeInViewport()
})
