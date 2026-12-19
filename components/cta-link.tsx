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
  onClick?: () => void
}

export function CtaLink({
  href,
  children,
  variant = 'primary',
  size = 'md',
  showArrow = true,
  className,
  onClick,
}: CtaLinkProps) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

  const variants = {
    primary: 'bg-foreground text-background hover:bg-accent',
    secondary:
      'border border-foreground/20 bg-transparent text-foreground hover:border-foreground/60 hover:bg-foreground/5',
    ghost: 'text-foreground hover:text-accent',
  }

  const sizes = {
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-6 text-[15px]',
  }

  return (
    <Link href={href} onClick={onClick} className={cn(base, variants[variant], sizes[size], className)}>
      {children}
      {showArrow && (
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </Link>
  )
}
