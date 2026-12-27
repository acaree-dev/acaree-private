import type { Metadata } from 'next'
import {
  Rocket,
  Compass,
  TrendingUp,
  FileSearch,
  Check,
  AlertTriangle,
  Wallet,
  Handshake,
  Clock,
  MessagesSquare,
  ListChecks,
  ShieldCheck,
} from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { CtaLink } from '@/components/cta-link'
import { AgencyComparison } from '@/components/agency-comparison'
import { Commitments } from '@/components/commitments'
import { Container, SectionLabel } from '@/components/section'
import { StructuredData } from '@/components/structured-data'
import { GuidesLinks } from '@/components/guides-links'
import { breadcrumbJsonLd, pageMetadata, siteUrl } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Pricing: MVP Builds from $3,000 & Fractional CTO — Acaree',
  description:
    'Starting prices: MVP builds from $3,000, fractional CTO from $1,500/month, scaling from $2,500 per project, and technical audits from $1,000. One fixed quote.',
  path: '/pricing',
})

// Starting prices. Change these numbers here and they update across the page.
const plans = [
  {
    icon: Rocket,
    tag: 'Service 01',
    title: 'MVP Development',
    price: '$3,000',
    unit: 'per build',
    headline: 'Your first version, built to grow.',
    body: 'For founders who need a product real users can use — not a throwaway prototype. We build a scalable MVP in 6–12 weeks.',
    includes: [
      'A working product real users can use',
      'Scalable foundation from day one',
      'One shared tracker you can open any time',
      'Code and accounts in your name',
      'One fixed quote before we start',
    ],
    note: 'This is the starting price for an MVP build only. Fractional CTO work is a separate service, paid monthly or partly in shares. The final price depends on scope and is fixed before we start.',
  },
  {
    icon: Compass,
    tag: 'Service 02',
    title: 'Fractional CTO',
    price: '$1,500',
    unit: 'per month',
    headline: 'Senior technical leadership, part-time.',
    body: 'For founders who make the product decisions but need someone senior to guide the tech.',
    includes: [
      'A clear plan for what to build, and what to skip',
      'Help with hiring and checking developers',
      'Answers for investors about your tech',
      'Oversight of any vendors you use',
      'A senior person on call when you need one',
    ],
    note: 'This is separate from an MVP build. Price depends on the number of days you need each month.',
  },
  {
    icon: TrendingUp,
    tag: 'Service 03',
    title: 'Scaling & Product Evolution',
    price: '$2,500',
    unit: 'per project',
    headline: 'Your product is live. Now make it grow.',
    body: 'For founders who need new features, faster pages, or a stronger base before the next funding round.',
    includes: [
      'New features, built and released',
      'Fix slow pages and weak spots',
      'Security and reliability checks',
      'Prepare for investor technical checks',
      'One fixed quote before we start',
    ],
    note: 'Price depends on the size of the work. We agree a fixed quote first.',
  },
  {
    icon: FileSearch,
    tag: 'Service 04',
    title: 'Technical Audit',
    price: '$1,000',
    unit: 'per audit',
    headline: 'Find the problems before they cost you.',
    body: 'For founders, investors, and programs who need a clear, honest answer about a product’s tech.',
    includes: [
      'Check the code, architecture, and security',
      'A plain-language report you can act on',
      'A list of risks, ordered by urgency',
      'A clear price to fix each issue',
      'A 60-minute call to go through the report',
    ],
    note: 'Price depends on the size of the product and how many startups we review.',
  },
]

const pricingJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'Acaree services and starting prices',
  url: `${siteUrl}/pricing`,
  itemListElement: plans.map((plan) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: plan.title,
      description: plan.body,
    },
    price: plan.price.replace(/[^0-9]/g, ''),
    priceCurrency: 'USD',
    url: `${siteUrl}/pricing`,
    seller: { '@id': `${siteUrl}/#organization` },
  })),
}

const models = [
  {
    icon: Wallet,
    title: 'Fixed price',
    body: 'One number, agreed before we start. You pay at clear milestones. If we missed something in our estimate, that is on us.',
  },
  {
    icon: Clock,
    title: 'Monthly retainer',
    body: 'A set number of days each month for ongoing work — like a fractional CTO or a steady stream of new features.',
  },
  {
    icon: Handshake,
    title: 'Equity or hybrid',
    body: 'We can take part of the payment in shares, or mix cash and shares. This only happens if both sides agree.',
  },
]

const agencyProblems = [
  'A small change starts as a quick ask. Then it goes to an account manager, a project manager, and a developer. Every hand-off adds a meeting.',
  'Hours turn into days. The change gets lost in the queue. Or it comes back with a price tag nobody agreed to.',
  'Then the next quote is higher than the first. Nobody can tell you why.',
]

const acareeFixes = [
  {
    icon: MessagesSquare,
    title: 'One point of contact',
    body: 'A senior engineer who works on your product. Not an account manager who passes notes.',
  },
  {
    icon: ListChecks,
    title: 'One shared tracker',
    body: 'You can open it at any time. Every request is written down and answered within 24 hours.',
  },
  {
    icon: ShieldCheck,
    title: 'Small changes are free',
    body: 'No charge for small changes. If a change is big enough to affect the price, we tell you first and you decide.',
  },
  {
    icon: Wallet,
    title: 'The quote is fixed',
    body: 'We agree one number before we start. It does not grow behind your back.',
  },
]

