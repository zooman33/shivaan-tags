"use client"

import { useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { buyerTypes, interestOptions, site, whatsappHref } from "@/config/site"
import { cn } from "@/lib/utils"

type Fields = {
  name: string
  company: string
  email: string
  phone: string
  city: string
  buyerType: string
  interest: string
  quantity: string
  message: string
  samples: boolean
  website: string
}

type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  city: "",
  buyerType: "",
  interest: "",
  quantity: "",
  message: "",
  samples: false,
  website: "",
}

const fieldClass =
  "h-12 rounded-sm border-input bg-paper px-3 text-base text-ink md:text-base"

function compose(fields: Fields) {
  const subject = fields.samples
    ? "Sample request — Shivaan Tags"
    : "Quote enquiry — Shivaan Tags"
  const body = [
    subject,
    "",
    `Name: ${fields.name}`,
    `Company: ${fields.company}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone}`,
    `City and state: ${fields.city || "—"}`,
    `Buyer: ${fields.buyerType}`,
    `Interest: ${fields.interest || "—"}`,
    `Quantity: ${fields.quantity || "—"}`,
    `Samples: ${fields.samples ? "Yes" : "No"}`,
    "",
    fields.message,
  ].join("\n")
  return { subject, body }
}

function validate(fields: Fields): Errors {
  const errors: Errors = {}
  if (!fields.name.trim()) errors.name = "Enter your name."
  if (!fields.company.trim()) errors.company = "Enter your company."
  if (!fields.email.trim()) errors.email = "Enter your work email."
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Enter a valid email address."
  }
  if (fields.phone.replace(/\D/g, "").length < 8) {
    errors.phone = "Enter a phone number we can reach."
  }
  if (!fields.buyerType) errors.buyerType = "Choose the kind of buyer you are."
  if (fields.message.trim().length < 12) {
    errors.message = "Say what you need in a sentence or two."
  }
  return errors
}

