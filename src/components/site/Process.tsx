import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowRight, Check, FlaskConical, PackageCheck, ShieldCheck } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { PROCESS_STEPS } from '@/lib/data'
import { assetUrl } from '@/lib/utils'
import { Reveal, SectionLabel } from './Reveal'

const QUALITY_CHIPS = [
  'In-house testing facilities',
  'Customised packaging',
  'Large production capacity',
  'Customised solutions',
]

export function Process() {
  const timelineRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.62'],
  })
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const headTop = useTransform(lineScale, (value) => `${Math.min(100, Math.max(0, value * 100))}%`)

  return (
    <section
      id="quality"
      className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7f4ee_100%)] py-20 lg:py-28"
      aria-labelledby="quality-heading"
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl">
            <SectionLabel index="05">Quality & process</SectionLabel>
            <h2
              id="quality-heading"
              className="mt-5 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-ink sm:text-5xl lg:text-[3.65rem]"
            >
              Tested at every turn.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-md">
            <p className="text-[0.95rem] leading-relaxed text-muted-foreground">
              Quality at Ragam isn’t a final checkpoint — it’s how the line runs. From incoming
              copper to packed cartons, each stage is checked by people who know cords.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          {/* Process timeline */}
          <div>
            <ol ref={timelineRef} className="relative flex flex-col">
              <div
                aria-hidden="true"
                className="absolute top-5 bottom-8 left-[21px] w-[2px]"
              >
                <span className="absolute inset-0 rounded-full bg-line/80" />
                <motion.span
                  className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-electric via-aqua to-tangerine"
                  style={{ scaleY: lineScale }}
                />
                <motion.span
                  className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-aqua shadow-[0_0_0_4px_rgba(0,184,201,0.18),0_0_18px_rgba(0,184,201,0.9)]"
                  style={{ top: headTop }}
                />
              </div>
              {PROCESS_STEPS.map((step, i) => (
                <Reveal
                  key={step.step}
                  delay={0.04 + i * 0.06}
                  className="relative flex gap-5 pb-8 last:pb-0"
                >
                  <span className="relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-electric to-aqua font-mono text-[0.7rem] font-bold text-white shadow-[0_10px_24px_-10px_rgba(22,104,255,0.85)] ring-4 ring-[#fbf9f4]">
                    {step.step}
                  </span>
                  <div className="pt-0.5">
                    <h3 className="font-display text-[1.3rem] leading-tight font-semibold tracking-[-0.03em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-[0.94rem] leading-relaxed text-muted-foreground">
                      {step.copy}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.14} className="mt-9 rounded-[1.75rem] border border-line/80 bg-white/80 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-aqua text-white shadow-[0_12px_26px_-14px_rgba(22,104,255,0.85)]">
                  <FlaskConical className="size-5" />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold tracking-[-0.025em] text-ink">
                    Our quality promise
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Every batch is checked for dimensions, finish, continuity and fit before it
                    leaves Narela. Need a pre-production sample? Tell us on your enquiry.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {QUALITY_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line/80 bg-mist px-3 py-1.5 text-xs font-semibold text-ink/75"
                  >
                    <Check className="size-3 text-teal-deep" strokeWidth={2.8} />
                    {chip}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Photography collage */}
          <Reveal delay={0.1} className="relative pb-14 sm:pb-16">
            <div className="group relative overflow-hidden rounded-[2.1rem] border border-line bg-ink shadow-[0_40px_80px_-48px_rgba(11,16,32,0.55)]">
              <img
                src={assetUrl('images/real/cable-reels.webp')}
                alt="Large cable reels inside a cable manufacturing facility — representative industry photograph"
                width={2560}
                height={1440}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050915] via-[#050915]/25 to-transparent" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[0.65rem] font-semibold text-white/85 backdrop-blur">
                  <ShieldCheck className="size-3.5 text-teal-bright" />
                  Batch-level checks
                </span>
                <span className="font-mono text-[0.58rem] tracking-[0.14em] text-white/55 uppercase">
                  Representative image
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 pb-8 sm:pr-8 sm:pl-[46%]">
                <p className="eyebrow text-teal-bright">Scale & consistency</p>
                <p className="mt-2 max-w-md font-display text-[1.4rem] leading-[1.14] font-semibold tracking-[-0.035em] text-white sm:text-[1.55rem]">
                  Production capacity that keeps up with your line.
                </p>
              </div>
            </div>

            <div className="float-soft group absolute bottom-0 left-0 hidden w-[42%] max-w-[232px] overflow-hidden rounded-[1.5rem] border-[5px] border-white bg-ink shadow-[0_30px_60px_-28px_rgba(11,16,32,0.65)] sm:block">
              <img
                src={assetUrl('images/real/cable-reels-outdoor.webp')}
                alt="Industrial cable reels stacked at a cable production facility — representative manufacturing photograph"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-1.5 p-3 text-[0.68rem] font-semibold text-white">
                <PackageCheck className="size-3.5 text-teal-bright" />
                Reels ready for dispatch
              </div>
            </div>

            <div className="absolute right-2 bottom-0 flex items-center gap-2 rounded-full border border-transparent bg-sun px-4 py-2.5 text-xs font-bold text-ink shadow-[0_18px_40px_-18px_rgba(255,210,63,0.95)] sm:right-5">
              <ShieldCheck className="size-4 text-ink" />
              GST-verified manufacturer
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[1.75rem] border border-line/80 bg-white/70 px-5 py-5 sm:flex-row sm:items-center sm:px-7">
          <div>
            <p className="font-display text-lg font-semibold tracking-[-0.025em] text-ink">
              Want to evaluate a sample before you commit?
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Share your specification and quantity — we’ll confirm the sample and production
              plan with you.
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <a href="#contact">
              Discuss your requirement
              <ArrowRight className="size-4" />
            </a>
          </Button>
        </Reveal>

        <p className="mt-4 text-right text-[0.68rem] text-muted-foreground/70">
          Representative cable manufacturing photography via Pexels.
        </p>
      </div>
    </section>
  )
}
