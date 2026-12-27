import {
  ArrowUpRight,
  CookingPot,
  Factory,
  Fan,
  Lightbulb,
  Monitor,
  Tv,
  WashingMachine,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

import { INDUSTRIES } from '@/lib/data'
import { cn } from '@/lib/utils'
import { SpotlightCard } from './MotionGraphics'
import { Reveal, SectionLabel } from './Reveal'

const ICONS: Record<string, LucideIcon> = {
  'washing-machine': WashingMachine,
  'cooking-pot': CookingPot,
  tv: Tv,
  monitor: Monitor,
  lightbulb: Lightbulb,
  fan: Fan,
  factory: Factory,
  workflow: Workflow,
}

const TILE_TONES = [
  'from-electric to-aqua text-white shadow-[0_14px_28px_-14px_rgba(22,104,255,0.85)]',
  'from-sun to-tangerine text-ink shadow-[0_14px_28px_-14px_rgba(255,122,26,0.8)]',
  'from-grape to-electric text-white shadow-[0_14px_28px_-14px_rgba(109,74,255,0.8)]',
  'from-aqua to-teal text-white shadow-[0_14px_28px_-14px_rgba(0,184,201,0.8)]',
  'from-tangerine to-magenta text-white shadow-[0_14px_28px_-14px_rgba(255,77,141,0.75)]',
  'from-electric-deep to-grape text-white shadow-[0_14px_28px_-14px_rgba(12,71,199,0.8)]',
  'from-teal to-aqua text-white shadow-[0_14px_28px_-14px_rgba(15,163,155,0.8)]',
  'from-magenta to-grape text-white shadow-[0_14px_28px_-14px_rgba(255,77,141,0.75)]',
]

export function Industries() {
  return (
    <section
      id="industries"
      className="relative scroll-mt-20 bg-paper py-20 lg:py-24"
      aria-labelledby="industries-heading"
    >
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel index="06" className="justify-center">
            Applications
          </SectionLabel>
          <h2
            id="industries-heading"
            className="mt-5 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-ink sm:text-5xl"
          >
            Where Ragam cords go to work.
          </h2>
          <p className="mt-4 text-[0.975rem] leading-relaxed text-muted-foreground">
            From the kitchen counter to the assembly line, our cords, harnesses and cables keep
            everyday equipment connected.
          </p>
        </Reveal>

        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, i) => {
            const Icon = ICONS[industry.icon] ?? Factory
            return (
              <Reveal
                key={industry.name}
                delay={Math.min(i * 0.045, 0.28)}
                className="h-full"
              >
                <SpotlightCard
                  spot="rgba(22, 104, 255, 0.1)"
                  className="group flex h-full flex-col rounded-[1.6rem] border border-line/80 bg-white/65 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:bg-white hover:shadow-[0_28px_54px_-34px_rgba(22,104,255,0.4)] sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        'inline-flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110',
                        TILE_TONES[i % TILE_TONES.length],
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-[0.62rem] text-muted-foreground/45">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.12rem] leading-snug font-semibold tracking-[-0.025em] text-ink">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{industry.copy}</p>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1} className="mt-8 flex flex-col items-start justify-between gap-3 rounded-[1.6rem] border border-line/70 bg-white/45 px-5 py-4 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>
            Supplying OEMs, appliance brands, panel builders, repair chains and wholesalers
            across India.
          </p>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-teal-deep hover:underline"
          >
            Discuss your application
            <ArrowUpRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
