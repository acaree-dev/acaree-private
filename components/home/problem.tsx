import { Container, SectionLabel } from '@/components/section'

const pains = [
  'A fragile product base that breaks under real users',
  'Overpriced agencies that bill and disappear',
  'A solo CTO who can’t ship fast enough',
  'A team that doesn’t understand startup velocity',
]

export function Problem() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionLabel>The problem</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
              Most startups fail. But not because the idea was wrong.
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              The stats are brutal — 9 out of 10 startups don&apos;t make it. And often, the
              culprit isn&apos;t the market, the product, or the pitch. It&apos;s the tech.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Founders waste months and millions on the wrong technical partners. We&apos;re here
              to change that.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-8">
            <div className="flex items-end gap-5 border-b border-border pb-7">
              <p className="font-display text-6xl font-medium leading-none text-accent sm:text-7xl">
                90%
              </p>
              <p className="max-w-xs pb-1 text-sm leading-relaxed text-muted-foreground">
                of startups fail — and the wrong technical foundation is one of the quietest
                killers.
              </p>
            </div>
            <ul className="divide-y divide-border">
              {pains.map((pain) => (
                <li key={pain} className="flex items-start gap-3 py-3.5 text-[15px] text-foreground">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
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
