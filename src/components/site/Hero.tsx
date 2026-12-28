import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react'
import { ArrowDown, ArrowRight, MapPin, ScrollText, ShieldCheck, Sparkles, Zap } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { assetUrl } from '@/lib/utils'
import { AnimatedNumber } from './AnimatedNumber'
import { HeroParticles, RotatingBadge } from './MotionGraphics'

const STATS = [
  { value: 40, suffix: '+', unit: 'yrs', label: 'Making cords since 1983' },
  { value: 36, suffix: '', unit: '', label: 'Products listed on IndiaMART' },
  { value: 15, suffix: '', unit: 'yrs', label: 'On IndiaMART since 2011' },
]

const HERO_VIDEO_HD = assetUrl('video/ragam-hero-720.mp4')
const HERO_VIDEO_SD = assetUrl('video/ragam-hero-480.mp4')
const HERO_POSTER = assetUrl('video/ragam-hero-poster.jpg')

type DeviceHints = Navigator & {
  deviceMemory?: number
  connection?: { saveData?: boolean; effectiveType?: string }
}

/**
 * off  = poster only (data saver, 2G, or a very weak machine)
 * lite = 480p film, no parallax or particles
 * full = 720p film with effects
 */
function getTier(): 'off' | 'lite' | 'full' {
  const nav = navigator as DeviceHints
  const cores = nav.hardwareConcurrency || 8
  const memory = nav.deviceMemory || 8
  if (nav.connection?.saveData || nav.connection?.effectiveType?.includes('2g')) return 'off'
  if (cores <= 2 && memory <= 2) return 'off'
  if (cores <= 4 || memory <= 4) return 'lite'
  return 'full'
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26, filter: 'blur(10px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: EASE },
  },
}

