export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="flex items-center gap-2.5">
        <span className="relative flex size-8 items-center justify-center rounded-lg bg-primary">
          <span className="absolute inset-0 rounded-lg ring-1 ring-inset ring-white/20" />
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="text-primary-foreground"
          >
            <path
              d="M12 3 4 20h4l1.6-4h4.8L16 20h4L12 3Zm-1 9 1-2.5 1 2.5h-2Z"
              fill="currentColor"
            />
          </svg>
        </span>
        <span className="font-display text-lg font-semibold tracking-tight text-foreground">
          Acaree
        </span>
      </span>
    </span>
  )
}
