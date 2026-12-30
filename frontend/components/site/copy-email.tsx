"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useState } from "react"

export function CopyEmail({ email, t }: { email: string; t: { copy: string; copied: string; failed: string } }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle")

  useEffect(() => {
    if (state === "idle") return
    const timer = setTimeout(() => setState("idle"), 4000)
    return () => clearTimeout(timer)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setState("copied")
    } catch {
      setState("failed")
    }
  }

  return (
    <>
      <button type="button" className="button button-quiet" onClick={copy}>
        {state === "copied" ? <Check className="icon" aria-hidden="true" /> : <Copy className="icon" aria-hidden="true" />}
        {state === "copied" ? t.copied : t.copy}
      </button>
      <span role="status" className={state === "failed" ? "copy-note" : "sr-only"}>
        {state === "copied" ? t.copied : state === "failed" ? t.failed : ""}
      </span>
    </>
  )
}
