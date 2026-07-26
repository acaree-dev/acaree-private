import Link from 'next/link'
import { Logo } from '@/components/logo'
import { Container } from '@/components/section'

const columns = [
  {
    title: 'Company',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Startup Programs', href: '/startup-programs' },
      { label: 'Portfolio', href: '/portfolio' },
    ],
  },
  {
    title: 'Work with us',
    links: [
      { label: 'Referral Program', href: '/referral' },
      { label: 'Contact', href: '/contact' },
      { label: 'Book a call', href: '/contact' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-[#000d47]">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Your embedded tech team from day one. We build, launch, and scale your startup&apos;s
              product — as your fractional CTO and full-stack engineering crew.
            </p>
            <a
              href="mailto:hello@acaree.co"
              className="mt-4 inline-block text-sm font-medium text-foreground hover:text-primary"
            >
              hello@acaree.co
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-foreground">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Acaree. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-muted-foreground">
            <Link href="/contact" className="hover:text-foreground">
              LinkedIn
            </Link>
            <Link href="/referral" className="hover:text-foreground">
              Refer a founder
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
