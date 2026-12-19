import { Container, SectionLabel } from '@/components/section'
import { CtaBand } from '@/components/cta-band'
import {
  ShieldCheck,
  Lock,
  Code2,
  Users,
  Clock,
  CheckCircle2,
  TrendingUp,
  Rocket,
} from 'lucide-react'
import type { Metadata } from 'next'
import { StructuredData } from '@/components/structured-data'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'PracticeFlow Case Study: HIPAA-Ready MVP in 16 Weeks — Acaree',
  description:
    'How Acaree built a HIPAA-ready health platform for clinics in 16 weeks, launched to 800+ users, and avoided all compliance rework.',
  path: '/case-studies/practiceflow',
})

export default function PracticeFlowCaseStudy() {
  return (
    <main>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
          { name: 'PracticeFlow HIPAA MVP', path: '/case-studies/practiceflow' },
        ])}
      />
      <section className="relative overflow-hidden border-b border-border">
        <Container className="py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <SectionLabel>Case Study</SectionLabel>
            <h1 className="mt-6 text-balance font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              PracticeFlow — HIPAA-ready MVP in 16 weeks
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              How we built a compliant, full-stack health platform that launched to 800+ users
              without cutting corners on security or velocity.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { value: '16 weeks', label: 'MVP launched' },
                { value: '800+', label: 'Users at launch' },
                { value: 'HIPAA', label: 'Compliant backend' },
                { value: '0', label: 'Compliance rework' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card/50 p-4 text-center"
                >
                  <dt className="font-display text-2xl font-semibold text-accent sm:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionLabel>The Challenge</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Compliance and speed are usually enemies.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                PracticeFlow is a health platform that had to handle protected health
                information from day one. That meant HIPAA-ready data handling, audit trails,
                and secure access controls — not as a later retrofit, but as part of the
                initial build.
              </p>
              <p>
                The founders were non-technical. They had a clear clinical workflow and
                early demand, but no engineering team and no time to learn compliance the hard
                way. They needed senior technical leadership that understood both regulation
                and startup velocity.
              </p>
              <p>
                The risk was real: a non-compliant launch could mean legal exposure, and a
                slow launch could mean losing the market window. They needed a partner who
                could deliver both.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-card/30 py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>Our Approach</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Design compliance in from the first commit.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                label: 'Compliance-first architecture',
                desc: 'We designed data flows, access controls, and audit logging to HIPAA standards before writing feature code.',
              },
              {
                icon: Code2,
                label: 'Full-stack build',
                desc: 'Frontend, backend, and database delivered by one embedded team, keeping security consistent across the stack.',
              },
              {
                icon: Users,
                label: 'Fractional CTO guidance',
                desc: 'We acted as the technical lead — making architecture decisions, reviewing trade-offs, and keeping the build on track.',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center"
              >
                <span className="mb-3 inline-flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <item.icon className="size-5" />
                </span>
                <h3 className="text-sm font-semibold">{item.label}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionLabel>What we built</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              A platform that passed review on the first try.
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'Secure patient and provider onboarding',
                'Appointment scheduling and reminders',
                'Encrypted clinical data storage',
                'Role-based access controls',
                'Audit logging for compliance',
                'Admin dashboard for clinic operations',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card px-5 py-4 text-sm"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-card/50 py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionLabel>Measurable Impact</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Compliance and velocity, together.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-accent">
                  <Clock className="size-6" />
                  <span>MVP launched in 16 weeks</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  From kickoff to a live, usable product — without cutting the compliance
                  work that mattered.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-primary">
                  <Users className="size-6" />
                  <span>800+ users at launch</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Providers and patients adopted the platform because it was simple to use
                  and trustworthy with their data.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-accent">
                  <Lock className="size-6" />
                  <span>Zero compliance rework after launch</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Getting security and audit logging right from the first commit meant no
                  expensive retrofit later.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card/40 p-8 text-center sm:p-12">
            <ShieldCheck className="mx-auto size-10 text-muted-foreground" />
            <h3 className="mt-4 font-display text-xl font-semibold">Why it worked</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We treated compliance as a design constraint, not a checklist. By embedding
              security and audit logging into the architecture from the start, PracticeFlow
              launched fast and stayed compliant — proving that regulated products do not
              have to move slowly.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Building a regulated product?"
        body="We build HIPAA-ready and security-conscious platforms without slowing you down. Let's talk about your build."
        ctaLabel="Get a fixed quote"
        ctaHref="/contact"
      />
    </main>
  )
}
