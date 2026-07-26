import { Container, SectionLabel } from '@/components/section'

const pains = [
  'Fragile architecture that buckles under real users',
  'Overpriced agencies that bill and disappear',
  'A solo CTO who can\u2019t ship fast enough',
  'A team that doesn\u2019t understand startup velocity',
]

export function Problem() {
  return (
    <section className="border-y border-border/60 bg-card py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionLabel>The problem</SectionLabel>
            <h2 className="mt-6 text-balance font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Most startups fail. But not because the idea was wrong.
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              The stats are brutal — 9 out of 10 startups don&apos;t make it. And often, the culprit
              isn&apos;t the market, the product, or the pitch. It&apos;s the tech.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Founders waste months and millions on the wrong technical partners. We&apos;re here to
              change that.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-4">
            <div className="rounded-2xl border border-border bg-secondary/30 p-6">
              <p className="font-display text-5xl font-semibold text-accent">90%</p>
              <p className="mt-2 text-sm text-muted-foreground">
                of startups fail — and the wrong technical foundation is one of the quietest killers.
              </p>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border">
              {pains.map((pain) => (
                <li
                  key={pain}
                  className="flex items-start gap-3 bg-card px-5 py-4 text-sm text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  {pain}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
