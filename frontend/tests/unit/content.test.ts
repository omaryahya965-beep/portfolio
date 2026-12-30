import { existsSync, readdirSync, readFileSync } from "node:fs"
import { basename } from "node:path"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { events, publishedPhotos } from "@/content/events"
import { experience, training } from "@/content/experience"
import { evidence, principles } from "@/content/home"
import { pages } from "@/content/pages"
import * as profile from "@/content/profile"
import { archive, projects } from "@/content/projects"
import { recognition } from "@/content/recognition"
import * as skills from "@/content/skills"
import ui from "@/content/ui"
import { bidi } from "@/lib/bidi"
import { href, swapLocale } from "@/lib/i18n"

const everything = { experience, training, evidence, principles, pages, ...profile, archive, projects, recognition, events, ...skills, ui }

/** Visits every { en, ar } pair in the content. */
function pairs(value: unknown, path = "", found: { path: string; en: unknown; ar: unknown }[] = []) {
  if (value && typeof value === "object") {
    if ("en" in value && "ar" in value) found.push({ path, en: value.en, ar: value.ar })
    else for (const [key, child] of Object.entries(value)) pairs(child, `${path}.${key}`, found)
  }
  return found
}

describe("translations", () => {
  const all = pairs(everything)
  it("finds the content", () => expect(all.length).toBeGreaterThan(400))
  it("has no empty text and equal list lengths", () => {
    const flat = (v: unknown) => (Array.isArray(v) ? v : [v]) as string[]
    const bad = all.filter(({ en, ar }) => flat(en).length !== flat(ar).length || [...flat(en), ...flat(ar)].some((t) => typeof t !== "string" || !t.trim()))
    expect(bad.map((b) => b.path)).toEqual([])
  })
  it("keeps the same numbers in both languages", () => {
    // Words such as "ten" and "عشر" are fine. Digits must match.
    const digits = (v: unknown) => (JSON.stringify(v).match(/\d+(?:[.,]\d+)*/g) ?? []).map((n) => n.replace(",", "")).sort().join()
    expect(all.filter(({ en, ar }) => digits(en) !== digits(ar)).map((b) => b.path)).toEqual([])
  })
})

describe("facts and claims", () => {
  const text = JSON.stringify(everything)
  it("contains no placeholder text", () => expect(text).not.toMatch(/lorem|ipsum|TODO|TBD|coming soon|(?<!ت)قريب(?:اً|ًا)/i))
  it("never shows a GPA or phone number", () => expect(text).not.toMatch(/GPA|grade point|المعدل التراكمي|\+97[02]|\b05[69]\d{7}\b/i))
  it("labels the SALEEM benchmark as simulated", () => {
    const bars = projects.find((p) => p.slug === "saleem")!.sections.flatMap((s) => s.blocks).find((b) => b.type === "bars")!
    expect(bars.type === "bars" && bars.caption.en).toMatch(/^Simulated benchmark/)
    expect(bars.type === "bars" && bars.caption.ar).toContain("محاكى")
  })
})

describe("projects", () => {
  it("keeps the agreed order and unique slugs", () =>
    expect(projects.map((p) => p.slug)).toEqual(["raqeeb", "saleem", "school-management", "medsim-ai", "wasel"]))
  it.each(projects.map((p) => [p.slug, p] as const))("%s has unique section ids and secure links", (_, project) => {
    const ids = project.sections.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(project.actions.every((a) => a.href.startsWith("https://"))).toBe(true)
  })
  it("gives the Raqeeb workflow ten stages with known roles", () => {
    const flow = projects[0].sections.flatMap((s) => s.blocks).find((b) => b.type === "workflow")
    if (flow?.type !== "workflow") throw new Error("workflow missing")
    const roles = flow.roles.map((r) => r.key)
    expect(flow.stages).toHaveLength(10)
    expect(flow.stages.every((s) => s.roles.length > 0 && s.roles.every((r) => roles.includes(r)))).toBe(true)
  })
})

