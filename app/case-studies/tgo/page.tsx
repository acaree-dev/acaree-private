import { Container, SectionLabel } from '@/components/section'
import { CtaBand } from '@/components/cta-band'
import { 
  ShieldCheck, 
  Code2, 
  Database, 
  Users, 
  AlertTriangle, 
  DollarSign, 
  Building2, 
  Server, 
  Lock, 
  Rocket,
  TrendingUp,
  FileCheck
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'
import { StructuredData } from '@/components/structured-data'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Technical Due Diligence Case Study: TGO — Acaree',
  description:
    'How Acaree audited 13 startups at TGO, found critical tech red flags, saved $225K+ in potential losses, and rebuilt 7 startups from the ground up.',
  path: '/case-studies/tgo',
})

export default function CaseStudyPage() {
  return (
    <main>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
          { name: 'TGO Technical Due Diligence', path: '/case-studies/tgo' },
        ])}
      />
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <Container className="py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <SectionLabel>Case Study</SectionLabel>
            <h1 className="mt-6 text-balance font-display text-5xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              Technical Due Diligence &amp; Portfolio Strengthening for TGO
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
              How we helped an accelerator uncover critical tech red flags, save over $225,000 in 
              potential losses, and rebuild 7 early-stage startups from the ground up.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              In plain words: technical due diligence is a check of a startup&apos;s code and tech team,
              made before an investor pays.
            </p>
            
            {/* Stats Grid */}
            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                { value: '13', label: 'Startups Audited' },
                { value: '$225K+', label: 'Investor Capital Saved' },
                { value: '7', label: 'Startups Rebuilt' },
                { value: '100%', label: 'Technical Visibility' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-border bg-card/50 p-4 text-center">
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

      {/* The Challenge */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionLabel>The Challenge</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Silent portfolio killers hide in the code.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                TGO, an accelerator program, was preparing investment decisions across a 
                cohort of 13 early-stage startups. While the team had thoroughly vetted founders, 
                markets, and traction, they lacked deep technical visibility into the startups' 
                codebases, architecture, and development practices.
              </p>
              <p>
                Fragile infrastructure, inexperienced dev teams, and security gaps can be 
                silent portfolio killers — startups often collapse not because the market shifted, 
                but because the product couldn't keep up.
              </p>
              <p>
                TGO needed a technical partner who could spot red flags <em>before</em> 
                investment decisions were finalized — and provide ongoing support to strengthen 
                portfolio companies post-investment.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Our Approach */}
      <section className="bg-card/30 py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>Our Approach</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Deep-dive technical audits across 5 dimensions.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {[
              { icon: Server, label: 'Tech Stack & Architecture', desc: 'Scalability, maintainability, and industry standards.' },
              { icon: Code2, label: 'Code Quality & Docs', desc: 'Onboarding readiness and engineering hygiene.' },
              { icon: Lock, label: 'Security & Compliance', desc: 'HIPAA/GDPR readiness and regulatory exposure.' },
              { icon: Users, label: 'Team Capability', desc: 'In-house vs. agency reliance and leadership.' },
              { icon: TrendingUp, label: 'Operational Risks', desc: 'Cost bottlenecks, vendor lock-in, and deployment.' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center">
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

      {/* Key Red Flags Uncovered */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel>Key Red Flags Uncovered</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              What we found before the deals closed.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Building2,
                title: 'Over-Reliance on Agencies',
                desc: 'Several startups had zero in-house engineers. One health-tech firm was giving a third-party agency access to HIPAA-protected data without proper controls — a serious legal exposure.'
              },
              {
                icon: AlertTriangle,
                title: 'No-Code & Vendor Lock-In',
                desc: 'One startup was built on an unstable low-code platform (Noodl), making it unscalable and impossible to onboard devs. Another relied on AI-code builders (Base44), creating a cloneable codebase and severe vendor dependency.'
              },
              {
                icon: Server,
                title: 'Disorganized Infrastructure',
                desc: 'Multiple startups lacked deployment strategies and weren\'t built to universal startup standards. One founder admitted that certain app components were "not to a good standard."'
              },
              {
                icon: DollarSign,
                title: 'Unsustainable AI Costs',
                desc: 'High-accuracy models came with staggering operational costs (e.g., $200/day) and frequent retraining needs, threatening long-term scalability.'
              },
              {
                icon: ShieldCheck,
                title: 'Compliance Gaps',
                desc: 'Startups in health and fintech lacked HIPAA/GDPR frameworks, exposing them to legal risks and potential fines.'
              },
              {
                icon: Users,
                title: 'Unreliable Dev Teams',
                desc: 'Core app functionalities were broken, user flows were unresponsive, and CTO leadership was missing — all symptoms of insufficient technical oversight.'
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-destructive/15 text-destructive">
                    <item.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* The Impact */}
      <section className="relative overflow-hidden bg-card/50 py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionLabel>Measurable Impact</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              From red flags to resilient portfolios.
            </h2>
            
            <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
              <p>
                TGO gained full technical visibility into their entire cohort before making 
                investment decisions — turning technical risk from an unknown variable into a measurable, 
                manageable factor.
              </p>
              
              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-accent">
                  <DollarSign className="size-6" />
                  <span>Saved upwards of $225,000 in potential wasted capital</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  By flagging unsustainable AI cost models, fragile architectures, and inefficient agency spend early, 
                  we helped TGO avoid investments that would have required immediate, costly rescues.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-6">
                <p className="flex items-center gap-3 font-display text-xl font-semibold text-primary">
                  <Rocket className="size-6" />
                  <span>Rebuilt &amp; strengthened 7 of the 13 startups</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  We helped founders transition off no-code platforms, establish in-house ownership of tech, 
                  implement security/compliance protocols, and provided fractional CTO-level guidance. 
                  Startups launched with stronger architecture, clearer documentation, and proper deployment 
                  strategies in place.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Our Role & Disclaimer */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card/40 p-8 text-center sm:p-12">
            <FileCheck className="mx-auto size-10 text-muted-foreground" />
            <h3 className="mt-4 font-display text-xl font-semibold">Our Role &amp; Disclaimer</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Acaree’s evaluations provide a comprehensive, objective overview of each startup&apos;s technical 
              health to inform better investment decisions. <br className="hidden sm:block" />
              <strong className="text-foreground">
                However, we do not hold a final vote in funding allocations — investment decisions remain 
                solely with the accelerator’s leadership and investment committee.
              </strong>
              <br />
              Our goal is to equip decision-makers with the technical clarity they need to back the right 
              founders with confidence.
            </p>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <CtaBand
        title="Ready to de-risk your portfolio?"
        body="Get full technical visibility into your cohort before you invest. Let's talk about how we can audit, strengthen, and scale your startups."
        ctaLabel="Get a fixed quote"
        ctaHref="/contact"
      />
    </main>
  )
}
