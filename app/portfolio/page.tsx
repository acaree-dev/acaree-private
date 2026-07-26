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
    name: 'Carepro',
    industry: 'HealthTech',
    built: 'Full-stack build + fractional CTO',
    outcome: 'Served 32K+ users',
    quote: 'Their grasp of the product and speed were impeccable, even during peak pandemic.',
  },
  {
    name: 'PracticeFlow',
    industry: 'HealthTech',
    built: 'Full-stack build, HIPAA-ready backend',
    outcome: 'MVP launched in 16 weeks to 800+ users',
    quote: 'Acaree understood compliance and velocity — a rare combination.',
  },
  {
    name: 'StockUp',
    industry: 'B2B SaaS',
    built: 'Architecture scaling',
    outcome: 'Series A technical due diligence passed',
    quote: 'They hardened our product without breaking a single release.',
  },
  {
    name: 'PMM Property Management',
    industry: 'PropTech',
    built: 'Full-stack build + fractional CTO',
    outcome: 'Secured a contract with the local government',
    quote: 'Excellent work despite first time venturing into PropTech',
  },
  {
    name: 'Akture',
    industry: 'SportsTech',
    built: 'Full-stack build',
    outcome: 'Scaling successfully 3 years in',
    quote: '-',
  },
  {
    name: 'Stealth',
    industry: 'EdTech',
    built: 'Full-stack build + fractional CTO',
    outcome: 'Coming soon',
    quote: '-',
  },
]

const stats = [
  { value: '10+', label: 'Startups launched' },
  { value: '50+', label: 'Startups assessed' },
  { value: '$5M+', label: 'In client funding raised' },
  { value: '98%', label: 'Client retention rate' },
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
            Carepro
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                heading: 'Challenge',
                body: 'Urgent need of a platform to connect doctors with patients with minimal learning curve during peak pandemic',
              },
              {
                heading: 'Solution',
                body: 'We built a V1 MVP, launched and kept improving in the background without interrupting users.',
              },
              {
                heading: 'Result',
                body: 'MVP V1 launched within 60 days, serving 32K+ users across its lifetime',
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
            fast, thought long-term, and got us an even better product than we anticipated.”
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