describe("files", () => {
  it("has the resume as a real PDF", () => {
    const file = `public${profile.resume.href}`
    expect(existsSync(file) && readFileSync(file).subarray(0, 5).toString()).toBe("%PDF-")
  })
  it("has a share image for every page and language", () => {
    const names = ["home", "projects", "about", "contact", ...projects.map((p) => p.slug)]
    expect(names.flatMap((n) => [`${n}-en`, `${n}-ar`]).filter((n) => !existsSync(`public/og/${n}.jpg`))).toEqual([])
  })
})

describe("event photos", () => {
  const photos = events.flatMap((event) => event.photos)
  const publicFiles = (readdirSync("public", { recursive: true }) as string[]).map((file) => basename(file))
  it("publishes approved photos only", () => {
    const approved = photos.filter((p) => p.status === "approved").map((p) => p.id)
    expect(events.flatMap(publishedPhotos).map((p) => p.id)).toEqual(approved)
    expect(approved.length).toBeGreaterThan(0)
  })
  it("leaves a pending photo out, whatever its position", () => {
    const [event] = events
    const pending = { ...event, photos: event.photos.map((p) => ({ id: p.id, alt: p.alt, caption: p.caption, status: "pending" as const, file: "x.webp", reason: "test" })) }
    expect(publishedPhotos(pending)).toEqual([])
  })
  it("keeps pending photos out of the public folder", () => {
    const pending = photos.flatMap((p) => (p.status === "pending" ? [p] : []))
    expect(pending.filter((p) => publicFiles.includes(basename(p.file)))).toEqual([])
    expect(pending.every((p) => p.reason.length > 10)).toBe(true)
  })
  it("has no unlisted file in the public event folders", () => {
    const listed = photos.flatMap((p) => (p.status === "approved" ? [basename(typeof p.src === "string" ? p.src : p.src.src).split(".")[0]] : []))
    const served = readdirSync("public/images/events", { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => f.name.split(".")[0])
    expect(served.sort()).toEqual(listed.sort())
  })
  it("gives every event and photo a unique name", () => {
    expect(new Set(events.map((e) => e.slug)).size).toBe(events.length)
    for (const event of events) expect(new Set(event.photos.map((p) => p.id)).size).toBe(event.photos.length)
  })
})

describe("Latin words in Arabic text", () => {
  it.each([["بلغة C++ لمسألة", "C++"], ["باستخدام Unity وC#، بمريض", "C#"], ["عبر Next.js وREST APIs.", "Next.js"]])("%s keeps its signs in place", (text, word) =>
    expect(renderToStaticMarkup(bidi(text, "ar"))).toContain(`<bdi dir="ltr">${word}</bdi>`))
  it("leaves English text alone", () => expect(bidi("C++ code", "en")).toBe("C++ code"))
})

describe("addresses", () => {
  it.each([["/", "/ar"], ["/about", "/ar/about"], ["/projects/raqeeb", "/ar/projects/raqeeb"], ["/#work", "/ar#work"]])("%s becomes %s", (en, ar) => {
    expect(href("en", en)).toBe(en)
    expect(href("ar", en)).toBe(ar)
  })
  it("swaps in both directions", () => {
    expect(swapLocale("/")).toEqual({ locale: "ar", path: "/ar" })
    expect(swapLocale("/ar")).toEqual({ locale: "en", path: "/" })
    expect(swapLocale("/ar/projects/wasel")).toEqual({ locale: "en", path: "/projects/wasel" })
    expect(swapLocale("/archive")).toEqual({ locale: "ar", path: "/ar/archive" })
  })
})

describe("fonts", () => {
  it("cover every Latin character in the content (see styles/fonts.css)", () => {
    const covered = /[\x20-\x7e\u0600-\u06fféüö°«»–—‘’“”•…→←↑↓−×·©™€]/
    const missing = [...new Set(JSON.stringify(everything))].filter((c) => !covered.test(c))
    expect(missing).toEqual([])
  })
  it("cover every Arabic character in the content", () => {
    const cut = /[\u0621-\u063a\u0640-\u0652\u0660-\u066c\u0670\u0671\u067e\u0686\u06a4\u06af\u060c\u061b\u061f]/
    expect([...new Set(JSON.stringify(everything))].filter((c) => /[\u0600-\u06ff]/.test(c) && !cut.test(c))).toEqual([])
  })
})
