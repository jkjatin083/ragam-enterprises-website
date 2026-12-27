import { ArrowDownRight, Cable, Check, PackageCheck, Settings2, Waypoints } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { assetUrl, cn } from '@/lib/utils'
import { SpotlightCard, WireTrace } from './MotionGraphics'
import { Reveal, SectionLabel } from './Reveal'

const PILLARS = [
  {
    icon: Settings2,
    title: 'Custom grommets',
    copy: 'Grommets developed around your appliance inlet — 2-pin cords built to your fit, not ours.',
    tone: 'bg-teal-bright/12 text-teal-bright',
  },
  {
    icon: Cable,
    title: 'Moulded strain relief',
    copy: 'Flexible PVC moulding and ribbed strain relief for everyday flexing, plugging and handling.',
    tone: 'bg-sun/12 text-sun',
  },
  {
    icon: PackageCheck,
    title: 'Tested & packed for you',
    copy: 'In-house testing, customised packaging and road dispatch across India — batch after batch.',
    tone: 'bg-tangerine/14 text-tangerine',
  },
  {
    icon: Waypoints,
    title: 'Wire bundles & looms',
    copy: 'Colour-coded wires cut, stripped, crimped and bundled to your drawing for appliances and electronics.',
    tone: 'bg-[#9d8cff]/15 text-[#b3a6ff]',
  },
]

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-20 overflow-hidden bg-ink py-20 text-white lg:py-28"
      aria-labelledby="capabilities-heading"
    >
      <div
        className="grid-lines grid-lines-animated pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div
        className="aurora-drift pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(22,104,255,0.26),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="aurora-drift-rev pointer-events-none absolute -bottom-48 -left-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(0,168,201,0.22),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <WireTrace
        className="pointer-events-none absolute top-16 right-0 hidden h-[340px] w-[520px] opacity-40 xl:block"
        stroke="rgba(140, 190, 255, 0.55)"
      />
      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl">
            <SectionLabel index="02" dark>
              Inside the line
            </SectionLabel>
            <h2
              id="capabilities-heading"
              className="mt-5 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-white sm:text-5xl lg:text-[3.65rem]"
            >
              From bright copper to
              <br />
              <span className="text-gradient-bright">the finished mould.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-md">
            <p className="text-[0.95rem] leading-relaxed text-white/55">
              A power cord is only as dependable as every layer inside it. We control the
              details that matter — conductor, insulation, moulding, termination and packing —
              so your assembly line gets fewer surprises.
            </p>
            <a
              href="#quality"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-bright hover:underline"
            >
              See how we test
              <ArrowDownRight className="size-4" />
            </a>
          </Reveal>
        </div>

        {/* Bento */}
        <div className="mt-11 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <SpotlightCard
              spot="rgba(120, 190, 255, 0.2)"
              className="group relative h-full min-h-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2 lg:min-h-[640px]"
            >
              <img
                src={assetUrl('images/real/cables-rack.webp')}
                alt="Real cable coils hanging on an industrial production rack — representative cable manufacturing photography"
                width={1200}
                height={1500}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050915] via-[#050915]/45 to-[#050915]/10" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
                <Badge
                  variant="dark"
                  className="gap-1.5 px-3 py-1.5 text-[0.65rem] tracking-[0.1em] uppercase"
                >
                  <span className="size-1.5 rounded-full bg-teal-bright" />
                  In production
                </Badge>
                <span className="font-mono text-[0.6rem] tracking-[0.16em] text-white/45 uppercase">
                  Representative image
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="eyebrow text-teal-bright">Conductor · Insulation · Assembly</p>
                <h3 className="mt-3 max-w-xl font-display text-[1.85rem] leading-[1.06] font-semibold tracking-[-0.04em] sm:text-[2.35rem]">
                  One continuous chain of control.
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/62">
                  From copper selection to the last carton, every stage is handled with the same
                  focus: consistent output that behaves the same way on every batch.
                </p>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <SpotlightCard
              spot="rgba(240, 193, 148, 0.18)"
              className="relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#131d3d] to-[#0c1329] p-7 transition-colors duration-500 hover:border-white/20 lg:p-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-5 right-4 font-display text-[8.5rem] leading-none font-bold tracking-[-0.08em] text-copper/12 select-none"
              >
                Cu
              </span>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-12 size-44 rounded-full border border-copper/20 bg-[conic-gradient(from_0deg,transparent_0%,rgba(240,193,148,0.22)_22%,transparent_45%)] blur-md orbit-slower"
              />
              <p className="eyebrow text-white/40">The conductor</p>
              <h3 className="mt-3 max-w-sm font-display text-[1.7rem] leading-[1.08] font-semibold tracking-[-0.04em] sm:text-[2rem]">
                Bright annealed copper, start to finish.
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55">
                Our 2-pin cords use bright electrolytic annealed copper conductors — flexible,
                conductive and built for a long service life inside your appliance.
              </p>
              <ul className="relative mt-6 flex flex-col gap-3">
                {[
                  'Electrolytic annealed copper conductors',
                  'Twin parallel or sheathed cable constructions',
                  'Crimp-pin or direct conductor termination',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-white/78">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-teal-bright/14 text-teal-bright">
                      <Check className="size-3" strokeWidth={2.8} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-5">
            <SpotlightCard
              spot="rgba(43, 212, 200, 0.2)"
              className="group relative h-[280px] overflow-hidden rounded-[2rem] border border-white/10 lg:h-full lg:min-h-[260px]"
            >
              <img
                src={assetUrl('images/real/pvc-granules.webp')}
                alt="Teal PVC granules and polymer pellets for cable insulation and sheathing compounds"
                width={1600}
                height={1200}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050915]/95 via-[#050915]/10 to-transparent" />
              <span className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 font-mono text-[0.58rem] tracking-[0.13em] text-white/80 uppercase backdrop-blur sm:top-5 sm:right-5">
                PVC batches
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <p className="eyebrow text-teal-bright">PVC compounds</p>
                  <p className="mt-1.5 font-display text-lg leading-snug font-semibold tracking-[-0.025em] text-white sm:text-xl">
                    Insulation batches matched batch to batch.
                  </p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.12em] text-white/65 uppercase backdrop-blur sm:inline">
                  Colour · Finish
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={0.06 + i * 0.05} className="lg:col-span-3">
              <SpotlightCard
                spot="rgba(120, 190, 255, 0.18)"
                className="group h-full rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] lg:p-7"
              >
                <span
                  className={cn(
                    'inline-flex size-11 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110',
                    pillar.tone,
                  )}
                >
                  <pillar.icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.03em]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/52">{pillar.copy}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-right text-[0.68rem] text-white/28">
          Representative copper, PVC, wire-bundle &amp; cable photography via Pexels.
        </p>
      </div>
    </section>
  )
}
