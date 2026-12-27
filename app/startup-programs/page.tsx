import type { Metadata } from 'next'
import Link from 'next/link'
import { ShieldCheck, Boxes, LifeBuoy, Check, ArrowRight, FileSearch } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Testimonials } from '@/components/testimonials'
import { StructuredData } from '@/components/structured-data'
import { GuidesLinks } from '@/components/guides-links'
import { Container, SectionLabel } from '@/components/section'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Startup Programs: Tech Due Diligence & MVP Builds — Acaree',
  description:
    'Your portfolio\u2019s technical safety net. Acaree evaluates, builds, and strengthens the tech of your cohorts — so every investment has a fighting chance.',
  path: '/startup-programs',
})

const offerings = [
  {
    icon: ShieldCheck,
    title: 'Pre-investment Tech Due Diligence',
    body: 'We evaluate a startup\u2019s tech stack, architecture, code quality, and team capability — fast. You get a clear, honest assessment of technical risk before you commit. In plain words: a check of the code and the tech team before you invest.',
  },
  {
    icon: Boxes,
    title: 'Embedded Tech Partnership for Cohorts',
    body: 'Make us your preferred technical partner. Your founders get a dedicated team that builds their MVP, scales their product, and acts as fractional CTO — all at startup-friendly terms.',
  },
  {
    icon: LifeBuoy,
    title: 'Ongoing Technical Support',
    body: 'Even after launch, startups need technical guidance. We provide on-call CTO-level support for your portfolio companies — so they never stall.',
  },
]

const reasons = [
  'We de-risk your investments — no more backing startups with brittle tech',
  'We increase cohort success rates — founders with solid tech launch faster and scale further',
  'We\u2019re founder-friendly — our models (fixed price, monthly retainer, equity or hybrid) align with early-stage realities',
  'We\u2019re available when you need us — priority support for your portfolio, no questions asked',
]

const models = [
  {
    title: 'Preferred Partner',
    body: 'We become your go-to tech partner. Your founders get a small discount, priority onboarding, and easier approval for payment plans up to 12 months.',
  },
  {
    title: 'Due Diligence Partner',
    body: 'We assess technical risk for any startup you\u2019re considering.',
  },
  {
    title: 'White-Label Tech Team',
    body: 'We operate under your brand, providing seamless technical support to your cohorts.',
  },
]

const programTestimonials = [
  {
    quote:
      'Acaree\u2019s diligence caught architecture risks we would have missed. It changed how we evaluate technical founders.',
    name: 'R. Adeyemi',
    role: 'Managing Partner, Northbridge Seed Fund',
  },
  {
    quote:
      'Having a technical partner on call for the whole cohort raised our launch rate meaningfully.',
    name: 'T. Herrera',
    role: 'Accelerator Director, LaunchPad Global',
  },
  {
    quote:
      'They operate like an extension of our team — founder-friendly, fast, and genuinely senior.',
    name: 'A. Bennett',
    role: 'Program Lead, Meridian Corporate Incubator',
  },
]

export default function StartupProgramsPage() {
  return (
    <main>
      <PageHero
        label="Partner with Acaree"
        title="Your portfolio's technical safety net."
        subtitle="Startup programs trust us to evaluate, build, and strengthen the tech of their cohorts — so every investment has a fighting chance."
        ctaLabel="Get a fixed quote"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionLabel>The problem you face</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                You&apos;re betting on founders. Are you betting on their tech?
              </h2>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                You vet the team. You vet the market. You vet the traction. But how deeply do you
                vet the code?
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Fragile architecture, rushed MVPs, and inexperienced tech teams are silent portfolio
                killers. Startups collapse not because the market shifted — but because the product
                couldn&apos;t keep up.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                You need a technical partner who can spot the red flags before you write the cheque —
                and fix them before it&apos;s too late.
              </p>
            </div>
            <div className="flex flex-col justify-center divide-y divide-border border-y border-border">
              {reasons.map((reason) => (
                <div key={reason} className="flex items-start gap-3 py-4 text-[15px]">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-card py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>How we help programs</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Three core offerings for your cohorts.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {offerings.map((offering) => (
              <div key={offering.title} className="border-t border-border pt-6">
                <offering.icon className="size-5 text-accent" strokeWidth={1.75} />
                <h3 className="mt-5 font-display text-2xl font-medium tracking-tight">{offering.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{offering.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>Partner models</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Flexible partnerships. Maximum impact.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {models.map((model, i) => (
              <div key={model.title} className="border-t-2 border-foreground pt-5">
                <span className="font-display text-sm font-medium text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">{model.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{model.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Case Study Highlight Section — Added Above Testimonials */}
      <section className="border-t border-border/60 bg-card/30 py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <SectionLabel>Case Study</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                See our due diligence in action.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                We helped TGO audit 13 startups, saved over $225,000 in potential losses, and rebuilt 7 of them from the ground up.
              </p>
            </div>

            <Link
              href="/case-studies/tgo"
              className="group mt-10 block overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/40 sm:p-8"
            >
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                    <FileSearch className="size-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-2xl font-medium tracking-tight">
                        TGO Technical Audit
                      </h3>
                      <span className="inline-flex items-center rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
                        $225K+ Saved
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Uncovered critical red flags: agency dependency, vendor lock-in, unsustainable AI costs, and compliance gaps.
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-foreground group-hover:text-accent">
                  Read the full story
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>

              {/* Quick stats */}
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border pt-6">
                {[
                  { value: '13', label: 'Startups Audited' },
                  { value: '7', label: 'Rebuilt' },
                  { value: '$225K+', label: 'Investor Capital Saved' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <dt className="font-display text-2xl font-medium text-accent sm:text-3xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-0.5 text-xs text-muted-foreground">{stat.label}</dd>
                  </div>
                ))}
              </div>
            </Link>
          </div>
        </Container>
      </section>

      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Startup Programs', path: '/startup-programs' },
        ])}
      />

      <GuidesLinks
        slugs={[
          'how-to-check-the-tech-of-your-portfolio',
          'what-technical-due-diligence-checks',
          'how-much-does-an-mvp-cost',
        ]}
        label="Guides from our blog"
        title="Check the tech before you write the cheque."
      />

      <Testimonials
        label="Testimonials"
        title="Why programs choose Acaree."
        items={programTestimonials}
      />

      <CtaBand
        title="Let's strengthen your portfolio together."
        body="Book a 30-minute call to discuss how Acaree can support your program and your founders."
        ctaLabel="Get a fixed quote"
      />
    </main>
  )
}
