'use client'

import { useState } from 'react'
import { CheckCircle2, User, Mail, Building2, MessageSquare, Users, DollarSign } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const fieldClass =
  'w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40'

const referralSources = [
  'Founder who worked with us',
  'Investor / VC',
  'Accelerator / Incubator',
  'Advisor / Mentor',
  'Friend / Colleague',
  'Other'
]

const serviceInterests = [
  'MVP Development',
  'Fractional CTO',
  'Scaling Support',
  'Technical Audit',
  'Team Building',
  'Other'
]

export function ReferralForm() {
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
      referrer_name: formData.get('referrer_name') as string,
      referrer_email: formData.get('referrer_email') as string,
      referrer_company: formData.get('referrer_company') as string,
      referrer_phone: formData.get('referrer_phone') as string,
      referral_source: formData.get('referral_source') as string,
      
      founder_name: formData.get('founder_name') as string,
      founder_email: formData.get('founder_email') as string,
      founder_company: formData.get('founder_company') as string,
      founder_phone: formData.get('founder_phone') as string,
      
      service_interest: formData.get('service_interest') as string,
      additional_notes: formData.get('additional_notes') as string,
      
      status: 'pending',
      created_at: new Date().toISOString(),
    }

    try {
      const supabase = createClient()
      const { error: insertError } = await supabase
        .from('referrals')
        .insert([payload])

      if (insertError) throw insertError

      setSubmitted(true)
      form.reset()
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
        <CheckCircle2 className="size-12 text-primary" />
        <h3 className="mt-4 font-display text-xl font-semibold">Referral submitted!</h3>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Thanks for referring a founder! We&apos;ll review the referral and reach out to them. 
          If they become a client, we&apos;ll be in touch about your reward.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-medium text-primary hover:underline"
        >
          Submit another referral
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      {/* Referrer Information */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <User className="size-4 text-primary" />
          <h3 className="font-display text-lg font-semibold">Your Information</h3>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="referrer_name" className="text-sm font-medium">
              Your full name <span className="text-red-500">*</span>
            </label>
            <input
              id="referrer_name"
              name="referrer_name"
              required
              className={fieldClass}
              placeholder="Jane Doe"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="referrer_email" className="text-sm font-medium">
              Your email <span className="text-red-500">*</span>
            </label>
            <input
              id="referrer_email"
              name="referrer_email"
              type="email"
              required
              className={fieldClass}
              placeholder="jane@example.com"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="referrer_company" className="text-sm font-medium">
              Your company / organization
            </label>
            <input
              id="referrer_company"
              name="referrer_company"
              className={fieldClass}
              placeholder="Acme Ventures"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="referrer_phone" className="text-sm font-medium">
              Your phone number
            </label>
            <input
              id="referrer_phone"
              name="referrer_phone"
              className={fieldClass}
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>
      </div>

      {/* Referral Source */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Users className="size-4 text-primary" />
          <h3 className="font-display text-lg font-semibold">How You Know Them</h3>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="referral_source" className="text-sm font-medium">
            Your relationship to the founder <span className="text-red-500">*</span>
          </label>
          <select
            id="referral_source"
            name="referral_source"
            required
            className={fieldClass}
            defaultValue=""
          >
            <option value="" disabled>
              Select your relationship
            </option>
            {referralSources.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Founder Information */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Building2 className="size-4 text-primary" />
          <h3 className="font-display text-lg font-semibold">Founder Information</h3>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="founder_name" className="text-sm font-medium">
              Founder&apos;s full name <span className="text-red-500">*</span>
            </label>
            <input
              id="founder_name"
              name="founder_name"
              required
              className={fieldClass}
              placeholder="John Founder"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="founder_email" className="text-sm font-medium">
              Founder&apos;s email <span className="text-red-500">*</span>
            </label>
            <input
              id="founder_email"
              name="founder_email"
              type="email"
              required
              className={fieldClass}
              placeholder="john@startup.com"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="founder_company" className="text-sm font-medium">
              Founder&apos;s company / startup <span className="text-red-500">*</span>
            </label>
            <input
              id="founder_company"
              name="founder_company"
              required
              className={fieldClass}
              placeholder="Startup Inc."
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="founder_phone" className="text-sm font-medium">
              Founder&apos;s phone number
            </label>
            <input
              id="founder_phone"
              name="founder_phone"
              className={fieldClass}
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>
      </div>

      {/* Service Interest & Notes */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign className="size-4 text-primary" />
          <h3 className="font-display text-lg font-semibold">Referral Details</h3>
        </div>
        <div className="flex flex-col gap-2 mb-5">
          <label htmlFor="service_interest" className="text-sm font-medium">
            What service might they need? <span className="text-red-500">*</span>
          </label>
          <select
            id="service_interest"
            name="service_interest"
            required
            className={fieldClass}
            defaultValue=""
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceInterests.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="additional_notes" className="text-sm font-medium">
            Additional notes
          </label>
          <textarea
            id="additional_notes"
            name="additional_notes"
            rows={4}
            className={fieldClass}
            placeholder="Any additional context about the founder, their startup, timeline, or what they're looking for..."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-secondary disabled:opacity-60 sm:w-auto"
      >
        {isLoading ? 'Submitting...' : 'Submit referral'}
      </button>

      {error && (
        <p className="mt-4 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
