import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { clean, validate } from "@/lib/contact"
import { createLimiter } from "@/lib/rate-limit"

const good = { name: "Lina", email: "lina@example.com", message: "Hello, this is a test message." }

describe("validate", () => {
  it("accepts a normal message", () => expect(validate(clean(good))).toEqual({}))
  it("trims and lowercases before checking", () =>
    expect(clean({ name: "  Lina ", email: " LINA@Example.com ", message: 5 })).toEqual({ name: "Lina", email: "lina@example.com", message: "" }))
  it.each(["", "lina", "lina@", "lina@example", "a b@example.com", "a@b.com,c@d.com", "x@y.com\nBcc: z@y.com"])("rejects the address %j", (email) =>
    expect(validate({ ...good, email }).email).toBe("email"))
  it("reports every field that is wrong", () =>
    expect(validate({ name: "", email: "x", message: "short" })).toEqual({ name: "name", email: "email", message: "message" }))
  it("limits lengths", () =>
    expect(validate({ ...good, name: "a".repeat(101), message: "a".repeat(4001) })).toEqual({ name: "nameLong", message: "messageLong" }))
})

describe("createLimiter", () => {
  it("blocks after the limit and recovers after the window", () => {
    const allow = createLimiter({ limit: 2, windowMs: 1000 })
    expect([allow("a", 0), allow("a", 10), allow("a", 20), allow("b", 20)]).toEqual([true, true, false, true])
    expect(allow("a", 1005)).toBe(true)
  })
  it("does not grow without bound", () => {
    const allow = createLimiter({ limit: 1, windowMs: 1000, maxKeys: 2 })
    allow("a", 0); allow("b", 0); allow("c", 0)
    expect(allow("a", 1)).toBe(true)
  })
})

describe("POST /api/contact", () => {
  const upstream = vi.fn()
  let ip = 0
  const send = async (body: unknown, from = `10.0.0.${++ip}`) => {
    const { POST } = await import("@/app/api/contact/route")
    return POST(new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "x-forwarded-for": from },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }))
  }
  beforeEach(() => {
    vi.stubGlobal("fetch", upstream)
    vi.spyOn(console, "error").mockImplementation(() => {})
    upstream.mockReset().mockImplementation(async () => Response.json({ success: true }, { status: 201 }))
  })
  afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks() })

  it("reports success only after the API confirms it", async () => {
    const response = await send(good)
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ ok: true })
    expect(JSON.parse(upstream.mock.calls[0][1].body)).toEqual(good)
  })
  it.each([
    ["an error status", () => Promise.resolve(Response.json({ success: true }, { status: 500 }))],
    ["a body without success", () => Promise.resolve(Response.json({}))],
    ["a page that is not JSON", () => Promise.resolve(new Response("<html>", { status: 200 }))],
    ["no connection", () => Promise.reject(new TypeError("fetch failed"))],
  ])("never claims success on %s", async (_, answer) => {
    upstream.mockImplementation(answer)
    const response = await send(good)
    expect(response.status).toBe(502)
    expect(await response.json()).toEqual({ error: "failed" })
  })
  it("rejects invalid input without calling the API", async () => {
    expect((await send({ ...good, email: "nope" })).status).toBe(400)
    expect((await send("not json")).status).toBe(400)
    expect((await send("[]")).status).toBe(400)
    expect((await send("x".repeat(20_001))).status).toBe(413)
    expect(upstream).not.toHaveBeenCalled()
  })
  it("drops messages that fill the hidden field", async () => {
    expect((await send({ ...good, website: "http://spam.example" })).status).toBe(422)
    expect(upstream).not.toHaveBeenCalled()
  })
  it("limits how often one address can send", async () => {
    const codes = []
    for (let i = 0; i < 6; i++) codes.push((await send(good, "10.9.9.9")).status)
    expect(codes).toEqual([200, 200, 200, 200, 200, 429])
  })
})
