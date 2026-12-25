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
              Many startups fail. But the idea is often not the reason.
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              Often the problem is not the market, the product, or the pitch. It is the tech.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Founders lose months on the wrong technical partners — then pay again when the
              product has to be rebuilt. We&apos;re here to change that.
            </p>
          </div>

          <div className="flex flex-col justify-center">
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
