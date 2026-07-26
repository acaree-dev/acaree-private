import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type CtaLinkProps = {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
  showArrow?: boolean
  className?: string
}

export function CtaLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  showArrow = true,
  className,
}: CtaLinkProps) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

  const variants = {
    primary:
      'bg-primary text-primary-foreground hover:bg-secondary shadow-[0_0_0_1px_rgba(255,255,255,0.06)]',
    secondary:
      'border border-border bg-card text-foreground hover:border-primary hover:bg-muted',
    ghost: 'text-foreground hover:text-primary',
  }

  const sizes = {
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  }

  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)}>
      {children}
      {showArrow && (
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </Link>
  )
}
