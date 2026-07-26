import type { Metadata } from 'next'
import { Rocket, Compass, TrendingUp, Users } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Container, SectionLabel } from '@/components/section'

export const metadata: Metadata = {
  title: 'What We Build — Acaree Services',
  description:
    'Full-stack technical partnership from zero to scale: MVP development, fractional CTO, scaling & product evolution, and tech team hiring.',
}

const services = [
  {
    icon: Rocket,
    tag: 'Service 01',
    title: 'MVP Development',
    headline: 'From idea to launch — fast.',
    body: 'You have a vision. We have the engineering team to bring it to life. We build lean, production-ready MVPs that let you validate your market, attract early users, and secure funding — without wasting time or money on features you don\u2019t need.',
    points: [
      'A shippable, scalable MVP in weeks, not months',
      'Clean, maintainable code',
      'Full-stack development (web, mobile, API, backend)',
      'Strategic input on what to build (and what to skip)',
    ],
  },
  {
    icon: Compass,
    tag: 'Service 02',
    title: 'Fractional CTO',
    headline: 'CTO-level leadership — without the full-time cost.',
    body: 'You don\u2019t need a full-time CTO yet. But you do need technical strategy, architecture decisions, team oversight, and investor-ready tech narratives. We provide all of it — on a fractional basis that fits your budget.',
    points: [
      'Technology roadmap and architecture design',
      'Technical due diligence for investors',
      'Team hiring and management support',
      'Vendor selection and oversight',
      'Ongoing strategic guidance',
    ],
  },
  {
    icon: TrendingUp,
    tag: 'Service 03',
    title: 'Scaling & Product Evolution',
    headline: 'Your product is live. Now what?',
    body: 'Launch is just the beginning. We help you scale your architecture, optimise performance, add features, and prepare for growth — without breaking what\u2019s already working.',
    points: [
      'Architecture audits and optimisation',
      'Feature development and iteration',
      'Performance and security hardening',
      'Preparation for Series A technical due diligence',
    ],
  },
  {
    icon: Users,
    tag: 'Service 04',
    title: 'Tech Team Hiring & Transition',
    headline: 'Build your own team — with our help.',
    body: 'When the time is right to bring engineering in-house, we don\u2019t disappear. We help you define roles, screen candidates, and onboard your new team — then hand over the reins seamlessly.',
    points: [
      'Job descriptions and role definitions',
      'Candidate screening and technical interviewing',
      'Onboarding and knowledge transfer',
      'Ongoing advisory as your team grows',
    ],
  },
]

const process = [
  { step: '01', title: 'Discovery', body: 'We learn your product, your market, and your goals.' },
  { step: '02', title: 'Build', body: 'We design, develop, and deploy — with weekly updates.' },
  {
    step: '03',
    title: 'Launch',
    body: 'We support your go-to-market and handle post-launch fixes.',
  },
  {
    step: '04',
    title: 'Scale',
    body: 'We grow with you — adding features, scaling infra, or hiring your team.',
  },
]

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        label="Our services"
        title="Full-stack technical partnership, from zero to scale."
        subtitle="We don't just write code. We build the technical foundation that lets your startup survive, thrive, and scale."
        ctaLabel="Tell us about your product"
      />

      <section className="py-20 sm:py-28">
        <Container className="flex flex-col gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="grid gap-8 rounded-3xl border border-border bg-card p-8 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <service.icon className="size-5" />
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    {service.tag}
                  </span>
                </div>
                <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-2 text-lg font-medium text-accent">{service.headline}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{service.body}</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-6 sm:p-7">
                <p className="text-sm font-semibold text-foreground">What you get</p>
                <ul className="mt-4 space-y-3">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="border-y border-border/60 bg-card py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>How we work</SectionLabel>
            <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              One partnership. One team. One mission.
            </h2>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <li key={item.step} className="rounded-2xl border border-border bg-background p-6">
                <span className="font-display text-3xl font-semibold text-accent">{item.step}</span>
                <h3 className="mt-4 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="rounded-3xl border border-border bg-secondary/30 p-8 sm:p-12">
            <SectionLabel>Pricing philosophy</SectionLabel>
            <h2 className="mt-6 max-w-2xl text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Transparent. Fair. Aligned.
            </h2>
            <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
              We don&apos;t charge like a Series A agency. We structure partnerships that work for
              early-stage startups — fixed-price, monthly retainers, equity, or hybrid models. You
              get senior engineering without the overhead.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {['Fixed-price', 'Monthly retainer', 'Equity', 'Hybrid'].map((model) => (
                <span
                  key={model}
                  className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground"
                >
                  {model}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBand title="Ready to build?" ctaLabel="Tell us about your product" />
    </main>
  )
}
