/** Rules shared by the form and the API route, so both reject the same things. */
export type ContactField = "name" | "email" | "message"
export type ContactInput = Record<ContactField, string>
export type FieldError = "name" | "nameLong" | "email" | "message" | "messageLong"
export type ContactErrors = Partial<Record<ContactField, FieldError>>

const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:.]{2,}$/

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "")

export function clean(input: Record<string, unknown>): ContactInput {
  return { name: text(input.name), email: text(input.email).toLowerCase(), message: text(input.message) }
}

export function validate({ name, email, message }: ContactInput): ContactErrors {
  const errors: ContactErrors = {}
  if (!name) errors.name = "name"
  else if (name.length > 100) errors.name = "nameLong"
  if (!EMAIL.test(email) || email.length > 254) errors.email = "email"
  if (message.length < 10) errors.message = "message"
  else if (message.length > 4000) errors.message = "messageLong"
  return errors
}