export function Hero() {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [tier] = useState(getTier)
  const still = reduce || tier === 'off'
  const lite = still || tier === 'lite'
  const videoSrc =
    tier === 'full' && window.matchMedia('(min-width: 768px)').matches
      ? HERO_VIDEO_HD
      : HERO_VIDEO_SD

  // Subtle pointer parallax so the film feels alive behind the centered copy.
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 18, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 18, mass: 0.6 })
  const filmX = useTransform(smoothX, [-0.5, 0.5], [-16, 16])
  const filmY = useTransform(smoothY, [-0.5, 0.5], [-10, 10])

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (lite || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  // Pause the film when the hero scrolls out of view so it isn't burning cycles
  // further down the page. Reduced-motion visitors get the static poster instead.
  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (still || !section || !video) return

    video.muted = true
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.05 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [still])

  return (
    <section
      ref={sectionRef}
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="hero-vignette relative flex min-h-[calc(100svh-118px)] items-center overflow-hidden bg-[#050915] text-white"
      aria-labelledby="hero-heading"
    >
      {/* Full-bleed process film behind the centered copy */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute -inset-[2.5%]"
          style={lite ? undefined : { x: filmX, y: filmY }}
        >
          {still ? (
            <img
              src={HERO_POSTER}
              alt=""
              width={1920}
              height={1080}
              className="size-full object-cover"
            />
          ) : (
            <video
              ref={videoRef}
              className="size-full object-cover"
              src={videoSrc}
              poster={HERO_POSTER}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              tabIndex={-1}
            />
          )}
        </motion.div>

        {/* Legibility scrims: the film stays bright everywhere the copy isn't */}
        <div className="absolute inset-0 bg-[#050915]/30 lg:hidden" />
        <div className="absolute inset-0 hidden bg-[radial-gradient(ellipse_64%_72%_at_50%_50%,rgba(5,9,21,0.79)_0%,rgba(5,9,21,0.57)_36%,rgba(5,9,21,0.2)_64%,rgba(5,9,21,0.03)_84%,rgba(5,9,21,0)_100%)] lg:block" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_92%_64%_at_50%_50%,rgba(5,9,21,0.6)_0%,rgba(5,9,21,0.28)_58%,rgba(5,9,21,0)_100%)] lg:hidden" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,21,0.6)_0%,rgba(5,9,21,0.16)_17%,rgba(5,9,21,0.02)_46%,rgba(5,9,21,0.54)_100%)]" />

        {/* Constellation sparks drifting across the open sides of the frame */}
        {!lite && (
          <HeroParticles className="opacity-80 [mask-image:radial-gradient(ellipse_42%_50%_at_50%_50%,transparent_12%,black_78%)]" />
        )}

        {/* Thin luminous frame + corner ticks (HUD-inspired cinematic crop) */}
        <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent_0%,rgba(43,212,200,0.55)_30%,rgba(255,224,102,0.65)_50%,rgba(43,212,200,0.55)_70%,transparent_100%)] opacity-70" />
        <span className="absolute top-6 left-6 hidden size-7 border-t border-l border-white/25 sm:block lg:top-8 lg:left-8" />
        <span className="absolute top-6 right-6 hidden size-7 border-t border-r border-white/25 sm:block lg:top-8 lg:right-8" />
        <span className="absolute bottom-6 left-6 hidden size-7 border-b border-l border-white/25 sm:block lg:bottom-8 lg:left-8" />
        <span className="absolute right-6 bottom-6 hidden size-7 border-r border-b border-white/25 sm:block lg:right-8 lg:bottom-8" />
      </div>

      <div className="container-page relative z-10 flex w-full justify-center py-10 sm:py-16 lg:pt-12 lg:pb-24 xl:pt-14 xl:pb-28">
        <motion.div
          className="relative flex max-w-5xl flex-col items-center text-center"
          variants={container}
          initial={reduce ? false : 'hidden'}
          animate="show"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/16 bg-[#050915]/42 py-1.5 pr-4 pl-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            <span className="relative flex size-4 items-center justify-center">
              <span className="pulse-ring absolute inline-flex size-3 rounded-full bg-sun/70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-sun shadow-[0_0_10px_rgba(255,210,63,0.9)]" />
            </span>
            <span className="eyebrow text-[0.6rem] whitespace-nowrap text-white/78 sm:text-[0.625rem]">
              <span className="sm:hidden">Power cords · New Delhi · Since 1983</span>
              <span className="hidden sm:inline">
                Power cord manufacturer · New Delhi · Since 1983
              </span>
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            id="hero-heading"
            className="mt-5 font-display text-[2.55rem] leading-[0.95] font-semibold tracking-[-0.05em] text-balance text-white [text-shadow:0_6px_40px_rgba(5,9,21,0.55)] sm:mt-6 sm:text-[4.1rem] lg:text-[4.9rem] xl:text-[5.6rem]"
          >
            Power,
            <br className="sm:hidden" /> engineered
            <br />
            to{' '}
            <span className="text-gradient-bright text-gradient-animate">connect.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-2xl text-[0.95rem] leading-[1.7] text-white/80 [text-shadow:0_2px_18px_rgba(5,9,21,0.65)] sm:mt-6 sm:text-[1.0625rem] sm:leading-[1.75]"
          >
            Ragam Enterprises manufactures{' '}
            <strong className="font-semibold text-white">
              2-pin and 3-pin power cords
            </strong>
            , computer cords, wire harnesses and PVC cables in Narela, New Delhi — made to your
            drawing and supplied in bulk across India.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-6 flex w-full max-w-xs flex-col items-stretch gap-3 sm:mt-8 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center"
          >
            <Button
              asChild
              size="xl"
              className="btn-shine group h-13 border-0 bg-[linear-gradient(95deg,#0c47c7_0%,#1668ff_52%,#0b8fb5_100%)] px-7 text-white shadow-[0_22px_50px_-18px_rgba(22,104,255,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_28px_58px_-16px_rgba(22,104,255,1)]"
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
              className="group h-13 border-white/25 bg-[#050915]/35 px-7 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-sun/50 hover:bg-[#050915]/55 hover:text-white"
            >
              <a href="#customise">
                <Sparkles className="size-4 text-sun transition-transform duration-500 group-hover:rotate-12" />
                Build a custom cord
              </a>
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white/72 [text-shadow:0_1px_12px_rgba(5,9,21,0.7)] sm:mt-6"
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
            className="mt-6 grid w-full max-w-2xl grid-cols-3 gap-2 sm:mt-9 sm:gap-3.5"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/14 bg-[#050915]/42 px-2.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-colors duration-300 hover:border-white/25 hover:bg-[#050915]/55 sm:px-4 sm:py-3.5"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-display text-[1.55rem] leading-none font-semibold tracking-[-0.04em] text-white sm:text-[2rem]">
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                  </span>
                  {stat.unit && (
                    <span className="ml-1 font-display text-xs font-semibold text-teal-bright sm:text-sm">
                      {stat.unit}
                    </span>
                  )}
                  <span className="mt-1.5 block text-[0.66rem] leading-snug text-white/62 sm:text-[0.72rem]">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      {/* Rotating seal — bottom-left desktop */}
      <div className="pointer-events-none absolute bottom-7 left-8 z-10 hidden lg:block">
        <RotatingBadge
          text="RAGAM ENTERPRISES · EST. 1983 · NARELA · "
          duration="26s"
          className="size-[104px] rounded-full border border-white/16 bg-[#050915]/45 text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
          center={<Zap className="size-5 text-sun drop-shadow-[0_0_10px_rgba(255,210,63,0.7)]" />}
        />
      </div>

      {/* Scroll cue — bottom-center desktop */}
      <a
        href="#products"
        aria-label="Scroll to the product range"
        className="hero-scroll-cue group absolute bottom-7 left-1/2 z-10 -translate-x-1/2 flex-col items-center gap-2 text-white/60 transition-colors duration-300 hover:text-white"
      >
        <span className="font-mono text-[0.55rem] font-semibold tracking-[0.24em] uppercase">
          Scroll
        </span>
        <span className="relative flex h-9 w-5 items-start justify-center rounded-full border border-white/28 bg-[#050915]/35 pt-1.5">
          <span className="scroll-dot block size-1 rounded-full bg-sun shadow-[0_0_8px_rgba(255,210,63,0.9)]" />
        </span>
        <ArrowDown className="size-3 opacity-0 transition-all duration-300 group-hover:translate-y-0.5 group-hover:opacity-100" />
      </a>

      {/* Quiet disclosure that the film is representative process footage */}
      <div className="pointer-events-none absolute right-8 bottom-7 z-10 hidden items-center gap-2 rounded-full border border-white/16 bg-[#050915]/45 px-3 py-1.5 font-mono text-[0.58rem] font-semibold tracking-[0.14em] text-white/72 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] lg:inline-flex">
        <span className="relative flex size-2 items-center justify-center">
          <span className="pulse-ring absolute inline-flex size-2 rounded-full bg-sun/60" />
          <span className="relative inline-flex size-1 rounded-full bg-sun" />
        </span>
        Process film · representative footage
      </div>
    </section>
  )
}
