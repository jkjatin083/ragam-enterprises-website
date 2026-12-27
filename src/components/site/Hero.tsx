import { useEffect, useRef } from 'react'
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

const HERO_VIDEO = assetUrl('video/ragam-hero-8s.mp4')
const HERO_POSTER = assetUrl('video/ragam-hero-poster.jpg')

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
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Pause the film when the hero scrolls out of view so it isn't burning cycles
  // further down the page. Reduced-motion visitors get the static poster instead.
  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    if (reduce || !section || !video) return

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
  }, [reduce])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-vignette relative flex min-h-[calc(100svh-118px)] items-center overflow-hidden bg-[#050915] text-white"
      aria-labelledby="hero-heading"
    >
      {/* Full-bleed process film behind the copy */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {reduce ? (
          <img
            src={HERO_POSTER}
            alt=""
            width={1920}
            height={1080}
            className="size-full object-cover brightness-[1.06] saturate-[1.05]"
          />
        ) : (
          <video
            ref={videoRef}
            className="size-full object-cover brightness-[1.06] saturate-[1.05]"
            src={HERO_VIDEO}
            poster={HERO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            tabIndex={-1}
          />
        )}

        {/* Legibility scrims: deep ink behind the copy, opening up over the machinery */}
        <div className="absolute inset-0 bg-[#050915]/82 lg:bg-[linear-gradient(90deg,rgba(5,9,21,0.95)_0%,rgba(5,9,21,0.88)_24%,rgba(5,9,21,0.62)_41%,rgba(5,9,21,0.12)_58%,rgba(5,9,21,0)_76%,rgba(5,9,21,0.14)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,9,21,0.5)_0%,rgba(5,9,21,0.06)_16%,rgba(5,9,21,0)_50%,rgba(5,9,21,0.52)_100%)]" />
        <div className="noise-overlay absolute inset-0" />
      </div>

      <div className="container-page relative z-10 w-full py-12 lg:py-14">
        {/* Copy */}
        <motion.div
          className="relative max-w-2xl"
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
      </div>

      {/* Quiet disclosure that the film is representative process footage */}
      <div className="pointer-events-none absolute right-8 bottom-6 z-10 hidden items-center gap-2 rounded-full border border-white/12 bg-black/35 px-3 py-1.5 font-mono text-[0.58rem] font-semibold tracking-[0.14em] text-white/62 uppercase backdrop-blur-md lg:inline-flex">
        <span className="relative flex size-2 items-center justify-center">
          <span className="pulse-ring absolute inline-flex size-2 rounded-full bg-sun/60" />
          <span className="relative inline-flex size-1 rounded-full bg-sun" />
        </span>
        Process film · representative footage
      </div>
    </section>
  )
}