export default function PricingPage() {
  return (
    <main>
      <PageHero
        label="Pricing"
        title="Straight prices. Fixed before we start."
        subtitle="No surprise quotes. No rising invoices. See where our core services start, choose how you want to pay, and get one fixed number before we begin."
        ctaLabel="Get a fixed quote"
      />

      {/* The promise */}
      <section className="py-12 sm:py-16">
        <Container>
          <div className="flex flex-col items-start gap-4 rounded-xl border border-border border-l-2 border-l-accent bg-card px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <ShieldCheck className="size-5 shrink-0 text-accent" />
            <p className="text-pretty text-base font-medium text-foreground sm:text-lg">
              Our promise: the quote is fixed before we start. If we missed something, that is on
              us.
            </p>
          </div>
        </Container>
      </section>

      {/* Starting prices */}
      <section className="py-10 sm:py-16">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>Starting prices</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Where our core services start.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              These are starting points, not final quotes. After a short discovery call, we give
              you one fixed price for your scope.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {plans.map((plan) => (
              <article
                key={plan.title}
                className="flex flex-col rounded-2xl border border-border bg-card p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <plan.icon className="size-5 text-accent" strokeWidth={1.75} />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      {plan.tag}
                    </span>
                  </div>
                </div>

                <h3 className="mt-6 font-display text-3xl font-medium tracking-tight">
                  {plan.title}
                </h3>
                <p className="mt-1 text-[15px] text-muted-foreground">{plan.headline}</p>

                <div className="mt-6 flex items-baseline gap-2 border-y border-border py-5">
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">
                    From
                  </span>
                  <span className="font-display text-5xl font-medium tracking-tight text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">{plan.unit}</span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{plan.body}</p>

                <ul className="mt-5 space-y-3">
                  {plan.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-auto pt-6 text-xs leading-relaxed text-muted-foreground">
                  {plan.note}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Payment options */}
      <section className="border-y border-border/60 bg-card py-20 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>How you can pay</SectionLabel>
            <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Three simple models. All explained in plain words.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {models.map((model) => (
              <div key={model.title} className="border-t border-border pt-6">
                <model.icon className="size-5 text-accent" strokeWidth={1.75} />
                <h3 className="mt-5 font-display text-2xl font-medium tracking-tight">{model.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{model.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-background p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-medium tracking-tight">
                Payment plans up to 12 months.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Need more room? Split your fixed price into monthly payments over up to 12 months.
                You start building now, and pay as you go. Terms and conditions apply.
              </p>
            </div>
            <CtaLink href="/contact" variant="secondary" showArrow={false} className="shrink-0">
              Ask about a plan
            </CtaLink>
          </div>
        </Container>
      </section>

      {/* Why a scalable MVP */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <SectionLabel>Why we build to scale from day one</SectionLabel>
              <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                A cheap MVP that cannot grow is not cheap.
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  It is easy to find someone who will build a quick version for very little money.
                  It is harder to find someone who builds it so it still works when users arrive.
                </p>
                <p>
                  A product with a weak base breaks under real users. It is slow to change. It
                  cannot pass an investor’s technical check. So you pay for it again when you
                  rebuild.
                </p>
                <p>
                  We build the base right the first time. You get a product that works for real
                  users from day one and does not need a rewrite before your next round. That is
                  why our smallest build is $3,000 — and why it usually costs less than fixing a
                  cheap one later.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-4">
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  A cheap MVP
                </p>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" />
                    Breaks when real users arrive
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" />
                    Slow and costly to change
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" />
                    Must be rebuilt before your next round
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  A scalable MVP from Acaree
                </p>
                <ul className="mt-4 space-y-3 text-sm text-foreground">
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    Works for real users from day one
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    Easy to add features as you grow
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    Ready for investor technical checks
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Why agency quotes grow */}
      <section className="border-y border-border/60 bg-card py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionLabel>Why agency quotes grow</SectionLabel>
              <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                It starts small. Then the invoice grows.
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                {agencyProblems.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="mt-8 flex items-start gap-3 border-l-2 border-accent bg-card px-5 py-4 text-sm text-muted-foreground">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  You already know this pattern. That is why we removed every step where a request
                  can get lost.
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-4">
              <p className="text-sm font-semibold text-foreground">How Acaree works instead:</p>
              {acareeFixes.map((fix) => (
                <div
                  key={fix.title}
                  className="flex items-start gap-4 border-t border-border bg-background/0 py-5"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                    <fix.icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-tight">{fix.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{fix.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Agency vs Acaree comparison */}
      <AgencyComparison />

      <Commitments />

      <section className="pb-4">
        <Container>
          <p className="text-xs text-muted-foreground">
            Prices on this page are starting points. Your final quote depends on your scope and is
            fixed before we start.
          </p>
        </Container>
      </section>

      <StructuredData data={pricingJsonLd} />
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing' },
        ])}
      />

      <GuidesLinks
        slugs={[
          'how-much-does-an-mvp-cost',
          'how-long-does-it-take-to-build-an-mvp',
          'what-technical-due-diligence-checks',
        ]}
        label="Guides from our blog"
        title="Understand the price before you ask."
      />

      <CtaBand
        title="Get one fixed quote before you commit."
        body="Tell us about your product. We reply within 24 hours and give you a clear, fixed price after a short call."
        ctaLabel="Get a fixed quote"
      />
    </main>
  )
}
