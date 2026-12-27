import type { Metadata } from 'next'
import {
  Code2,
  Handshake,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { Proof } from '@/components/proof'
import { CtaLink } from '@/components/cta-link'
import { Container, SectionLabel } from '@/components/section'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'About Acaree — Fractional CTO & MVP Team for Startups',
  description:
    'A senior tech team with more than 5 years of building startups from the ground up. We act as your fractional CTO and full-stack engineering team for early-stage founders and startup programs.',
  path: '/company',
})

const beliefs = [
  {
    icon: Code2,
    title: 'Build it to last from day one',
    body: 'We do not build throwaway versions. What we ship on day one is the base you grow on for years.',
  },
  {
    icon: UserCheck,
    title: 'One team, fully embedded',
    body: 'We work inside your repo, your tools, and your calls. You talk to the people doing the work.',
  },
  {
    icon: MessagesSquare,
    title: 'Plain words, not jargon',
    body: 'If a technical point matters to your business, we explain it so you can make the call with confidence.',
  },
  {
    icon: ShieldCheck,
    title: 'You own everything',
    body: 'The code, the accounts, and the data are yours from day one. We work to make you independent, not dependent.',
  },
]

const quickFacts = [
  { value: '5+ years', label: 'Building startups from the ground up' },
  { value: '10+', label: 'Startups launched' },
  { value: '50+', label: 'Startups assessed' },
  { value: '5', label: 'Industries served' },
]

export default function CompanyPage() {
  return (
    <main>
      <PageHero
        label="About Acaree"
        title="A senior tech team that has done this before."
        subtitle="We have spent more than 5 years building startups from the ground up — as founders' technical partners, fractional CTOs, and the engineering team behind the product."
        ctaLabel="Get a fixed quote"
      />

      {/* Story */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionLabel>Our story</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                Good founders kept getting bad tech deals.
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  We have worked with founders at every early stage: from a first idea on a
                  whiteboard to a live product serving tens of thousands of users. Along the way we
                  saw the same story again and again.
                </p>
                <p>
                  A founder with a strong idea pays too much for too little. Changes get lost. The
                  quote grows. The product launches late, or not at all. And the founder is left
                  with code they do not own and cannot trust.
                </p>
                <p>
                  Acaree exists to be the partner we wish every founder had. One senior team, one
                  fixed quote, and a product built to last — with plain answers at every step.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center divide-y divide-border border-y border-border">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center gap-5 py-4"
                >
                  <span className="w-28 shrink-0 font-display text-2xl font-medium text-accent">
                    {fact.value}
                  </span>
                  <span className="text-sm text-muted-foreground">{fact.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* What we believe */}
      <section className="border-y border-border/60 bg-card py-20 sm:py-28">
        <Container>
          <div className="max-w-2xl">
            <SectionLabel>What we believe</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Four rules we do not break.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {beliefs.map((belief) => (
              <div
                key={belief.title}
                className="flex items-start gap-4 border-t border-border pt-6"
              >
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                  <belief.icon className="size-4" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium tracking-tight">{belief.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {belief.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* The team */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <SectionLabel>The team</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                Senior people on your product. Not a hand-off to juniors.
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                <p>
                  Acaree is a small team of senior engineers and technical leads. We have built
                  products in health, sports, education, and B2B software. We have also
                  reviewed the tech of more than 50 startups — which taught us exactly what breaks
                  and why.
                </p>
                <p>
                  We stay small on purpose. The people you meet on the first call are the people who
                  work on your product. No sales team, no account managers, no juniors learning on
                  your budget.
                </p>
                <p>
                  And because we have stood where you stand — building products with limited time
                  and money — we make decisions the way a founder would, not the way a big agency
                  would.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <CtaLink href="/services">See what we do</CtaLink>
                <CtaLink href="/pricing" variant="secondary" showArrow={false}>
                  See starting prices
                </CtaLink>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {[
                {
                  icon: Sparkles,
                  title: 'Built by builders',
                  body: 'We have launched our own products and helped founders launch theirs. We know what a startup stage really feels like.',
                },
                {
                  icon: Handshake,
                  title: 'Partners, not vendors',
                  body: 'We stay after launch, tell you when something is not worth the money, and share the risk of the plan.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Honest by default',
                  body: 'If your idea is not ready, we say so. If a cheaper path works, we take it. Trust is the whole business.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 border-t border-border pt-6">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground">
                    <item.icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-tight">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Proof />

      <CtaBand
        title="Let's build something that lasts."
        body="Tell us what you are building. We reply within 24 hours and give you one fixed quote after a short call."
        ctaLabel="Get a fixed quote"
      />
    </main>
  )
}
