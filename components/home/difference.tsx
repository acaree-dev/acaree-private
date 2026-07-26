import { Code2, Gauge, Handshake } from 'lucide-react'
import { Container, SectionLabel } from '@/components/section'

const pillars = [
  {
    icon: Code2,
    title: 'We build like we\u2019re in it with you',
    body: 'We don\u2019t hand off specs and disappear. We\u2019re in your Slack, on your calls, and deep in your code. From architecture to deployment, we own the outcome — not just the ticket.',
  },
  {
    icon: Gauge,
    title: 'We ship at startup speed',
    body: 'Weekly releases, not quarterly milestones. We move at the pace your investors and users expect — because we\u2019ve been there.',
  },
  {
    icon: Handshake,
    title: 'We align our incentives with yours',
    body: 'Equity. Hybrid. Rev-share. We structure partnerships that make your success our success. No burn-and-churn. No \u201cwe\u2019ll check with the team.\u201d',
  },
]

export function Difference() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <SectionLabel>The Acaree difference</SectionLabel>
          <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Not an agency. Not a freelancer. Your embedded tech team.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <pillar.icon className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
