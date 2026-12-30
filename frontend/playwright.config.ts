import { defineConfig, devices } from "@playwright/test"

const port = Number(process.env.PORT ?? 3200)
const channel = process.env.PLAYWRIGHT_CHANNEL

/** Runs against a production build: npm run build, then npm run test:e2e. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: 4,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${port}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel, viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel }, testMatch: /(mobile|icons|layout|gallery)\.spec\.ts/ },
    // Safari's engine with iPhone settings. Needs: npx playwright install webkit. It is not a real iPhone.
    ...(process.env.WEBKIT ? [{ name: "webkit", use: devices["iPhone 14"], testMatch: /(mobile|icons|gallery)\.spec\.ts/ }] : []),
  ],
  webServer: {
    command: `npx next start -p ${port}`,
    url: `http://localhost:${port}/robots.txt`,
    reuseExistingServer: false,
    // A closed port on purpose: a test can never deliver a real message.
    env: { CONTACT_API_URL: "http://127.0.0.1:9" },
  },
})
