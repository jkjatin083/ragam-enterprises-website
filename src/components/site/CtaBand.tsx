import { ArrowUpRight, Check, Phone, ShieldCheck, Zap } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { COMPANY } from '@/lib/data'
import { useEnquiry } from '@/lib/enquiry'
import { assetUrl } from '@/lib/utils'
import { RotatingBadge, WireTrace } from './MotionGraphics'
import { Reveal } from './Reveal'

const POINTS = ['GST-verified manufacturer', 'Customised packaging', 'Pan-India road dispatch']

export function CtaBand() {
  const { setOpen } = useEnquiry()

  return (
    <section id="contact" className="relative scroll-mt-20 bg-paper px-0 py-14 lg:py-20">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[2.4rem] border border-white/10 bg-ink text-white shadow-[0_50px_100px_-52px_rgba(11,16,32,0.8)]">
          <span className="bg-rainbow-line absolute inset-x-0 top-0 z-10 h-1" aria-hidden="true" />
          <img
            src={assetUrl('images/real/neon-plug.webp')}
            alt="Close-up of a moulded power plug and socket under vibrant studio lighting — representative power cord photography"
            width={2400}
            height={1600}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-right"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(90deg,#070b18_0%,rgba(7,11,24,0.96)_32%,rgba(7,11,24,0.72)_58%,rgba(7,11,24,0.24)_100%)]"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-[#070b18]/82 sm:hidden" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_78%_20%,rgba(22,104,255,0.22),transparent_70%)]"
            aria-hidden="true"
          />
          <div
            className="aurora-drift pointer-events-none absolute -top-24 -left-20 size-72 rounded-full bg-[radial-gradient(circle,rgba(43,212,200,0.2),transparent_65%)] blur-3xl"
            aria-hidden="true"
          />
          <WireTrace
            className="pointer-events-none absolute right-0 bottom-0 hidden h-[380px] w-[600px] opacity-55 lg:block"
            stroke="rgba(190, 225, 255, 0.55)"
          />
          <RotatingBadge
            text="CUSTOM CORDS · HARNESSES · PVC CABLES · "
            duration="30s"
            className="pointer-events-none absolute top-6 right-6 hidden size-[96px] rounded-full border border-white/18 bg-[#070b18]/45 text-white/80 backdrop-blur-md lg:inline-flex"
            center={<Zap className="size-4.5 text-sun drop-shadow-[0_0_10px_rgba(255,210,63,0.7)]" />}
          />

          <div className="relative max-w-2xl px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur">
              <span className="size-1.5 rounded-full bg-sun shadow-[0_0_10px_rgba(255,210,63,0.9)]" />
              <span className="eyebrow text-[0.62rem] text-white/72">
                Let’s make it production-ready
              </span>
            </div>

            <h2 className="mt-5 font-display text-[2.15rem] leading-[1.02] font-semibold tracking-[-0.048em] text-balance text-white sm:text-5xl lg:text-[3.55rem]">
              Have a drawing, a sample
              <br className="hidden sm:block" /> <span className="text-gradient-bright">or just a spec?</span>
            </h2>
            <p className="mt-4 max-w-xl text-[0.975rem] leading-relaxed text-white/62">
              Tell us the cord, harness or cable you need — length, connector, colour and
              quantity. Our team will confirm feasibility, tooling and delivery, then keep you
              posted from first sample to final dispatch.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                type="button"
                size="xl"
                onClick={() => setOpen(true)}
                className="btn-shine group h-13 border-0 bg-sun px-6 text-ink shadow-[0_20px_46px_-18px_rgba(255,210,63,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ffe066] hover:shadow-[0_26px_52px_-16px_rgba(255,210,63,0.95)]"
              >
                Request a quote
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
              <Button
                asChild
                size="xl"
                variant="outline"
                className="h-13 border-white/20 bg-white/[0.045] px-6 text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-sun/40 hover:bg-white/10 hover:text-white"
              >
                <a href={COMPANY.phoneHref}>
                  <Phone className="size-4 text-sun" />
                  {COMPANY.phoneDisplay}
                </a>
              </Button>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
              {POINTS.map((point) => (
                <span key={point} className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60">
                  <ShieldCheck className="size-3.5 text-sun" />
                  {point}
                </span>
              ))}
            </div>

            <a
              href={COMPANY.indiaMartUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-copper-light hover:underline"
            >
              <Check className="size-3.5" />
              Prefer IndiaMART? Message us there
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>

          <span className="absolute right-4 bottom-4 hidden font-mono text-[0.55rem] tracking-[0.14em] text-white/45 uppercase sm:inline">
            Representative photo · Pexels
          </span>
        </Reveal>
      </div>
    </section>
  )
}
