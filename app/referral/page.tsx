import type { Metadata } from 'next'
import { Share2, FileSignature, BadgeDollarSign } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Container, SectionLabel } from '@/components/section'
import { ReferralForm } from '@/components/referral/referral-form'

export const metadata: Metadata = {
  title: 'Refer a Founder — Acaree Referral Program',
  description:
    'Know a founder who needs a tech partner? Refer them to Acaree. If they become a client, you get rewarded. Simple, transparent, and generous.',
}

const steps = [
  {
    icon: Share2,
    title: 'Refer',
    body: 'Share Acaree with a founder, program, or startup you know.',
  },
  {
    icon: FileSignature,
    title: 'They sign',
    body: 'They become a client (any service, any size).',
  },
  {
    icon: BadgeDollarSign,
    title: 'You get paid',
    body: 'We send you a referral fee. No caps, no fine print.',
  },
]

const rewards = [
  { title: 'Cash reward', body: 'A percentage of the first engagement (details on request).' },
  { title: 'No limit', body: 'Refer as many founders as you want.' },
  { title: 'Fast payment', body: 'Within 30 days of client onboarding.' },
]

const whoCanRefer = [
  'Founders who\u2019ve worked with us',
  'Investors and VCs',
  'Accelerator and incubator programs',
  'Advisors and mentors',
  'Anyone who knows a founder who needs technical help',
]

const finePrint = [
  'Referral fee is paid after the client signs and completes onboarding',
  'Fee structure available upon request',
  'No exclusivity — refer to us and others, we don\u2019t mind',
]

export default function ReferralPage() {
  return (
    <main>
      <PageHero
        label="Referral program"
        title="Know a founder who needs a tech partner?"
        subtitle="Refer them to Acaree. If they become a client, you get rewarded. Simple, transparent, and generous."
        ctaLabel="Start referring"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>How it works</SectionLabel>
            <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Three steps. Real rewards.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-border bg-card p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <step.icon className="size-5" />
                  </span>
                  <span className="font-display text-3xl font-semibold text-muted-foreground/40">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-card py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionLabel>What you get</SectionLabel>
              <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Generous, fast, and uncapped.
              </h2>
              <div className="mt-8 space-y-4">
                {rewards.map((reward) => (
                  <div
                    key={reward.title}
                    className="rounded-xl border border-border bg-background px-5 py-4"
                  >
                    <p className="font-semibold text-accent">{reward.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{reward.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionLabel>Who can refer</SectionLabel>
              <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                If you know a founder, you can refer.
              </h2>
              <ul className="mt-8 space-y-3">
                {whoCanRefer.map((who) => (
                  <li
                    key={who}
                    className="flex items-start gap-3 rounded-xl border border-border bg-background px-5 py-4 text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                    />
                    {who}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionLabel>Why refer to Acaree</SectionLabel>
              <ul className="mt-8 space-y-4 text-muted-foreground">
                <li>Your referral gets a partner they can actually trust</li>
                <li>We treat every founder with respect — no hard sells, no games</li>
                <li>You get a reward for helping someone build something real</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-secondary/30 p-7">
              <SectionLabel>Fine print (simple &amp; fair)</SectionLabel>
              <ul className="mt-6 space-y-3">
                {finePrint.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Referral Form Section */}
      <section className="py-20 sm:py-28 bg-background">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <SectionLabel>Submit a referral</SectionLabel>
              <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Refer a founder and earn rewards
              </h2>
              <p className="mt-4 text-muted-foreground">
                Fill out the form below and we&apos;ll take it from there.
              </p>
            </div>
            <ReferralForm />
          </div>
        </Container>
      </section>

      <CtaBand title="Know someone building something big?" ctaLabel="Submit a referral" />
    </main>
  )
}
