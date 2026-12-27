import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  BadgeDollarSign,
  Clock,
  FileSignature,
  Handshake,
  KeyRound,
  ListChecks,
  Share2,
  ShieldCheck,
} from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Container, SectionLabel } from '@/components/section'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Refer a Founder — Acaree Referral Program',
  description:
    'Refer a founder to Acaree and earn 15% on every invoice for the first 12 months, and 10% after. Every founder referred to us so far is happy with us.',
  path: '/referral',
})

const steps = [
  {
    icon: Share2,
    title: 'Refer',
    body: 'Share Acaree with a founder, program, or company you know — or send us their name.',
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

const promises = [
  {
    icon: Handshake,
    title: 'Every referred founder is happy so far',
    body: 'All of our referrals to date are very happy with us. No regrets.',
  },
  {
    icon: ShieldCheck,
    title: '94% client retention',
    body: 'Over the last 5 years. Clients stay because the work and the relationship hold up.',
  },
  {
    icon: FileSignature,
    title: 'One fixed quote before we start',
    body: 'No surprise invoices. If we missed something in our estimate, that is on us.',
  },
  {
    icon: Clock,
    title: 'A reply within 24 hours',
    body: 'Every request goes in one shared tracker and gets an answer within 24 hours. No chasing.',
  },
  {
    icon: KeyRound,
    title: 'Everything in the founder’s name from day one',
    body: 'Code, accounts, data, and IP belong to the founder. No lock-in, no exit fee.',
  },
  {
    icon: ListChecks,
    title: 'Small changes are free',
    body: 'The founder writes each request in one shared tracker and gets an answer within 24 hours.',
  },
]

const stories = [
  {
    quote: 'Acaree became our engineering team overnight. We launched our MVP in 60 days.',
    name: 'Dr M. Ferdinands',
    role: 'Co-founder, Carepro',
    result: '32K+ patients served',
    slug: 'carepro',
  },
  {
    quote: 'Excellent work despite first time venturing into PropTech',
    name: 'S. Smith',
    role: 'Owner and Director, PMM Property Management',
    result: 'Won a local government contract',
    slug: 'pmm',
  },
  {
    quote:
      'Our partnership with Acaree has been invaluable. Their technical expertise gave us a safety net and lowered the risk in our investments and commitments.',
    name: 'TGO Accelerator',
    role: 'Program Director',
    result: '13 startups audited, $225K+ in potential losses saved',
    slug: 'tgo',
  },
  {
    quote:
      'They think like founders, not contractors. Weekly releases, honest trade-offs, and code we could actually build on.',
    name: 'Dr M. Ferdinands',
    role: 'Co-founder, PracticeFlow',
    result: '800+ users at launch',
    slug: 'practiceflow',
  },
]

const rewards = [
  { title: '15% for the first 12 months', body: 'You get 15% on every invoice for the first 12 months.' },
  { title: '10% after that', body: 'You get 10% on every invoice after 12 months.' },
  { title: 'Fast payment', body: 'We pay within 30 days of the client’s onboarding.' },
]

const whoCanRefer = [
  'Founders who’ve worked with us',
  'Companies that want to send referrals our way',
  'Investors and VCs',
  'Accelerator and incubator programs',
  'Advisors and mentors',
  'Anyone who knows a founder who needs technical help',
]

const terms = [
  'Referral fee is paid after the client signs and completes onboarding',
  'We pay within 30 days of the client’s onboarding',
  '15% on every invoice for the first 12 months, and 10% on every invoice after 12 months',
  'No exclusivity — refer to us and others, we don’t mind',
  'You don’t need to sell for us. Send the intro, and we take it from there.',
]

export default function ReferralPage() {
  return (
    <main>
      <PageHero
        label="Referral program"
        title="Refer a founder with confidence."
        subtitle="Your name matters. Every founder referred to us so far is happy with us. If your referral becomes a client, you get paid. Simple, clear, and generous."
        ctaLabel="Start referring"
        ctaHref="/referral/submit"
      />

      {/* Reputation */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>Your reputation</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              You put your name on the line. We protect it.
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              A referral is a favour to a founder — and a risk to your name. We take that
              seriously. Every founder referred to us so far is happy with us. No regrets.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              In plain words: we treat the founder you send the same way we treat every client —
              with a fixed quote, clear updates, and code they own.
            </p>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {promises.map((item) => (
              <div key={item.title} className="border-t border-border py-7">
                <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground">
                  <item.icon className="size-4" />
                </span>
                <h3 className="mt-5 font-display text-xl font-medium tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Proof */}
      <section className="border-y border-border/60 bg-card py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <SectionLabel>Proof</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                Results your referral can check for themselves.
              </h2>
            </div>
            <Link
              href="/case-studies"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-foreground hover:text-accent"
            >
              See all case studies
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {stories.map((story) => (
              <figure key={story.slug} className="flex flex-col border-t border-border pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  {story.result}
                </p>
                <blockquote className="mt-3 flex-1 font-display text-xl font-medium leading-snug tracking-tight text-foreground">
                  “{story.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold">{story.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{story.role}</p>
                </figcaption>
                <Link
                  href={`/case-studies/${story.slug}`}
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent"
                >
                  Read the case study
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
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

      {/* What you get */}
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

      {/* Why refer + terms */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionLabel>Why refer to Acaree</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                A safe bet for your name.
              </h2>
              <ul className="mt-8 space-y-4 text-muted-foreground">
                <li>
                  Your referral gets a partner they can trust — a senior team, a fixed quote, and
                  code in their name from day one.
                </li>
                <li>
                  We treat every founder with respect — no hard sells, no games. And every founder
                  referred to us so far is happy with us.
                </li>
                <li>You get a reward for helping someone build something real.</li>
              </ul>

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
                {terms.map((item) => (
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
        body="Send us their name. We take it from there — and we keep your reputation safe."
        ctaLabel="Submit a referral"
        ctaHref="/referral/submit"
      />
    </main>
  )
}
