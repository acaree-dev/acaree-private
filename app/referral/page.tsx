import type { Metadata } from 'next'
import Link from 'next/link'
import { Share2, FileSignature, BadgeDollarSign, ArrowRight } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Container, SectionLabel } from '@/components/section'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Refer a Founder — Acaree Referral Program',
  description:
    'Know a founder who needs a tech partner? Refer them to Acaree. If they become a client, you get rewarded. Simple, transparent, and generous.',
  path: '/referral',
})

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
    body: 'We send you a referral fee: 15% on every invoice for the first 12 months, and 10% on every invoice after 12 months.',
  },
]

const rewards = [
  { title: '15% for the first 12 months', body: 'You get 15% on every invoice for the first 12 months.' },
  { title: '10% after that', body: 'You get 10% on every invoice after 12 months.' },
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
  '15% on every invoice for the first 12 months, and 10% on every invoice after 12 months',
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
        ctaHref="/referral/submit"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>How it works</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Three steps. Real rewards.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="border-t-2 border-foreground pt-5">
                <div className="flex items-center justify-between">
                  <step.icon className="size-5 text-accent" strokeWidth={1.75} />
                  <span className="font-display text-sm font-medium text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium tracking-tight">{step.title}</h3>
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
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                Generous, fast, and clear.
              </h2>
              <div className="mt-8 space-y-4">
                {rewards.map((reward) => (
                  <div key={reward.title} className="border-t border-border pt-4">
                    <p className="font-medium text-foreground">{reward.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{reward.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionLabel>Who can refer</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                If you know a founder, you can refer.
              </h2>
              <ul className="mt-8 space-y-3">
                {whoCanRefer.map((who) => (
                  <li
                    key={who}
                    className="flex items-start gap-3 border-t border-border py-3.5 text-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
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
              
              {/* Add a direct CTA button here too for better UX */}
              <div className="mt-8">
                <Link
                  href="/referral/submit"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-accent"
                >
                  Submit a referral
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-7">
              <SectionLabel>The terms, in plain words</SectionLabel>
              <ul className="mt-6 divide-y divide-border border-t border-border">
                {finePrint.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3.5 text-sm text-muted-foreground">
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

      <CtaBand 
        title="Know someone building something big?" 
        ctaLabel="Submit a referral"
        ctaHref="/referral/submit"
      />
    </main>
  )
}
