import { expect, test, type Page } from "@playwright/test"

const fill = async (page: Page) => {
  await page.getByLabel("Your name").fill("Test Person")
  await page.getByRole("textbox", { name: "Email" }).fill("test@example.com")
  await page.getByRole("textbox", { name: "Message" }).fill("This is an automated test message.")
}
const answer = (page: Page, status: number, body: object, delay = 0) =>
  page.route("**/api/contact", async (route) => {
    await new Promise((r) => setTimeout(r, delay))
    await route.fulfill({ status, json: body })
  })

test("explains each mistake and moves focus to the first one", async ({ page }) => {
  let calls = 0
  await page.route("**/api/contact", (route) => { calls++; return route.abort() })
  await page.goto("/contact")
  await page.getByRole("button", { name: "Send message" }).click()
  await expect(page.locator(".field-error")).toHaveCount(3)
  await expect(page.getByLabel("Your name")).toBeFocused()
  await expect(page.getByLabel("Your name")).toHaveAttribute("aria-describedby", "name-error")
  await page.getByLabel("Your name").fill("Test")
  await expect(page.locator(".field-error")).toHaveCount(2)
  expect(calls).toBe(0)
})

test("shows progress, then success once the server confirms", async ({ page }) => {
  await answer(page, 200, { ok: true }, 400)
  await page.goto("/contact")
  await fill(page)
  await page.getByRole("button", { name: "Send message" }).click()
  await expect(page.getByRole("button", { name: "Sending…" })).toBeVisible()
  await expect(page.getByText("Your message was received.")).toBeVisible()
})

test("keeps the text and offers email when sending fails", async ({ page }) => {
  await answer(page, 502, { error: "failed" })
  await page.goto("/contact")
  await fill(page)
  await page.getByRole("button", { name: "Send message" }).click()
  await expect(page.getByRole("alert").filter({ hasText: "was not sent" })).toBeVisible()
  await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("This is an automated test message.")
  await expect(page.getByRole("link", { name: "Send it by email" })).toHaveAttribute("href", /^mailto:omar\.yahya965@gmail\.com\?body=This%20is/)
  await expect(page.getByText("Your message was received.")).toHaveCount(0)
})

test("explains the sending limit", async ({ page }) => {
  await answer(page, 429, { error: "rate" })
  await page.goto("/contact")
  await fill(page)
  await page.getByRole("button", { name: "Send message" }).click()
  await expect(page.getByText("Too many messages")).toBeVisible()
})

test("the real route reports failure when its backend is down", async ({ request }) => {
  const response = await request.post("/api/contact", {
    headers: { "x-forwarded-for": "203.0.113.7" },
    data: { name: "Test", email: "test@example.com", message: "Automated test, no backend here." },
  })
  expect(response.status()).toBe(502)
  expect(await response.json()).toEqual({ error: "failed" })
})

test("offers direct contact before the form", async ({ page }) => {
  await page.goto("/contact")
  const direct = page.locator(".contact-head .direct")
  await expect(direct.getByRole("link", { name: "omar.yahya965@gmail.com" })).toHaveAttribute("href", "mailto:omar.yahya965@gmail.com")
  await expect(direct.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /linkedin\.com/)
  await expect(direct.getByRole("link", { name: "Resume" })).toHaveAttribute("href", /\.pdf$/)
  await expect(direct.getByRole("button", { name: "Copy email" })).toBeInViewport()
  await expect(direct.locator("xpath=following::form")).toHaveCount(1)
})

test("copies the email address", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/contact")
  await page.getByRole("button", { name: "Copy email" }).click()
  await expect(page.getByRole("button", { name: "Email copied" })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("omar.yahya965@gmail.com")
})

test("the Arabic form speaks Arabic", async ({ page }) => {
  await page.goto("/ar/contact")
  await page.getByRole("button", { name: "إرسال الرسالة" }).click()
  await expect(page.locator("#name-error")).toHaveText("أدخل اسمك.")
})
