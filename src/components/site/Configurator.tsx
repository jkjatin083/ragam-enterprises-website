import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowRight,
  Cable,
  Check,
  ClipboardList,
  Palette,
  PencilRuler,
  Phone,
  PlugZap,
  Plus,
  Ruler,
  Waypoints,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { COMPANY, PRODUCTS } from '@/lib/data'
import { useEnquiry } from '@/lib/enquiry'
import { assetUrl, cn } from '@/lib/utils'
import { Reveal, SectionLabel } from './Reveal'

type FamilyId = 'power-cord' | 'harness' | 'cable'

const FAMILIES = [
  {
    id: 'power-cord' as const,
    label: 'Power cord',
    code: 'PC',
    icon: PlugZap,
    baseProductId: 'p-3pin',
    ends: [
      { id: '2pin', label: '2-pin plug', code: '2P' },
      { id: '3pin', label: '3-pin plug', code: '3P' },
      { id: 'computer', label: 'Computer cord', code: 'CC' },
    ],
  },
  {
    id: 'harness' as const,
    label: 'Wire harness',
    code: 'WH',
    icon: Waypoints,
    baseProductId: 'h-multicolor',
    ends: [
      { id: 'home', label: 'Home appliance harness', code: 'HA' },
      { id: 'multi', label: 'Multi-colour harness', code: 'MC' },
      { id: 'branch', label: 'Multi-branch custom', code: 'MB' },
    ],
  },
  {
    id: 'cable' as const,
    label: 'Wire / cable',
    code: 'WC',
    icon: Cable,
    baseProductId: 'c-multicore',
    ends: [
      { id: 'multicore', label: 'Multi-core round PVC', code: 'MP' },
      { id: 'ribbon', label: 'Ribbon cable', code: 'RB' },
      { id: 'custom', label: 'Custom construction', code: 'CW' },
    ],
  },
]

const LENGTHS = [
  { id: '0.5', label: '0.5 m', code: '050' },
  { id: '1', label: '1 m', code: '100' },
  { id: '1.5', label: '1.5 m', code: '150' },
  { id: '2', label: '2 m', code: '200' },
  { id: 'custom', label: 'Custom length', code: 'XXX' },
]

const COLOURS = [
  { id: 'Black', label: 'Black', code: 'BK', swatch: '#17181e' },
  { id: 'Ivory', label: 'Ivory', code: 'IV', swatch: '#eee7da' },
  { id: 'Grey', label: 'Grey', code: 'GY', swatch: '#8e959f' },
  { id: 'Custom', label: 'Custom colour', code: 'CL', swatch: 'conic-gradient(from 210deg, #0fa39b, #2bd4c8, #d68a4c, #5b4bd6, #0fa39b)' },
]

const STEPS = [
  {
    icon: PencilRuler,
    step: '01',
    title: 'Share drawing or sample',
    copy: 'Send your sketch, datasheet or a physical sample. We confirm the specification with you.',
    tile: 'bg-gradient-to-br from-electric to-aqua text-white shadow-[0_14px_28px_-14px_rgba(22,104,255,0.85)]',
  },
  {
    icon: ClipboardList,
    step: '02',
    title: 'Confirm spec & quantity',
    copy: 'We agree on conductor, length, connector, colour, packing and delivery schedule.',
    tile: 'bg-gradient-to-br from-tangerine to-magenta text-white shadow-[0_14px_28px_-14px_rgba(255,122,26,0.8)]',
  },
  {
    icon: Check,
    step: '03',
    title: 'Production & dispatch',
    copy: 'Your order is moulded / assembled, checked in-house and dispatched by road from Delhi.',
    tile: 'bg-gradient-to-br from-grape to-electric text-white shadow-[0_14px_28px_-14px_rgba(109,74,255,0.8)]',
  },
]

