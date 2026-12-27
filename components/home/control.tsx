import { KeyRound, MonitorPlay, DoorOpen, UserRound } from 'lucide-react'
import { Container, SectionLabel } from '@/components/section'

const items = [
  {
    icon: KeyRound,
    title: 'You own the code, accounts, and data',
    body: 'Everything is built in your name, from day one. We do not hold your product hostage.',
  },
  {
    icon: MonitorPlay,
    title: 'You always see progress',
    body: 'Working demos as the build moves on, and one shared tracker you can open any time. You never have to ask what is happening with your money.',
  },
  {
    icon: DoorOpen,
    title: 'You can leave with everything',
    body: 'No lock-in, no exit fee. If you stop, you take the code, the accounts, and the documentation with you.',
  },
  {
    icon: UserRound,
    title: 'You talk to the person doing the work',
    body: 'One senior engineer as your contact. No intermediary to pass messages through.',
  },
]

export function Control() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <SectionLabel>You stay in control</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
            You are never trapped with us.
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            You should work with us because it is working, not because leaving is hard.
          </p>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-4 border-t border-border py-7">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground">
                <item.icon className="size-4" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="font-display text-xl font-medium tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