export function QuoteForm() {
  const params = useSearchParams()
  const [fields, setFields] = useState<Fields>({
    ...empty,
    samples: params.get("intent") === "samples",
  })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "prepared" | "error">("idle")
  const [statusNote, setStatusNote] = useState("")
  const [prepared, setPrepared] = useState("")
  const [copied, setCopied] = useState(false)

  const composed = useMemo(() => compose(fields), [fields])

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  function fail(next: Errors) {
    setErrors(next)
    setStatus("error")
    setStatusNote("Complete the marked fields, then send the enquiry again.")
    return false
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = validate(fields)
    if (Object.keys(next).length) {
      fail(next)
      return
    }
    if (fields.website.trim()) {
      setStatus("sent")
      setStatusNote("Enquiry noted.")
      return
    }

    setStatus("submitting")
    setStatusNote("")
    setPrepared(composed.body)

    if (site.formEndpoint) {
      const controller = new AbortController()
      const timer = window.setTimeout(() => controller.abort(), 15000)
      try {
        const response = await fetch(site.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            subject: composed.subject,
            ...fields,
            samples: fields.samples ? "yes" : "no",
            website: undefined,
          }),
          signal: controller.signal,
        })
        if (!response.ok) throw new Error("The form address did not accept the enquiry.")
        setStatus("sent")
        setStatusNote(
          `Sent to ${site.contactName}. If you also want it on WhatsApp, use the button below.`,
        )
      } catch {
        setStatus("error")
        setStatusNote(
          "The form address did not accept the enquiry. Email it or send it on WhatsApp. The message is below.",
        )
      } finally {
        window.clearTimeout(timer)
      }
      return
    }

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(composed.subject)}&body=${encodeURIComponent(composed.body)}`
    setStatus("prepared")
    setStatusNote(
      `Your email app should open a message to ${site.email}. If it does not, copy the enquiry below or send it on WhatsApp.`,
    )
  }

  async function copyMessage() {
    const text = `${composed.subject}\n\n${composed.body}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
      setStatusNote("Select the enquiry text and copy it manually.")
    }
  }

  const showMessage = status === "prepared" || status === "sent" || (status === "error" && prepared)

  return (
    <form
      noValidate
      onSubmit={submit}
      className="border border-line bg-paper-raised p-5 sm:p-8"
      aria-describedby="enquiry-note"
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
        <h2 className="font-display text-3xl tracking-[-0.03em]">Enquiry</h2>
        <p className="text-xs tracking-[0.14em] text-brass-deep uppercase">Request a quote</p>
      </div>
      <p id="enquiry-note" className="mt-4 text-sm leading-relaxed text-ink-soft">
        This page does not store the form. It emails {site.contactName}, or posts
        to a form address if one is configured, or opens WhatsApp. Fields marked
        required must be filled.
      </p>

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={fields.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </label>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name} required>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClass}
            required
          />
        </Field>
        <Field id="company" label="Company" error={errors.company} required>
          <Input
            id="company"
            name="organization"
            autoComplete="organization"
            value={fields.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            className={fieldClass}
            required
          />
        </Field>
        <Field id="email" label="Work email" error={errors.email} required>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={fields.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClass}
            required
          />
        </Field>
        <Field id="phone" label="Phone" error={errors.phone} required>
          <Input
            id="phone"
            name="tel"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={fields.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={fieldClass}
            required
          />
        </Field>
        <Field id="city" label="City and state" error={errors.city}>
          <Input
            id="city"
            name="address-level2"
            autoComplete="address-level2"
            value={fields.city}
            onChange={(event) => update("city", event.target.value)}
            className={fieldClass}
            placeholder="City, state"
          />
        </Field>
        <Field id="buyerType" label="You are" error={errors.buyerType} required>
          <select
            id="buyerType"
            name="buyerType"
            value={fields.buyerType}
            onChange={(event) => update("buyerType", event.target.value)}
            aria-invalid={Boolean(errors.buyerType)}
            aria-describedby={errors.buyerType ? "buyerType-error" : undefined}
            className={cn("select-field w-full appearance-none", fieldClass)}
            required
          >
            <option value="">Select</option>
            {buyerTypes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field id="interest" label="Finish or application" error={errors.interest}>
          <select
            id="interest"
            name="interest"
            value={fields.interest}
            onChange={(event) => update("interest", event.target.value)}
            className={cn("select-field w-full appearance-none", fieldClass)}
          >
            <option value="">Select if you know</option>
            {interestOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id="quantity"
          label="Quantity you need"
          error={errors.quantity}
          hint="Discussed on this order. Nothing is fixed on the website."
        >
          <Input
            id="quantity"
            name="quantity"
            value={fields.quantity}
            onChange={(event) => update("quantity", event.target.value)}
            aria-describedby="quantity-hint"
            className={fieldClass}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="What do you need?" error={errors.message} required>
            <Textarea
              id="message"
              name="message"
              value={fields.message}
              onChange={(event) => update("message", event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="min-h-36 rounded-sm border-input bg-paper px-3 py-3 text-base text-ink md:text-base"
              required
            />
          </Field>
        </div>
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          className="mt-1 size-4 accent-ink"
          checked={fields.samples}
          onChange={(event) => update("samples", event.target.checked)}
        />
        <span>Send free samples. They are couriered to you.</span>
      </label>

      <div className="mt-6" role="status" aria-live="polite">
        {statusNote ? (
          <p className={cn("text-sm leading-relaxed", status === "error" ? "text-[#8d2b2b]" : "text-ink")}>
            {statusNote}
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button
          type="submit"
          disabled={status === "submitting"}
          className="h-12 rounded-sm px-5 text-base"
        >
          {status === "submitting"
            ? "Sending"
            : site.formEndpoint
              ? "Submit enquiry"
              : "Email this enquiry"}
        </Button>
        <a
          href={whatsappHref(`${composed.subject}\n\n${composed.body}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center rounded-sm border border-ink px-5 text-sm hover:bg-ink hover:text-paper"
          onClick={(event) => {
            const next = validate(fields)
            if (Object.keys(next).length) {
              event.preventDefault()
              fail(next)
            }
          }}
        >
          WhatsApp this enquiry
        </a>
      </div>

      {showMessage ? (
        <div className="mt-8 border-t border-line pt-6">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-medium">Enquiry text</h3>
            <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={copyMessage}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap border border-line bg-paper p-4 font-sans text-sm leading-relaxed text-ink">
            {composed.body}
          </pre>
        </div>
      ) : null}
    </form>
  )
}

function Field({
  id,
  label,
  error,
  hint,
  required,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>
        {label}
        {required ? (
          <>
            <span aria-hidden="true" className="text-brass-deep">
              {" "}
              *
            </span>
            <span className="sr-only"> required</span>
          </>
        ) : null}
      </Label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-ink-soft">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-[#8d2b2b]">
          {error}
        </p>
      ) : null}
    </div>
  )
}
