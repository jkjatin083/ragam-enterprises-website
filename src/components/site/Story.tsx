import { ArrowUpRight, MapPin, Phone } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { COMPANY } from '@/lib/data'
import { assetUrl } from '@/lib/utils'
import { RagamLogo } from './Logo'
import { Reveal, SectionLabel } from './Reveal'

const FACTS = [
  { label: 'Established', value: '1983', note: '40+ years in manufacturing' },
  { label: 'GSTIN', value: '07AAIPB7632D1Z2', note: 'GST-registered since 2017' },
  { label: 'Legal status', value: 'Proprietorship', note: 'Manufacturer & supplier' },
  { label: 'Team', value: '11–25 people', note: 'Skilled production & QC staff' },
  { label: 'GST turnover band', value: '₹5–25 Cr', note: 'As listed on IndiaMART' },
  { label: 'IndiaMART member', value: 'Since July 2011', note: '15 years on the platform' },
]

export function Story() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 bg-paper py-20 lg:py-28"
      aria-labelledby="about-heading"
    >
      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
        {/* Real product showcase + brand */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative flex min-h-[500px] flex-col overflow-hidden rounded-[2.3rem] border border-line/80 bg-[radial-gradient(120%_110%_at_16%_6%,#1c2856_0%,#0d142c_54%,#070b18_100%)] p-5 text-white shadow-[0_44px_90px_-48px_rgba(11,16,32,0.75)] sm:p-6 lg:min-h-[580px]">
            <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden="true" />
            <div
              className="aurora-drift pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[conic-gradient(from_0deg,transparent_0%,rgba(43,212,200,0.35)_22%,transparent_44%,transparent_100%)] blur-2xl orbit-slower"
              aria-hidden="true"
            />
            <div
              className="aurora-drift-rev pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(15,163,155,0.3),transparent_66%)] blur-2xl"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between gap-3">
              <RagamLogo onDark showText={false} className="[&>svg]:h-9" />
              <div className="flex items-center gap-2">
                <Badge variant="dark" className="px-3 py-1.5 text-[0.62rem] tracking-[0.1em] uppercase">
                  <MapPin className="size-3 text-teal-bright" />
                  Narela · New Delhi
                </Badge>
              </div>
            </div>

            <div className="product-media relative mt-5 flex-1 overflow-hidden rounded-[1.6rem] bg-[#f3efe7]">
              <img
                src={assetUrl('images/products/multi-color-wire-harness-assembly.webp')}
                alt="Multi-color wire harness assembly with white connectors manufactured by Ragam Enterprises — real Ragam product photograph"
                width={2400}
                height={1800}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-contain p-5 mix-blend-multiply sm:p-8"
              />
              <span className="absolute top-3.5 left-3.5 rounded-full border border-white/70 bg-white/88 px-3 py-1.5 font-mono text-[0.58rem] font-semibold tracking-[0.12em] text-ink/65 uppercase shadow-sm backdrop-blur">
                Real Ragam product photo
              </span>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent px-4 pt-14 pb-4 sm:px-5 sm:pb-5">
                <p className="eyebrow text-[0.58rem] text-white/70">From our catalogue</p>
                <p className="mt-1 font-display text-[1.05rem] leading-tight font-semibold tracking-[-0.025em] text-white sm:text-[1.2rem]">
                  Multi-color Wire Harness Assembly
                </p>
              </div>
            </div>

            <div className="relative mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#070b18]/60 px-4 py-3 backdrop-blur">
              <span className="text-xs font-medium text-white/65">
                One of 36 products listed on IndiaMART
              </span>
              <span className="hidden font-mono text-[0.6rem] tracking-[0.14em] text-white/35 uppercase sm:inline">
                Est. 1983
              </span>
            </div>
          </div>
        </Reveal>

        {/* Story */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <SectionLabel index="03">The house of Ragam</SectionLabel>
            <h2
              id="about-heading"
              className="mt-5 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-ink sm:text-5xl lg:text-[3.5rem]"
            >
              Four decades of
              <br />
              <span className="text-gradient-electric">making connections.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.06} className="mt-5 flex flex-col gap-4 text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Ragam Enterprises began manufacturing in <strong className="font-semibold text-ink">1983</strong> in
              Narela, New Delhi. Today the proprietorship is led by{' '}
              <strong className="font-semibold text-ink">Ravinder Nath Bhardwaj</strong> and works as a
              manufacturer, wholesaler and supplier of cables, power cords and wiring harnesses.
            </p>
            <p>
              Every product is made with premium raw material, checked through in-house testing
              facilities and supplied in the sizes and specifications you need. Customised
              packaging, large production capacity and prompt road dispatch have kept OEMs,
              appliance brands and distributors coming back for years.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-[1.6rem] border border-line/80 bg-line/80 sm:grid-cols-2">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="bg-white/75 px-5 py-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white"
                >
                  <dt className="eyebrow text-[0.6rem] text-muted-foreground/75">{fact.label}</dt>
                  <dd className="mt-1.5 font-display text-[1.05rem] leading-tight font-semibold tracking-[-0.025em] text-ink">
                    {fact.value}
                  </dd>
                  <dd className="mt-1 text-xs text-muted-foreground">{fact.note}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.14} className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href={COMPANY.phoneHref}>
                <Phone className="size-4" />
                Talk to our team
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-white/50">
              <a href={COMPANY.indiaMartUrl} target="_blank" rel="noreferrer noopener">
                IndiaMART profile
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
