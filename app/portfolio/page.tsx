import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Quote } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Container, SectionLabel } from '@/components/section'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Portfolio: Startups We Built & Scaled — Acaree',
  description:
    'Startups we have built, scaled, and supported — from MVP to market. See what we built, what changed, and what the founders say about working with Acaree.',
  path: '/portfolio',
})

const featured = [
  {
    name: 'Carepro',
    industry: 'HealthTech',
    tagline: 'A telehealth platform that connects doctors and patients, built in 60 days at the height of the pandemic.',
    services: ['Full-stack build', 'Fractional CTO'],
    challenge:
      'Carepro needed a platform fast. Patients could not travel, clinics were overwhelmed, and the founder — a clinician — had no engineering team.',
    approach: [
      'Scoped to the core doctor–patient journey and cut everything else',
      'Built the web app, API, and database with one embedded team',
      'Launched V1 in 60 days, then shipped weekly without downtime',
    ],
    metrics: [
      { value: '60 days', label: 'MVP V1 launched' },
      { value: '32K+', label: 'Patients served' },
      { value: '0', label: 'Downtime during upgrades' },
    ],
    quote:
      'Acaree was the technical co-founder we could not find anywhere else. They built fast, thought long-term, and got us an even better product than we anticipated.',
    founder: 'Dr M. Ferdinands, Co-founder, Carepro',
    caseStudy: 'carepro',
  },
  {
    name: 'PracticeFlow',
    industry: 'HealthTech',
    tagline: 'A HIPAA-ready health platform built for clinics — launched in 16 weeks without cutting corners on security.',
    services: ['Full-stack build', 'Fractional CTO'],
    challenge:
      'PracticeFlow had to handle protected health information from day one. A slow launch meant losing the market. A non-compliant launch meant legal risk.',
    approach: [
      'Designed data flows, access controls, and audit logging before feature code',
      'Delivered the frontend, backend, and database as one embedded team',
      'Acted as technical lead on every key decision and trade-off',
    ],
    metrics: [
      { value: '16 weeks', label: 'MVP launched' },
      { value: '800+', label: 'Users at launch' },
      { value: '0', label: 'Compliance rework' },
    ],
    quote:
      'Acaree understood compliance and velocity — a rare combination. They made the hard calls early so we never had to rebuild.',
    founder: 'Dr M. Ferdinands, Co-founder, PracticeFlow',
    caseStudy: 'practiceflow',
  },
]

const projects = [
  {
    name: 'StockUp',
    industry: 'B2B SaaS',
    stage: 'Scaling',
    summary:
      'An inventory platform that needed a stronger base before its next funding round.',
    services: ['Scaling & product evolution'],
    whatWeDid: [
      'Reviewed the platform and found the weak points that would not survive growth',
      'Rebuilt those parts while releases kept going out',
      'Prepared the technical answers for the investor review',
    ],
    outcome: 'Passed Series A technical due diligence',
    outcomeDetail:
      'The investor review found no blocking issues. The product kept shipping the whole time — not a single release was broken.',
    quote: 'They hardened our product without breaking a single release.',
    founder: 'K. Kapoor, Co-founder & CTO, StockUp',
    caseStudy: 'stockup',
  },
  {
    name: 'PMM Property Management',
    industry: 'PropTech',
    stage: 'Launched',
    summary:
      'A property management platform for landlords and tenants, built by a team new to PropTech.',
    services: ['Full-stack build', 'Fractional CTO'],
    whatWeDid: [
      'Built the platform end to end from a first-time founder idea',
      'Guided the tech decisions as fractional CTO, from day one to launch',
      'Learned the property domain fast alongside the founder',
    ],
    outcome: 'Secured a contract with the local government',
    outcomeDetail:
      'The founder won a public contract with no in-house tech team — and with a new partner who had never built in PropTech before.',
    quote: 'Excellent work despite first time venturing into PropTech',
    founder: 'S. Smith, Owner and Director, PMM Property Management',
    caseStudy: 'pmm',
  },
  {
    name: 'Akture',
    industry: 'SportsTech',
    stage: 'Scaling',
    summary: 'A sports platform built from zero and still growing three years later.',
    services: ['Full-stack build', 'Ongoing support'],
    whatWeDid: [
      'Built the full product from the first version',
      'Stayed on for new features as the user base grew',
      'Kept the base stable so the product never needed a rebuild',
    ],
    outcome: 'Running and scaling 3 years in',
    outcomeDetail:
      'Most early products need a rewrite by year two. Akture did not — it kept growing on the first base we built.',
    quote: '',
    founder: '',
  },
  {
    name: 'Stealth',
    industry: 'EdTech',
    stage: 'In private build',
    summary: 'An education platform in private build. Details are under NDA.',
    services: ['Full-stack build', 'Fractional CTO'],
    whatWeDid: [
      'Full-stack build from a founder vision',
      'Fractional CTO support on key decisions',
      'Private access only — we share more on a call',
    ],
    outcome: 'Coming soon',
    outcomeDetail:
      'Still in private development. Ask us about it on a call and we can walk you through what is possible to share.',
    quote: '',
    founder: '',
  },
]

