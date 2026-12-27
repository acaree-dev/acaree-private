import type { Metadata } from 'next'
import { Rocket, Compass, TrendingUp, Users, FileSearch } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { CtaLink } from '@/components/cta-link'
import { Container, SectionLabel } from '@/components/section'
import { StructuredData } from '@/components/structured-data'
import { GuidesLinks } from '@/components/guides-links'
import { breadcrumbJsonLd, pageMetadata, siteUrl } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'MVP Development, Fractional CTO & Technical Audits — Acaree',
  description:
    'Acaree builds MVPs for non-technical founders from $3,000 in 6–12 weeks, acts as your fractional CTO, scales your product, and runs technical audits.',
  path: '/services',
})

const services = [
  {
    icon: Rocket,
    tag: 'Service 01',
    title: 'MVP Development',
    headline: 'From idea to launch — fast.',
    body: 'You have a vision. We have the engineering team to bring it to life. We build lean, production-ready MVPs that let you validate your market, attract early users, and secure funding — without wasting time or money on features you don\u2019t need.',
    plain: 'MVP means the first working version of your product. We build it so real users can use it from day one, and so it can grow without a rebuild.',
    points: [
      'A shippable, scalable MVP in 6–12 weeks',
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
    plain: 'A fractional CTO is a senior tech leader who works with you part-time. Architecture means the plan for how the parts of your product fit together.',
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
    plain: 'Scaling means growing the product without breaking it. Performance means how fast the product loads and responds.',
    points: [
      'Architecture audits and optimisation',
      'Feature development and iteration',
      'Performance and security hardening',
      'Preparation for Series A technical due diligence',
    ],
  },
  {
    icon: FileSearch,
    tag: 'Service 04',
    title: 'Technical Audit',
    headline: 'Find the problems before they cost you.',
    body: 'For founders, investors, and programs who need a clear, honest answer about a product’s tech. We check the code, architecture, and security, then give you a report you can act on — with a price to fix each issue.',
    plain: 'A technical audit is a check of the code, the setup, and the security. You get a plain-language report, a list of risks in order of urgency, and a clear price to fix each issue.',
    points: [
      'Check the code, architecture, and security',
      'A plain-language report you can act on',
      'A list of risks, ordered by urgency',
      'A clear price to fix each issue',
      'A 60-minute call to go through the report',
    ],
  },
  {
    icon: Users,
    tag: 'Service 05',
    title: 'Tech Team Hiring & Transition',
    headline: 'Build your own team — with our help.',
    body: 'When the time is right to bring engineering in-house, we don\u2019t disappear. We help you define roles, screen candidates, and onboard your new team — then hand over the reins seamlessly.',
    plain: 'We help you find and hire your own engineers, then hand the work over to them cleanly.',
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
  { step: '02', title: 'Build', body: 'We design, develop, and deploy — and keep you updated in one shared tracker.' },
  {
    step: '03',
    title: 'Launch',
    body: 'We help you launch and handle post-launch fixes.',
  },
  {
    step: '04',
    title: 'Scale',
    body: 'We grow with you — adding features, scaling infra, or hiring your team.',
  },
]

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': services.map((service) => ({
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.body,
    url: `${siteUrl}/services`,
    provider: { '@id': `${siteUrl}/#organization` },
  })),
}

export default function ServicesPage() {
  return (
    <main>
      <StructuredData data={servicesJsonLd} />
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <PageHero
        label="Our services"
        title="Full-stack technical partnership, from zero to scale."
        subtitle="We don't just write code. We build the technical foundation that lets your startup survive, thrive, and scale."
        ctaLabel="Get a fixed quote"
      />

      <section className="py-20 sm:py-28">
        <Container className="flex flex-col gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="grid gap-8 rounded-2xl border border-border bg-card p-7 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14"
            >
              <div>
                <div className="flex items-center gap-3">
                  <service.icon className="size-5 text-accent" strokeWidth={1.75} />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    {service.tag}
                  </span>
                </div>
                <h2 className="mt-6 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-2 text-lg text-muted-foreground">{service.headline}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{service.body}</p>
                <p className="mt-4 border-l-2 border-border pl-4 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground">In plain words: </span>
                  {service.plain}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background p-6 sm:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">What you get</p>
                <ul className="mt-4 space-y-3">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent"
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
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
              One partnership. One team. One mission.
            </h2>
          </div>
          <ol className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <li key={item.step} className="border-t-2 border-foreground pt-5">
                <span className="font-display text-sm font-medium text-accent">{item.step}</span>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="rounded-2xl bg-[#14171c] p-8 text-[#f3efe6] sm:p-12">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9a9da4]">
              <span className="h-px w-5 bg-[#f3efe6]/40" aria-hidden="true" />
              Pricing philosophy
            </span>
            <h2 className="mt-5 max-w-2xl font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Transparent. Fair. Aligned.
            </h2>
            <p className="mt-6 max-w-3xl leading-relaxed text-[#c4c5c9]">
              We price for early-stage budgets. We structure partnerships that work for early-stage
              startups — fixed-price, monthly retainers, equity, or hybrid models. You get senior
              engineering without the overhead.
            </p>
            <p className="mt-3 max-w-3xl border-l-2 border-white/20 pl-4 text-sm leading-relaxed text-[#a8aab0]">
              In plain words: a retainer is a fixed monthly fee for a set number of days of work.
              Equity means we take part of the payment in shares, only if both sides agree.
            </p>
            <p className="mt-4 max-w-3xl leading-relaxed text-[#c4c5c9]">
              Our builds start at $3,000 for a scalable MVP. That price covers the MVP build only.
              Fractional CTO work is priced separately, paid monthly or partly in shares. We agree
              one fixed quote before we start — if we missed something, that is on us. You can also
              split the price into monthly payments over up to 12 months (terms and conditions
              apply).
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {['Fixed-price', 'Monthly retainer', 'Equity', 'Hybrid'].map((model) => (
                <span
                  key={model}
                  className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-[#f3efe6]"
                >
                  {model}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <CtaLink
                href="/pricing"
                variant="secondary"
                className="border-white/25 text-[#f3efe6] hover:border-white/60 hover:bg-white/10"
              >
                See starting prices
              </CtaLink>
            </div>
          </div>
        </Container>
      </section>

      <GuidesLinks
        slugs={[
          'how-much-does-an-mvp-cost',
          'how-long-does-it-take-to-build-an-mvp',
          '10-questions-to-ask-a-development-agency',
        ]}
        label="Guides from our blog"
        title="Plan your build with clear answers."
      />

      <CtaBand title="Ready to build?" ctaLabel="Get a fixed quote" />
    </main>
  )
}
