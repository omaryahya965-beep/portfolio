import { NextResponse } from "next/server"
import { clean, validate } from "@/lib/contact"
import { createLimiter } from "@/lib/rate-limit"

const allow = createLimiter({ limit: 5, windowMs: 10 * 60 * 1000 })
const MAX_BODY = 20_000

const apiUrl = () =>
  (process.env.CONTACT_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/+$/, "")

/** Validates the message, then stores it through the Django API. Success is reported only when Django confirms it. */
export async function POST(request: Request) {
  const raw = await request.text()
  if (raw.length > MAX_BODY) return NextResponse.json({ error: "invalid" }, { status: 413 })

  let body: Record<string, unknown>
  try {
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object")
    body = parsed as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 })
  }

  // Hidden field: people never see it, simple bots fill it in. Nothing is stored and nothing is claimed.
  if (typeof body.website === "string" && body.website !== "") {
    return NextResponse.json({ error: "rejected" }, { status: 422 })
  }

  const input = clean(body)
  const fields = validate(input)
  if (Object.keys(fields).length) return NextResponse.json({ error: "invalid", fields }, { status: 400 })

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"
  if (!allow(ip)) return NextResponse.json({ error: "rate" }, { status: 429 })

  try {
    const response = await fetch(`${apiUrl()}/api/contact/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    })
    if (response.status === 429) return NextResponse.json({ error: "rate" }, { status: 429 })
    const result = (await response.json().catch(() => null)) as { success?: boolean } | null
    if (!response.ok || result?.success !== true) {
      console.error("Contact API answered with status", response.status)
      return NextResponse.json({ error: "failed" }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Contact API unreachable:", error instanceof Error ? error.name : "unknown error")
    return NextResponse.json({ error: "failed" }, { status: 502 })
  }
}
