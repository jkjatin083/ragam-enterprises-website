import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

import { cn } from '@/lib/utils'

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  scale = 1,
  once = true,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  scale?: number
  once?: boolean
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={cn(className)}
      initial={reduce ? false : { opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, margin: '-70px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionLabel({
  index,
  children,
  dark = false,
  className,
}: {
  index?: string
  children: ReactNode
  dark?: boolean
  className?: string
}) {
  return (
    <div className={cn('inline-flex items-center', className)}>
      <span
        className={cn(
          'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur',
          dark
            ? 'border-teal-bright/30 bg-teal-bright/[0.08]'
            : 'border-teal/30 bg-white/70 shadow-[0_6px_18px_-12px_rgba(15,163,155,0.55)]',
        )}
      >
        <span className="relative flex size-3 items-center justify-center">
          <span
            className={cn(
              'pulse-ring absolute inline-flex size-2.5 rounded-full',
              dark ? 'bg-sun/40' : 'bg-teal/40',
            )}
          />
          <span
            className={cn(
              'relative inline-flex size-1.5 rounded-full',
              dark ? 'bg-sun' : 'bg-teal',
            )}
          />
        </span>
        {index && (
          <>
            <span
              className={cn(
                'eyebrow',
                dark ? 'text-white/45' : 'text-muted-foreground/70',
              )}
            >
              {index}
            </span>
            <span
              aria-hidden="true"
              className={cn('h-3 w-px', dark ? 'bg-white/18' : 'bg-ink/12')}
            />
          </>
        )}
        <span className={cn('eyebrow', dark ? 'text-teal-bright' : 'text-teal-deep')}>
          {children}
        </span>
      </span>
    </div>
  )
}
