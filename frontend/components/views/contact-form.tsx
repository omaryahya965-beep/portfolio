"use client"

import { AlertCircle, LoaderCircle, Send } from "lucide-react"
import { useRef, useState, type FormEvent } from "react"
import { clean, validate, type ContactErrors, type ContactField, type FieldError } from "@/lib/contact"

export interface FormText {
  name: string
  email: string
  message: string
  send: string
  sending: string
  privacy: string
  sentTitle: string
  sentBody: string
  another: string
  leaveEmpty: string
  rate: string
  failed: string
  byEmail: string
  errors: Record<FieldError, string>
}

const fields: ContactField[] = ["name", "email", "message"]

export function ContactForm({ t, mailto }: { t: FormText; mailto: string }) {
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed" | "rate">("idle")
  const [mail, setMail] = useState(mailto)

  const read = () => Object.fromEntries(new FormData(form.current!)) as Record<string, string>

  const showErrors = (next: ContactErrors) => {
    setErrors(next)
    const first = fields.find((f) => next[f])
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus()
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (state === "sending") return
    const values = read()
    const input = clean(values)
    const found = validate(input)
    showErrors(found)
    if (Object.keys(found).length) return setState("idle")

    setState("sending")
    setMail(`${mailto}?body=${encodeURIComponent(input.message)}`)
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website: values.website }),
      })
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; fields?: ContactErrors }
      if (response.ok && result.ok === true) return setState("sent")
      if (response.status === 400 && result.fields) {
        showErrors(result.fields)
        return setState("idle")
      }
      setState(response.status === 429 ? "rate" : "failed")
    } catch {
      setState("failed")
    }
  }

  // Once a field has an error, check it again as the person fixes it.
  const recheck = (field: ContactField) => {
    if (errors[field]) setErrors({ ...errors, [field]: validate(clean(read()))[field] })
  }

  if (state === "sent") {
    return (
      <div className="form-sent" role="status" tabIndex={-1} ref={(node) => node?.focus()}>
        <h3>{t.sentTitle}</h3>
        <p>{t.sentBody}</p>
        <button type="button" className="button button-quiet" onClick={() => setState("idle")}>{t.another}</button>
      </div>
    )
  }

  const control = (field: ContactField) => ({
    id: field,
    name: field,
    required: true,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onChange: () => recheck(field),
  })
  const error = (field: ContactField) =>
    errors[field] && (
      <p id={`${field}-error`} className="field-error">
        <AlertCircle className="icon" aria-hidden="true" />
        {t.errors[errors[field]]}
      </p>
    )

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate aria-busy={state === "sending"}>
      <div className="field">
        <label htmlFor="name">{t.name}</label>
        <input type="text" autoComplete="name" {...control("name")} />
        {error("name")}
      </div>
      <div className="field">
        <label htmlFor="email">{t.email}</label>
        <input type="email" autoComplete="email" inputMode="email" dir="ltr" {...control("email")} />
        {error("email")}
      </div>
      <div className="field">
        <label htmlFor="message">{t.message}</label>
        <textarea rows={7} {...control("message")} />
        {error("message")}
      </div>
      <div className="field-hidden" aria-hidden="true">
        <label htmlFor="website">{t.leaveEmpty}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div role="alert">
        {(state === "failed" || state === "rate") && (
          <div className="form-problem">
            <p>{state === "rate" ? t.rate : t.failed}</p>
            <a href={mail}>{t.byEmail}</a>
          </div>
        )}
      </div>
      <div className="form-end">
        <button type="submit" className="button button-signal" aria-disabled={state === "sending"}>
          {state === "sending" ? <LoaderCircle className="icon spin" aria-hidden="true" /> : <Send className="icon icon-flip" aria-hidden="true" />}
          {state === "sending" ? t.sending : t.send}
        </button>
        <p>{t.privacy}</p>
      </div>
    </form>
  )
}
