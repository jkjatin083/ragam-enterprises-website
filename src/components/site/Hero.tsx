import { motion, useReducedMotion, type Variants } from 'motion/react'
import { ArrowRight, MapPin, ScrollText, ShieldCheck, Sparkles } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { assetUrl } from '@/lib/utils'
import { AnimatedNumber } from './AnimatedNumber'

const STATS = [
  { value: 40, suffix: '+', unit: 'yrs', label: 'Making cords since 1983' },
  { value: 36, suffix: '', unit: '', label: 'Products listed on IndiaMART' },
  { value: 15, suffix: '', unit: 'yrs', label: 'On IndiaMART since 2011' },
]

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.075, delayChildren: 0.04 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section
      id="home"
      className="hero-vignette relative flex min-h-[calc(100svh-118px)] items-center overflow-hidden text-white"
      aria-labelledby="hero-heading"
    >
      {/* background layers */}
      <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 -left-40 size-[560px] rounded-full bg-[radial-gradient(circle,rgba(22,104,255,0.24),transparent_65%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-56 size-[680px] rounded-full bg-[radial-gradient(circle,rgba(0,168,201,0.22),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <div className="noise-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-page relative grid w-full items-center gap-12 py-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10 lg:py-14 xl:gap-14">
        {/* Copy */}
        <motion.div
          className="relative z-10 max-w-2xl"
          variants={container}
          initial={reduce ? false : 'hidden'}
          animate="show"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.055] py-1.5 pr-4 pl-2.5 backdrop-blur"
          >
            <span className="relative flex size-4 items-center justify-center">
              <span className="pulse-ring absolute inline-flex size-3 rounded-full bg-sun/70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-sun" />
            </span>
            <span className="eyebrow text-[0.625rem] text-white/72">
              Power cord manufacturer · New Delhi · Since 1983
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            id="hero-heading"
            className="mt-6 font-display text-[2.9rem] leading-[0.96] font-semibold tracking-[-0.05em] text-balance text-white sm:text-[4rem] lg:text-[4.35rem] xl:text-[5.1rem]"
          >
            Power,
            <br />
            engineered
            <br />
            to <span className="text-gradient-bright">connect.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-[0.9875rem] leading-[1.75] text-white/64 sm:text-[1.0625rem]"
          >
            Ragam Enterprises manufactures{' '}
            <strong className="font-semibold text-white/88">2-pin and 3-pin power cords</strong>,
            computer cords, wire harnesses and PVC cables in Narela, New Delhi — made to your
            drawing and supplied in bulk across India.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              asChild
              size="xl"
              className="group h-13 border-0 bg-[linear-gradient(95deg,#0c47c7_0%,#1668ff_52%,#0b8fb5_100%)] px-6 text-white shadow-[0_22px_50px_-20px_rgba(22,104,255,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_28px_58px_-18px_rgba(22,104,255,1)]"
            >
              <a href="#products">
                Explore the range
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              size="xl"
              variant="outline"
              className="group h-13 border-white/18 bg-white/[0.035] px-6 text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-sun/45 hover:bg-white/10 hover:text-white"
            >
              <a href="#customise">
                <Sparkles className="size-4 text-sun transition-transform duration-500 group-hover:rotate-12" />
                Build a custom cord
              </a>
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/55"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-teal-bright" />
              GST-verified manufacturer
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ScrollText className="size-3.5 text-sun" />
              36 products on IndiaMART
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5 text-copper-light" />
              Narela, New Delhi
            </span>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-9 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-display text-[1.8rem] font-semibold tracking-[-0.04em] text-white">
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                  </span>
                  {stat.unit && (
                    <span className="ml-1 font-display text-sm font-semibold text-teal-bright">
                      {stat.unit}
                    </span>
                  )}
                  <span className="mt-1.5 block text-[0.72rem] leading-snug text-white/48">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Real photography collage */}
        <motion.div
          className="relative z-10"
          initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.16, ease: EASE }}
        >
          <div className="relative mx-auto h-[450px] w-full max-w-[680px] sm:h-[540px] lg:mx-0 lg:h-[620px] lg:max-w-none xl:max-w-[780px]">
            {/* Colour glow behind the photography */}
            <div
              className="pointer-events-none absolute top-[4%] right-[-5%] h-[66%] w-[80%] rounded-[3rem] bg-[conic-gradient(from_140deg,#1668ff,#00b8c9,#ffd23f,#ff7a1a,#6d4aff,#1668ff)] opacity-30 blur-3xl"
              aria-hidden="true"
            />

            {/* Main copper photography */}
            <div className="group absolute top-0 right-0 h-[62%] w-[85%] overflow-hidden rounded-[2rem] border border-white/15 bg-[#151019] shadow-[0_44px_100px_-38px_rgba(0,0,0,0.9)]">
              <img
                src={assetUrl('images/real/copper-coils.webp')}
                alt="Bright annealed copper wire coils — close-up of copper conductors used in Ragam power cords"
                width={2000}
                height={1250}
                fetchPriority="high"
                decoding="async"
                className="size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
              />
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-copper via-sun to-teal-bright opacity-85"
                aria-hidden="true"
              />
              <span className="absolute top-4 right-4 rounded-full border border-white/25 bg-black/45 px-3 py-1.5 font-mono text-[0.58rem] font-semibold tracking-[0.13em] text-white uppercase backdrop-blur sm:top-5 sm:right-5">
                Cu · Bright annealed copper
              </span>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050915]/95 via-[#050915]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 pr-5 pb-6 pl-[42%] sm:pr-6 sm:pb-7">
                <p className="eyebrow text-[0.56rem] text-sun sm:text-[0.58rem]">Copper wires</p>
                <p className="mt-1 font-display text-[0.95rem] leading-tight font-semibold tracking-[-0.025em] text-white sm:text-[1.3rem]">
                  Pure copper, drawn for the long run.
                </p>
              </div>
            </div>

            {/* Experience badge */}
            <div
              className="float-soft absolute top-[5%] left-0 z-20 w-[34%] max-w-[158px] min-w-[124px] rounded-[1.5rem] border border-white/12 bg-[#0b1226]/88 p-3.5 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-5"
              style={{ animationDelay: '0.8s' }}
            >
              <p className="font-display text-[2rem] leading-none font-semibold tracking-[-0.05em] text-white sm:text-[2.4rem]">
                40<span className="text-gradient-bright">+</span>
              </p>
              <p className="mt-2 text-[0.68rem] leading-snug text-white/58">
                years of cord-making, since 1983
              </p>
              <div className="mt-3 inline-flex items-center gap-1 rounded-full border border-sun/30 bg-sun/10 px-2 py-1 text-[0.56rem] font-semibold whitespace-nowrap text-sun sm:gap-1.5 sm:px-2.5 sm:text-[0.6rem]">
                <span className="size-1.5 rounded-full bg-sun" />
                GST verified
              </div>
            </div>

            {/* PVC batches tile */}
            <div
              className="float-soft group absolute bottom-0 left-0 z-20 h-[42%] w-[47%] overflow-hidden rounded-[1.7rem] border-[5px] border-[#090e1f] bg-ink shadow-[0_34px_70px_-26px_rgba(0,0,0,0.95)]"
              style={{ animationDelay: '1.6s' }}
            >
              <img
                src={assetUrl('images/real/pvc-granules.webp')}
                alt="Teal PVC granules and polymer pellets used for cable insulation and sheathing compounds"
                width={1600}
                height={1200}
                loading="eager"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050915]/95 via-[#050915]/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                <p className="eyebrow text-[0.56rem] text-teal-bright">PVC batches</p>
                <p className="mt-1 font-display text-[0.95rem] leading-tight font-semibold tracking-[-0.02em] text-white">
                  Insulation compounds, batch by batch
                </p>
              </div>
            </div>

            {/* Wire bundles tile */}
            <div
              className="float-soft group absolute right-0 bottom-0 z-20 h-[40%] w-[50%] overflow-hidden rounded-[1.7rem] border-[5px] border-[#090e1f] bg-ink shadow-[0_34px_70px_-26px_rgba(0,0,0,0.95)]"
              style={{ animationDelay: '2.4s' }}
            >
              <img
                src={assetUrl('images/real/wire-bundles.webp')}
                alt="Colour-coded wire bundles terminated into a panel — representative wire harness assembly"
                width={1600}
                height={1200}
                loading="eager"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050915]/95 via-[#050915]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                <p className="eyebrow text-[0.56rem] text-copper-light">Wire bundles</p>
                <p className="mt-1 font-display text-[0.95rem] leading-tight font-semibold tracking-[-0.02em] text-white">
                  Cut, crimped & bundled to spec
                </p>
              </div>
            </div>
          </div>
          <p className="mt-5 text-center text-[0.7rem] leading-relaxed text-white/38 lg:text-left">
            Copper, PVC & wire-bundle photography via Pexels (representative imagery). Ragam
            product photographs appear throughout the catalogue below.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
