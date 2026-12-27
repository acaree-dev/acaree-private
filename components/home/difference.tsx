import { Code2, Gauge, Handshake } from 'lucide-react'
import { Container, SectionLabel } from '@/components/section'

const pillars = [
  {
    icon: Code2,
    title: 'We build like we’re in it with you',
    body: 'We don’t hand off specs and disappear. We’re in your Slack, on your calls, and deep in your code. From the first design decision to launch, we own the outcome — not just the ticket.',
  },
  {
    icon: Gauge,
    title: 'We ship at startup speed',
    body: 'A shared tracker you can open any time, and working demos as the build moves on — not quarterly milestones. We move at the pace your investors and users expect — because we’ve been there.',
  },
  {
    icon: Handshake,
    title: 'We align our incentives with yours',
    body: 'Equity or hybrid. We can take part of the payment in shares, or mix cash and shares — only if both sides agree. We structure partnerships that make your success our success. No burn-and-churn. No “we’ll check with the team.”',
  },
]

export function Difference() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <SectionLabel>The Acaree difference</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
            One senior team. Completely on your side.
          </h2>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="border-t border-border pt-6">
              <pillar.icon className="size-5 text-accent" strokeWidth={1.75} />
              <h3 className="mt-6 font-display text-2xl font-medium leading-snug tracking-tight">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{pillar.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
