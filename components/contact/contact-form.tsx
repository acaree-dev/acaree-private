'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

const stages = ['Idea', 'MVP', 'Launched', 'Scaling']
const needs = ['MVP', 'Fractional CTO', 'Scaling', 'Hiring', 'Other']

const fieldClass =
  'w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center">
        <CheckCircle2 className="size-12 text-primary" />
        <h3 className="mt-4 font-display text-xl font-semibold">Message sent</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Thanks for reaching out. We&apos;ll get back to you within 24 hours to talk about your
          product, timeline, and budget.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-medium text-primary hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium">
            Full name
          </label>
          <input id="name" name="name" required className={fieldClass} placeholder="Jane Founder" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="text-sm font-medium">
            Company / Startup name
          </label>
          <input id="company" name="company" className={fieldClass} placeholder="Acme Inc." />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className={fieldClass}
          placeholder="jane@company.com"
        />
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="stage" className="text-sm font-medium">
            What stage are you at?
          </label>
          <select id="stage" name="stage" className={fieldClass} defaultValue="">
            <option value="" disabled>
              Select a stage
            </option>
            {stages.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="need" className="text-sm font-medium">
            What do you need help with?
          </label>
          <select id="need" name="need" className={fieldClass} defaultValue="">
            <option value="" disabled>
              Select an option
            </option>
            {needs.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor="budget" className="text-sm font-medium">
          Your budget range <span className="text-muted-foreground">(optional)</span>
        </label>
        <input
          id="budget"
          name="budget"
          className={fieldClass}
          placeholder="e.g. $10k–$25k"
        />
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={fieldClass}
          placeholder="Tell us about your product, your timeline, and what you're trying to build."
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-secondary sm:w-auto"
      >
        Send message
      </button>
    </form>
  )
}
