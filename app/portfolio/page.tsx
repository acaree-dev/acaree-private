import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Container, SectionLabel } from '@/components/section'

export const metadata: Metadata = {
  title: 'Our Work — Acaree Portfolio',
  description:
    'Startups we\u2019ve built, scaled, and supported. From MVP to market — here\u2019s what we\u2019ve helped founders achieve.',
}

const projects = [
  {
    name: 'Ledgerline',
    industry: 'Fintech',
    built: 'Full-stack MVP + fractional CTO',
    outcome: 'Raised $500K pre-seed',
    quote: 'They took us from a Figma file to a funded product in eight weeks.',
  },
  {
    name: 'Caretrace',
    industry: 'HealthTech',
    built: 'Web + mobile app, HIPAA-ready backend',
    outcome: 'Launched in 6 weeks, 200+ users month one',
    quote: 'Acaree understood compliance and velocity — a rare combination.',
  },
  {
    name: 'Stackwise',
    industry: 'B2B SaaS',
    built: 'Architecture rebuild + scaling',
    outcome: 'Series A technical due diligence passed',
    quote: 'They hardened our product without breaking a single release.',
  },
  {
    name: 'Fieldnote',
    industry: 'Climate Tech',
    built: 'MVP + data pipeline',
    outcome: 'Secured design partners and grant funding',
    quote: 'A senior team that shipped like founders, not contractors.',
  },
  {
    name: 'Rally',
    industry: 'Marketplace',
    built: 'Full product + team hiring',
    outcome: 'Handed over to in-house team smoothly',
    quote: 'The transition to our own engineers was seamless.',
  },
  {
    name: 'Northloop',
    industry: 'Logistics',
    built: 'API platform + integrations',
    outcome: 'Scaled to 10x order volume',
    quote: 'Our infrastructure finally kept pace with growth.',
  },
]

const stats = [
  { value: '40+', label: 'Startups launched' },
  { value: '55', label: 'MVPs built' },
  { value: '$25M+', label: 'In client funding raised' },
  { value: '95%', label: 'Client retention rate' },
]

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        label="Our work"
        title="Startups we've built, scaled, and supported."
        subtitle="From MVP to market — here's what we've helped founders achieve."
        ctaLabel="Start your build"
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.name}
                className="flex flex-col rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold">{project.name}</h2>
                  <span className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs text-muted-foreground">
                    {project.industry}
                  </span>
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                      What we built
                    </dt>
                    <dd className="mt-1 text-foreground">{project.built}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                      Key outcome
                    </dt>
                    <dd className="mt-1 font-medium text-accent">{project.outcome}</dd>
                  </div>
                </dl>
                <blockquote className="mt-6 border-t border-border pt-4 text-sm italic leading-relaxed text-muted-foreground">
                  “{project.quote}”
                </blockquote>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-card py-20 sm:py-28">
        <Container>
          <SectionLabel>Case study</SectionLabel>
          <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Ledgerline
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                heading: 'Challenge',
                body: 'Non-technical founder needed an MVP to pitch investors within 8 weeks.',
              },
              {
                heading: 'Solution',
                body: 'We built a full-stack MVP, provided fractional CTO guidance, and helped them prepare an investor-ready technical narrative.',
              },
              {
                heading: 'Result',
                body: 'Launched in 6 weeks, acquired 200+ users in month one, and raised a $500K pre-seed round.',
              },
            ].map((block) => (
              <div key={block.heading} className="rounded-2xl border border-border bg-background p-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  {block.heading}
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{block.body}</p>
              </div>
            ))}
          </div>
          <blockquote className="mt-8 max-w-3xl text-pretty text-lg font-medium leading-relaxed text-foreground">
            “Acaree was the technical co-founder we couldn&apos;t find anywhere else. They built
            fast, thought long-term, and got us funded.”
          </blockquote>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>By the numbers</SectionLabel>
            <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Outcomes, not vanity metrics.
            </h2>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-card p-7 text-center"
              >
                <dt className="font-display text-4xl font-semibold text-accent">{stat.value}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <CtaBand title="Want to be our next success story?" ctaLabel="Start your build" />
    </main>
  )
}
