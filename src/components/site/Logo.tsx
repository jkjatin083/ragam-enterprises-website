import { cn } from '@/lib/utils'
import { LOGO_PATHS } from '@/lib/logo-data'

export function RagamMark({
  className,
  onDark = false,
}: {
  className?: string
  onDark?: boolean
}) {
  return (
    <svg
      viewBox="-380 -280 820 560"
      className={cn('h-10 w-auto shrink-0', className)}
      role="img"
      aria-label="Ragam Enterprises logo"
    >
      <g transform="scale(1,-1)">
        <path d={LOGO_PATHS.teal} fill="#0fa39b" fillRule="evenodd" />
        <path d={LOGO_PATHS.navy} fill={onDark ? '#6f61ea' : '#2a1672'} fillRule="evenodd" />
        <path d={LOGO_PATHS.rim} fill="#22156b" fillRule="evenodd" />
        <path d={LOGO_PATHS.white} fill="#ffffff" fillRule="evenodd" />
        <path d={LOGO_PATHS.letters} fill="#2a1672" fillRule="evenodd" />
      </g>
    </svg>
  )
}

export function RagamLogo({
  className,
  onDark = false,
  showText = true,
  compact = false,
}: {
  className?: string
  onDark?: boolean
  showText?: boolean
  compact?: boolean
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <RagamMark className={compact ? 'h-9' : 'h-11'} onDark={onDark} />
      {showText && (
        <>
          <span
            aria-hidden="true"
            className={cn('h-7 w-px', onDark ? 'bg-white/18' : 'bg-ink/15')}
          />
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                'font-display text-[0.78rem] font-bold tracking-[0.17em] uppercase',
                onDark ? 'text-white' : 'text-ink',
              )}
            >
              Ragam
            </span>
            <span
              className={cn(
                'mt-1 font-mono text-[0.56rem] font-medium tracking-[0.21em] uppercase',
                onDark ? 'text-white/55' : 'text-muted-foreground',
              )}
            >
              Enterprises
            </span>
          </span>
        </>
      )}
    </span>
  )
}