const selectItemClass =
  'h-10 w-auto rounded-full border border-line bg-white/80 px-4 text-[0.8125rem] font-semibold text-ink/70 shadow-none transition hover:border-ink/20 hover:bg-white hover:text-ink data-[state=on]:border-transparent data-[state=on]:bg-ink data-[state=on]:text-white data-[state=on]:shadow-[0_10px_22px_-14px_rgba(22,104,255,0.8)]'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function Configurator() {
  const [familyId, setFamilyId] = useState<FamilyId>('power-cord')
  const [endId, setEndId] = useState('3pin')
  const [lengthId, setLengthId] = useState('1')
  const [colourId, setColourId] = useState('Black')
  const { addItem, setOpen } = useEnquiry()

  const family = FAMILIES.find((f) => f.id === familyId) ?? FAMILIES[0]
  const end = family.ends.find((e) => e.id === endId) ?? family.ends[0]
  const length = LENGTHS.find((l) => l.id === lengthId) ?? LENGTHS[1]
  const colour = COLOURS.find((c) => c.id === colourId) ?? COLOURS[0]
  const baseProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === family.baseProductId) ?? PRODUCTS[0],
    [family.baseProductId],
  )
  const specCode = `RG-${family.code}-${end.code}-${length.code}-${colour.code}`

  const changeFamily = (value: string) => {
    if (!value) return
    const next = FAMILIES.find((f) => f.id === value)
    if (!next) return
    setFamilyId(next.id)
    setEndId(next.ends[0].id)
  }

  const addCustomSpec = () => {
    addItem({
      id: `custom-${specCode}`,
      name: `Custom ${family.label.toLowerCase()}`,
      detail: `${specCode} · ${end.label} · ${length.label} · ${colour.label}`,
      qty: 1,
      image: baseProduct.image,
      imageSmall: baseProduct.imageSmall,
      blend: baseProduct.blend,
    })
    setOpen(true)
  }

  return (
    <section
      id="customise"
      className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#f5f2ec_0%,#ece7dd_100%)] py-20 lg:py-28"
      aria-labelledby="customise-heading"
    >
      <div
        className="pointer-events-none absolute top-10 right-0 font-display text-[12rem] leading-none font-bold tracking-[-0.08em] text-ink/[0.028] select-none lg:text-[20rem]"
        aria-hidden="true"
      >
        CUSTOM
      </div>
      <div
        className="aurora-drift pointer-events-none absolute -top-24 left-1/3 size-[460px] rounded-full bg-[radial-gradient(circle,rgba(22,104,255,0.1),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="aurora-drift-rev pointer-events-none absolute -right-24 bottom-0 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,168,201,0.1),transparent_65%)] blur-3xl"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl">
            <SectionLabel index="04">Built to your drawing</SectionLabel>
            <h2
              id="customise-heading"
              className="mt-5 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-ink sm:text-5xl lg:text-[3.65rem]"
            >
              Your spec. <span className="text-gradient-electric">Our mould.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-[0.975rem] leading-relaxed text-muted-foreground sm:text-base">
              Need a custom power cord, wire harness or cable? Start with the basics below,
              then share your drawing or sample. We confirm feasibility, tooling and lead time
              before anything goes into production.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-ink/55 md:flex">
            <span className="inline-flex size-8 items-center justify-center rounded-full border border-line bg-white">
              <ClipboardList className="size-4 text-teal-deep" />
            </span>
            No online checkout — every custom order is confirmed by our team.
          </Reveal>
        </div>

        <div className="mt-11 grid gap-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-6">
          {/* Builder */}
          <Reveal className="rounded-[2rem] border border-line/80 bg-white/65 p-5 backdrop-blur-sm sm:p-7">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[0.65rem] font-bold tracking-[0.14em] text-electric">
                  01
                </span>
                <p className="text-sm font-bold tracking-[-0.01em] text-ink">What do you need?</p>
              </div>
              <ToggleGroup
                type="single"
                value={familyId}
                onValueChange={changeFamily}
                aria-label="Product family"
                className="mt-3 grid w-full grid-cols-1 gap-2 sm:grid-cols-3"
              >
                {FAMILIES.map((f) => (
                  <ToggleGroupItem
                    key={f.id}
                    value={f.id}
                    className="group h-auto min-h-[72px] w-full flex-col items-start justify-center gap-1.5 rounded-2xl border border-line bg-white/80 px-4 py-3.5 text-left text-ink/75 shadow-none transition hover:border-electric/35 hover:bg-white data-[state=on]:border-transparent data-[state=on]:bg-ink data-[state=on]:text-white data-[state=on]:shadow-[0_18px_36px_-22px_rgba(11,16,32,0.7)]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <f.icon className="size-4.5 text-teal-deep transition group-data-[state=on]:text-sun" />
                      <span className="font-display text-[0.95rem] font-semibold tracking-[-0.02em]">
                        {f.label}
                      </span>
                    </span>
                    <span className="text-[0.68rem] font-medium text-muted-foreground transition group-data-[state=on]:text-white/50">
                      {f.id === 'power-cord'
                        ? 'Moulded plugs & cord sets'
                        : f.id === 'harness'
                          ? 'Custom wired assemblies'
                          : 'Multi-core & ribbon cables'}
                    </span>
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="mt-6 border-t border-line/70 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[0.65rem] font-bold tracking-[0.14em] text-electric">
                    02
                  </span>
                  <p className="text-sm font-bold tracking-[-0.01em] text-ink">
                    {family.id === 'power-cord'
                      ? 'Plug & end configuration'
                      : family.id === 'harness'
                        ? 'Harness type'
                        : 'Cable construction'}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">Selected: {end.label}</span>
              </div>
              <ToggleGroup
                type="single"
                value={end.id}
                onValueChange={(v) => v && setEndId(v)}
                aria-label="Configuration"
                className="mt-3 flex w-full flex-wrap gap-2"
              >
                {family.ends.map((option) => (
                  <ToggleGroupItem key={option.id} value={option.id} className={selectItemClass}>
                    {option.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="mt-6 grid gap-6 border-t border-line/70 pt-5 sm:grid-cols-2">
              <div>
                <div className="flex items-center gap-2">
                  <Ruler className="size-4 text-teal-deep" />
                  <p className="text-sm font-bold tracking-[-0.01em] text-ink">
                    {family.id === 'cable' ? 'Cut length' : 'Cord / cut length'}
                  </p>
                </div>
                <ToggleGroup
                  type="single"
                  value={length.id}
                  onValueChange={(v) => v && setLengthId(v)}
                  aria-label="Length"
                  className="mt-3 flex w-full flex-wrap gap-2"
                >
                  {LENGTHS.map((option) => (
                    <ToggleGroupItem key={option.id} value={option.id} className={selectItemClass}>
                      {option.label}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <Palette className="size-4 text-teal-deep" />
                  <p className="text-sm font-bold tracking-[-0.01em] text-ink">
                    {family.id === 'harness' ? 'Wire / sleeve colour' : 'Colour / finish'}
                  </p>
                </div>
                <ToggleGroup
                  type="single"
                  value={colour.id}
                  onValueChange={(v) => v && setColourId(v)}
                  aria-label="Colour or finish"
                  className="mt-3 flex w-full flex-wrap gap-2"
                >
                  {COLOURS.map((option) => (
                    <ToggleGroupItem key={option.id} value={option.id} className={cn(selectItemClass, 'gap-2 pl-3')}>
                      <span
                        aria-hidden="true"
                        className="size-3.5 rounded-full border border-black/15"
                        style={{ background: option.swatch }}
                      />
                      {option.label}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-dashed border-line bg-mist/70 px-4 py-3.5 text-xs leading-relaxed text-muted-foreground">
              <PencilRuler className="mt-0.5 size-4 shrink-0 text-teal-deep" />
              <p>
                <span className="font-semibold text-ink">Not seeing your option?</span> Custom
                lengths, grommets, connectors, wire gauges and packaging are developed to your
                drawing or sample. Add the closest spec to your enquiry and tell us what to
                change.
              </p>
            </div>
          </Reveal>

          {/* Spec card */}
          <Reveal delay={0.1}>
            <div className="sticky top-24 rounded-[2.05rem] bg-gradient-to-br from-electric via-aqua to-sun p-[1.5px] shadow-[0_44px_100px_-50px_rgba(22,104,255,0.65)]">
              <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_120%_at_15%_0%,#1b2652_0%,#0d142a_50%,#080c19_100%)] p-5 text-white sm:p-6">
                <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />

                <div className="relative overflow-hidden rounded-[1.35rem] border border-white/10">
                  <div
                    className={cn(
                      'relative aspect-[16/9] w-full overflow-hidden',
                      baseProduct.blend
                        ? 'bg-[radial-gradient(120%_95%_at_50%_8%,#fffdf8_0%,#f1ede5_52%,#e2dcd0_100%)]'
                        : 'bg-mist',
                    )}
                  >
                    <motion.img
                      key={baseProduct.id}
                      src={assetUrl(baseProduct.image)}
                      alt={`${baseProduct.name} — representative base image for your custom specification`}
                      width={2400}
                      height={1800}
                      loading="lazy"
                      decoding="async"
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className={cn(
                        'size-full',
                        baseProduct.blend
                          ? 'object-contain p-3 mix-blend-multiply'
                          : 'object-cover',
                      )}
                    />
                  </div>
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3.5">
                    <Badge variant="outline" className="border-white/70 bg-white/90 px-3 py-1 text-[0.62rem] font-bold tracking-[0.1em] text-ink uppercase shadow-sm backdrop-blur">
                      Live spec preview
                    </Badge>
                    <span className="overflow-hidden rounded-full border border-white/15 bg-black/30 px-2.5 py-1 font-mono text-[0.58rem] tracking-[0.08em] text-white/85 backdrop-blur">
                      <motion.span
                        key={specCode}
                        initial={{ opacity: 0, y: 7 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="block"
                      >
                        {specCode}
                      </motion.span>
                    </span>
                  </div>
                </div>

                <div className="relative mt-5">
                  <p className="eyebrow text-[0.62rem] text-teal-bright">Your Ragam specification</p>
                  <h3 className="mt-2 font-display text-[1.65rem] leading-tight font-semibold tracking-[-0.04em] text-white">
                    Custom {family.label.toLowerCase()}
                  </h3>

                  <dl className="mt-5 divide-y divide-white/8 border-y border-white/8 text-sm">
                    {[
                      ['Product family', family.label],
                      ['Configuration', end.label],
                      [family.id === 'cable' ? 'Cut length' : 'Cord / cut length', length.label],
                      [family.id === 'harness' ? 'Colour / sleeve' : 'Colour / finish', colour.label],
                    ].map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between gap-4 py-2.5">
                        <dt className="text-white/45">{label}</dt>
                        <dd className="text-right font-semibold text-white/90">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-4 rounded-xl border border-electric/30 bg-electric/[0.1] px-3.5 py-3 font-mono text-[0.68rem] leading-relaxed text-white/55">
                    Reference code
                    <span className="mt-0.5 block overflow-hidden text-[0.85rem] font-semibold tracking-[0.04em] text-aqua">
                      <motion.span
                        key={specCode}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className="block"
                      >
                        {specCode}
                      </motion.span>
                    </span>
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5">
                    <Button
                      type="button"
                      size="xl"
                      onClick={addCustomSpec}
                      className="group w-full border-0 bg-[linear-gradient(95deg,#0c47c7_0%,#1668ff_48%,#0891b2_100%)] text-white shadow-[0_18px_40px_-18px_rgba(22,104,255,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_22px_44px_-16px_rgba(22,104,255,1)]"
                    >
                      <Plus className="size-4 transition-transform duration-300 group-hover:rotate-90" />
                      Add custom spec to enquiry
                      <ArrowRight className="ml-auto size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="w-full border-white/16 bg-white/[0.035] text-white hover:border-sun/40 hover:bg-white/10 hover:text-white"
                    >
                      <a href={COMPANY.phoneHref}>
                        <Phone className="size-4 text-sun" />
                        Call to discuss · {COMPANY.phoneDisplay}
                      </a>
                    </Button>
                  </div>
                  <p className="mt-3 text-center text-[0.68rem] leading-relaxed text-white/38">
                    Base image is representative. Final tooling, appearance and price are confirmed
                    by our team before production.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Steps */}
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <Reveal
              key={step.step}
              delay={0.05 + index * 0.06}
              className="flex items-start gap-4 rounded-[1.6rem] border border-line/80 bg-white/55 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-ink/15 hover:bg-white hover:shadow-[0_26px_50px_-34px_rgba(11,16,32,0.35)] sm:p-6"
            >
              <span
                className={cn(
                  'inline-flex size-11 shrink-0 items-center justify-center rounded-2xl',
                  step.tile,
                )}
              >
                <step.icon className="size-5" />
              </span>
              <div>
                <p className="font-mono text-[0.62rem] tracking-[0.16em] text-muted-foreground/70 uppercase">
                  Step {step.step}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.025em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
