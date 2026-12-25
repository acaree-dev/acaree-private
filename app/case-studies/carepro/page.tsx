import { Container, SectionLabel } from '@/components/section'
import { CtaBand } from '@/components/cta-band'
import {
  Rocket,
  Users,
  Stethoscope,
  Clock,
  ShieldCheck,
  TrendingUp,
  Code2,
  CheckCircle2,
} from 'lucide-react'
import type { Metadata } from 'next'
import { StructuredData } from '@/components/structured-data'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Carepro Case Study: Telehealth MVP in 60 Days — Acaree',
  description:
    'How Acaree built a telehealth platform for a clinician founder, launched V1 in 60 days, and served 32,000+ patients with zero downtime during upgrades.',
  path: '/case-studies/carepro',
})

export default function CareproCaseStudy() {
  return (
    <main>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
          { name: 'Carepro Telehealth MVP', path: '/case-studies/carepro' },
        ])}
      />
      <section className="relative overflow-hidden border-b border-border">
        <Container className="py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <SectionLabel>Case Study</SectionLabel>
            <h1 className="mt-6 text-balance font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              Carepro — From pandemic urgency to 32,000+ patients served
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              How we built a telehealth platform connecting doctors and patients in 60 days, then
              kept improving it in the background without interrupting a single user.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { value: '60 days', label: 'MVP V1 launched' },
                { value: '32K+', label: 'Patients served' },
                { value: '0', label: 'Downtime during upgrades' },
                { value: '1', label: 'Dedicated embedded team' },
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
              A platform had to exist yesterday.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Carepro needed a way to connect doctors with patients at the height of the
                pandemic. The window was small: patients could not travel, clinics were
                overwhelmed, and every week of delay meant care that did not happen.
              </p>
              <p>
                The product had to work for two very different users — doctors who needed a
                simple, reliable workflow, and patients who needed a near-zero learning curve.
                There was no time for a long specification phase or a bloated feature list.
              </p>
              <p>
                The founder, a clinician, had the domain expertise but no engineering team.
                They needed a technical partner who could turn a clinical workflow into a
                shippable product in weeks, not quarters.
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
              Ship the core. Improve everything else in the background.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Stethoscope,
                label: 'Clinical-first scoping',
                desc: 'We mapped the doctor–patient journey with the founder and cut everything that was not essential to a first safe consultation.',
              },
              {
                icon: Code2,
                label: 'Lean full-stack build',
                desc: 'Web app, API, and database built together by one embedded team, so design and engineering never drifted apart.',
              },
              {
                icon: Rocket,
                label: 'Launch in 60 days',
                desc: 'MVP V1 went live with booking, video consultation, and records — then kept shipping weekly without taking the product offline.',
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
              A product that earned trust from both sides of the screen.
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'Doctor and patient onboarding with minimal friction',
                'Appointment booking and scheduling',
                'Secure video consultations',
                'Patient records and consultation notes',
                'Notifications and reminders',
                'Admin tools for the clinic team',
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
              From zero to a platform people relied on.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-accent">
                  <Users className="size-6" />
                  <span>32,000+ patients served across the platform's lifetime</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Patients and doctors adopted the product because it was simple, fast, and
                  reliable — not because they were forced to learn it.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-primary">
                  <Clock className="size-6" />
                  <span>MVP V1 live in 60 days, with zero downtime during later upgrades</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  We shipped improvements in the background, so existing users never had their
                  care interrupted while the product grew.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-accent">
                  <TrendingUp className="size-6" />
                  <span>A foundation the founder could keep building on</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Clean, maintainable code meant the product could evolve with new features and
                  a growing user base instead of needing a rewrite.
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
              We treated the founder's clinical knowledge as the product spec and our
              engineering as the execution. By scoping to the core journey, shipping fast, and
              iterating without downtime, Carepro went from an urgent idea to a platform
              trusted by tens of thousands of users.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Ready to ship your MVP in weeks?"
        body="Tell us about your product, your timeline, and your budget. We'll get you from idea to launch the right way."
        ctaLabel="Get a fixed quote"
        ctaHref="/contact"
      />
    </main>
  )
}
