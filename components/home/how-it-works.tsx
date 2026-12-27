import { Container, SectionLabel } from '@/components/section'

const steps = [
  {
    step: '01',
    title: 'A call',
    body: '30 minutes. We learn about your product, your goals, and your budget. We tell you honestly what we would build first — and what we would skip.',
    deliverable: 'Honest feedback and a clear scope.',
  },
  {
    step: '02',
    title: 'Fixed proposal in 3 days',
    body: 'You get one fixed price, a timeline, and a list of what is included. One number. No surprises later.',
    deliverable: 'One fixed quote that does not grow behind your back.',
  },
  {
    step: '03',
    title: 'Build in your repo',
    body: 'We start in your repo on day 1. You see working demos as the build moves on, and every request is written down and answered in 24 hours.',
    deliverable: 'A working product you can try, and small changes are free.',
  },
  {
    step: '04',
    title: 'Launch',
    body: 'We launch, hand over everything, and stay as long as you need us. You own the code, the accounts, and the data.',
    deliverable: 'A live product in your name, ready for users and investors.',
  },
]

export function HowItWorks() {
  return (
    <section className="border-y border-border bg-card py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <SectionLabel>How it works</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
            From first call to launch, in four clear steps.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            You always know what happens next, what you get, and what it costs.
          </p>
        </div>

        <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <li key={item.step} className="flex flex-col border-t-2 border-foreground pt-5">
              <span className="font-display text-sm font-medium text-accent">{item.step}</span>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">{item.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  What you get
                </p>
                <p className="mt-1.5 text-sm font-medium text-foreground">{item.deliverable}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
