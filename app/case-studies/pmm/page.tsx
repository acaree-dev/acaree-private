import { Container, SectionLabel } from '@/components/section'
import { CtaBand } from '@/components/cta-band'
import { Building2, CheckCircle2, Handshake, Rocket, ShieldCheck, Users } from 'lucide-react'
import type { Metadata } from 'next'
import { StructuredData } from '@/components/structured-data'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'PMM Case Study: PropTech MVP & Government Contract — Acaree',
  description:
    'How Acaree built a property management platform for a first-time PropTech founder, acted as fractional CTO, and helped win a local government contract.',
  path: '/case-studies/pmm',
})

export default function PmmCaseStudy() {
  return (
    <main>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
          { name: 'PMM PropTech Case Study', path: '/case-studies/pmm' },
        ])}
      />
      <section className="relative overflow-hidden border-b border-border">
        <Container className="py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <SectionLabel>Case Study</SectionLabel>
            <h1 className="mt-6 text-balance font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              PMM — A local government contract, with no in-house tech team
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              How we built a property management platform for a founder new to PropTech — and
              guided the tech as fractional CTO from the first idea to a public contract.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              In plain words: a fractional CTO is a senior tech leader who works with you part-time,
              without a full-time salary.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { value: '1', label: 'Government contract won' },
                { value: '2-in-1', label: 'Build + fractional CTO' },
                { value: '0', label: 'In-house engineers needed' },
                { value: 'End-to-end', label: 'Product ownership' },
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
              A strong idea in a new industry, with no tech team.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                PMM Property Management needed a platform to run property operations for landlords
                and tenants. The founder knew the property business well, but had no engineering
                team and no tech background.
              </p>
              <p>
                It was the founder&apos;s first time building a product, and it was our first time
                in PropTech. That meant learning the industry fast and turning it into the right
                product decisions.
              </p>
              <p>
                The goal was bigger than a working app. PMM wanted to win a local government
                contract, which meant the product had to be reliable, secure, and ready for serious
                review.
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
              Build the product. Guide the decisions. Win the contract.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Building2,
                label: 'Learn the domain first',
                desc: 'We mapped how property managers actually work, so the product matched real daily tasks instead of guesses.',
              },
              {
                icon: Rocket,
                label: 'Build end to end',
                desc: 'One embedded team built the platform from the first version to a product ready for real users.',
              },
              {
                icon: Handshake,
                label: 'Act as fractional CTO',
                desc: 'We made the tech decisions with the founder, kept the scope tight, and prepared the product for the contract review.',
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
              A platform that could win a public contract.
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                'A full property management platform',
                'Simple tools for landlords and tenants',
                'Secure accounts and clear permissions',
                'A reliable base for real daily use',
                'Documentation the team could hand over',
                'Ongoing tech guidance for the founder',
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
              From first product to public contract.
            </h2>
            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-accent">
                  <Users className="size-6" />
                  <span>Secured a contract with the local government</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  A founder with no in-house tech team won a serious public contract, on the
                  strength of a product they could trust.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-primary">
                  <ShieldCheck className="size-6" />
                  <span>Two needs covered by one partner</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Instead of hiring an agency for the build and a CTO for the strategy, PMM had one
                  senior team doing both.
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
              Building a product in a new industry takes more than code. We learned the business
              with the founder, kept the scope tight, and built a product that stood up to a public
              contract review.
            </p>
          </div>
        </Container>
      </section>

      <CtaBand
        title="New to building a product?"
        body="You bring the industry knowledge. We bring the senior tech team and one fixed quote."
        ctaLabel="Get a fixed quote"
        ctaHref="/contact"
      />
    </main>
  )
}