const stats = [
  { value: '10+', label: 'Startups launched', source: 'Our client portfolio' },
  { value: '50+', label: 'Startups assessed', source: 'Includes 13 in the TGO cohort' },
  { value: '$5M+', label: 'Raised by our clients', source: 'Reported by clients after launch' },
  { value: '94%', label: 'Client retention', source: 'Over the last 5 years' },
]

const industries = ['HealthTech', 'B2B SaaS', 'PropTech', 'SportsTech', 'EdTech']

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        label="Our work"
        title="Real products. Real outcomes. Proof you can read."
        subtitle="We have built, scaled, and supported startups in five industries. Below is what each founder needed, what we did, and what changed."
        ctaLabel="Get a fixed quote"
      />

      {/* Proof strip */}
      <section className="border-b border-border/60 bg-card py-16 sm:py-20">
        <Container>
          <dl className="grid grid-cols-2 border-t border-border lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-b border-border py-6 pr-6 sm:border-b-0 sm:border-l sm:pl-6 sm:first:border-l-0 sm:first:pl-0">
                <dt className="font-display text-4xl font-medium tracking-tight sm:text-5xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{stat.label}</dd>
                <dd className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Source: {stat.source}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Industries
            </span>
            {industries.map((industry) => (
              <span key={industry} className="text-sm text-foreground/80">
                {industry}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured case studies */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>Featured builds</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Two builds we tell founders about first.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {featured.map((project) => (
              <article
                key={project.name}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-3xl font-medium tracking-tight">{project.name}</h3>
                  <span className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
                    {project.industry}
                  </span>
                </div>
                <p className="mt-3 leading-relaxed text-muted-foreground">{project.tagline}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-border py-5">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <dt className="font-display text-2xl font-medium text-accent sm:text-3xl">
                        {metric.value}
                      </dt>
                      <dd className="mt-1 text-xs leading-snug text-muted-foreground">
                        {metric.label}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 space-y-4 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      The challenge
                    </p>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{project.challenge}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      What we did
                    </p>
                    <ul className="mt-2 space-y-2">
                      {project.approach.map((line) => (
                        <li key={line} className="flex items-start gap-2 text-foreground">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <figure className="mt-6 border-l-2 border-accent pl-5">
                  <blockquote className="font-display text-lg font-medium leading-snug text-foreground">
                    &ldquo;{project.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-xs font-medium text-muted-foreground">
                    — {project.founder}
                  </figcaption>
                </figure>

                <div className="mt-6">
                  <Link
                    href={`/case-studies/${project.caseStudy}`}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                  >
                    Read the full {project.name} case study
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* More projects */}
      <section className="border-y border-border/60 bg-card py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>More of our work</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Four more products, in four more industries.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Same approach each time: one senior team, one fixed quote, and a product built to
              last.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.name}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-medium tracking-tight">{project.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">
                      {project.industry}
                    </span>
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      {project.stage}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    What we did
                  </p>
                  <ul className="mt-3 space-y-2 text-sm">
                    {project.whatWeDid.map((line) => (
                      <li key={line} className="flex items-start gap-2 text-foreground">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-xl border border-border bg-background p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Outcome
                  </p>
                  <p className="mt-2 font-display text-xl font-medium text-accent">
                    {project.outcome}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.outcomeDetail}
                  </p>
                </div>

                {project.quote && (
                  <figure className="mt-6 border-l-2 border-primary/60 pl-4">
                    <blockquote className="text-sm italic leading-relaxed text-foreground">
                      &ldquo;{project.quote}&rdquo;
                    </blockquote>
                    {project.founder && (
                      <figcaption className="mt-2 text-xs font-medium text-muted-foreground">
                        — {project.founder}
                      </figcaption>
                    )}
                  </figure>
                )}

                <div className="mt-6 flex flex-wrap gap-2 pt-2">
                  {project.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                {project.caseStudy && (
                  <div className="mt-5">
                    <Link
                      href={`/case-studies/${project.caseStudy}`}
                      className="group inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent"
                    >
                      Read the full {project.name} case study
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Want to be our next success story?"
        body="Tell us what you are building. We reply within 24 hours and give you one fixed quote after a short call."
        ctaLabel="Get a fixed quote"
      />
    </main>
  )
}
