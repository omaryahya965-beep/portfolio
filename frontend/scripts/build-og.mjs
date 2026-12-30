/**
 * Draws the share images in public/og from the live pages, so names, summaries and screenshots never go stale.
 * Start the site first, then run: npm run og
 *   BASE_URL            defaults to http://localhost:3000
 *   PLAYWRIGHT_CHANNEL  set to "chrome" to use the installed Google Chrome
 */
import { mkdir } from "node:fs/promises"
import { chromium } from "@playwright/test"
import sharp from "sharp"

const base = process.env.BASE_URL ?? "http://localhost:3000"
const slugs = ["raqeeb", "saleem", "school-management", "medsim-ai", "wasel"]
const pages = [
  ["home", "/"], ["projects", "/projects"], ["about", "/about"], ["contact", "/contact"],
  ...slugs.map((slug) => [slug, `/projects/${slug}`]),
]
const jobs = pages.flatMap(([name, path]) => [
  { file: `${name}-en`, url: path },
  { file: `${name}-ar`, url: path === "/" ? "/ar" : `/ar${path}` },
])

/** Runs in the page: keeps its fonts and colours and replaces the body with a share card. */
function draw() {
  const text = (selector) => document.querySelector(selector)?.textContent?.trim() ?? ""
  const tone = document.querySelector("[data-tone].case")
  const isHome = Boolean(document.querySelector(".hero"))
  const isContact = Boolean(document.querySelector(".contact-head"))
  const heading = document.querySelector("h1")?.cloneNode(true)
  heading?.querySelector(".case-alt")?.remove()
  const title = isHome ? text(".hero-name") : heading?.textContent?.trim()
  const lead = isHome ? text(".hero-role") : text(".case-summary") || text(".page-head p") || text(".about-lead") || text(".end-lead")
  const picture = tone ? document.querySelector(".case-cover img") : null
  const portrait = "/images/profile/omar-yahya-portrait.webp"
  const phone = document.querySelector("[data-cover=phone]")
  const background = tone ? getComputedStyle(document.querySelector(".case-head")).backgroundColor : isContact ? "#ffc220" : "radial-gradient(70% 90% at 72% 70%, #5a7191, #3f5470 62%, #33465f)"
  const ink = isContact ? "#121a24" : "#fff"
  const line = isContact ? "#121a24" : "#ffc220"
  const name = document.documentElement.lang === "ar" ? "عمر يحيى" : "Omar Yahya"
  const long = (title ?? "").length > 14
  document.body.innerHTML = `
    <div style="position:fixed;inset:0;background:${background};color:${ink};overflow:hidden">
      <div style="position:absolute;inset-inline:0;top:508px;height:8px;background:${line}"></div>
      <div style="position:absolute;top:494px;inset-inline-start:64px;width:36px;height:36px;border:8px solid ${ink};border-radius:50%;background:${isContact ? "#ffc220" : tone ? background : "#3f5470"};z-index:3"></div>
      ${picture
        ? `<img src="${picture.currentSrc || picture.src}" style="position:absolute;z-index:2;max-width:none;${phone ? "width:300px;inset-inline-end:110px;top:70px;border:6px solid #050d17;border-radius:30px" : "width:760px;inset-inline-end:-190px;top:120px;border-radius:12px;box-shadow:0 24px 70px rgb(0 0 0/.5)"}">`
        : isContact ? "" : `<img src="${portrait}" style="position:absolute;z-index:2;max-width:none;width:372px;height:462px;object-fit:cover;object-position:top;inset-inline-end:96px;bottom:122px">`}
      <div style="position:absolute;z-index:3;inset-inline-start:64px;top:0;height:494px;width:${isContact ? 1000 : 520}px;display:flex;flex-direction:column;justify-content:center;gap:22px">
        <div class="display" style="font-size:${isContact ? 104 : long ? 62 : isHome ? 104 : 88}px;letter-spacing:-.03em">${title}</div>
        <div style="font-size:29px;line-height:1.4;font-weight:560">${lead}</div>
      </div>
      <div style="position:absolute;z-index:3;inset-inline-start:64px;bottom:34px;font-size:25px;font-weight:700">${isHome ? "omaryahya.vercel.app" : name}</div>
    </div>`
  if (document.documentElement.lang === "ar") document.querySelectorAll("[style*='letter-spacing']").forEach((e) => (e.style.letterSpacing = "0"))
}

await mkdir("public/og", { recursive: true })
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL })
const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, colorScheme: "light", reducedMotion: "reduce" })
// Without the page scripts React cannot restore the original body.
await context.route("**/_next/static/chunks/**/*.js", (route) => route.abort())
await Promise.all(
  [0, 1, 2].map(async () => {
    const page = await context.newPage()
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      await page.goto(base + job.url, { waitUntil: "load" })
      await page.evaluate(draw)
      await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]))
      await sharp(await page.screenshot()).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/og/${job.file}.jpg`)
    }
  }),
)
await browser.close()
