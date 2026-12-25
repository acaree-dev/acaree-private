'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'   // adjust path as needed

const stages = ['Idea', 'MVP', 'Launched', 'Scaling']
const needs = [
  'MVP Development',
  'Fractional CTO',
  'Scaling & Product Evolution',
  'Technical Audit',
  'Tech Team Hiring & Transition',
  'Other',
]

const fieldClass =
  'w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-foreground focus:outline-none focus:ring-2 focus:ring-accent/30'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    const payload = {
      name: formData.get('name') as string,
      company: formData.get('company') as string,
      email: formData.get('email') as string,
      stage: formData.get('stage') as string,
      need: formData.get('need') as string,
      budget: formData.get('budget') as string,
      message: formData.get('message') as string,
      created_at: new Date().toISOString(),
    }

    try {
      const supabase = createClient()
      const { error: insertError } = await supabase
        .from('contacts')   // table name
        .insert([payload])

      if (insertError) throw insertError

      setSubmitted(true)
      form.reset()          // optional: clear fields after success
    } catch (err: any) {
      console.error('Submission error:', err)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center">
        <CheckCircle2 className="size-10 text-accent" />
        <h3 className="mt-4 font-display text-xl font-semibold">Message sent</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Thanks for reaching out. We&apos;ll get back to you within 24 hours to talk about your
          product, timeline, and budget.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-medium text-foreground underline underline-offset-4 hover:text-accent"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      {/* All your existing fields – keep them as they are */}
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
        <input id="budget" name="budget" className={fieldClass} placeholder="e.g. $10k–$25k" />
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

      {/* Submit button with loading state */}
      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-accent disabled:opacity-60 sm:w-auto"
      >
        {isLoading ? 'Sending...' : 'Send message'}
      </button>

      {/* Error display */}
      {error && (
        <p className="mt-4 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
