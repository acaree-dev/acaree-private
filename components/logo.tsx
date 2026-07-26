import Image from 'next/image'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  showText?: boolean
}

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div className="relative size-8">
        <Image
          src="/Acaree-Transparent.png"
          alt="Acaree"
          fill
          className="object-contain"
          priority
        />
      </div>
      {showText && (
        <span className="font-display text-xl font-semibold tracking-tight text-foreground">
          Acaree
        </span>
      )}
    </div>
  )
}
