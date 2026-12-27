import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import {
  Boxes,
  Camera,
  ChevronRight,
  Expand,
  Eye,
  Layers,
  MousePointerClick,
  Play,
  RefreshCcw,
  RotateCw,
  Sparkles,
} from 'lucide-react'

import { GLB_MODELS, type GlbModel } from '@/lib/models3d'
import { PRODUCTS } from '@/lib/data'
import { assetUrl, cn } from '@/lib/utils'
import { useSiteActions } from '@/lib/site-context'
import { Reveal } from './Reveal'
import type { ViewPreset } from '@/three/GlbViewer'

// Three.js (and the GLB viewer) are dynamically imported only when the
// section approaches the viewport — the initial homepage bundle stays free
// of WebGL cost (see AGENTS.md guardrail 2).
const GlbViewer = lazy(() => import('@/three/GlbViewer'))

const FINISHES: { name: string; value: string | null; swatch: string }[] = [
  { name: 'Original', value: null, swatch: 'conic-gradient(#1668ff,#0fa3c9,#ffd23f,#ff7a1a,#1668ff)' },
  { name: 'Onyx', value: '#17181c', swatch: '#17181c' },
  { name: 'Ivory', value: '#efe9dc', swatch: '#efe9dc' },
  { name: 'Electric', value: '#1668ff', swatch: '#1668ff' },
  { name: 'Crimson', value: '#c81e2b', swatch: '#c81e2b' },
  { name: 'Teal', value: '#0e7c86', swatch: '#0e7c86' },
]

type Theme = 'ink' | 'studio' | 'electric'

const THEME_BG: Record<Theme, string> = {
  ink: 'radial-gradient(110% 90% at 50% 0%, #131c38 0%, #070b18 58%, #04060f 100%)',
  studio: 'radial-gradient(115% 95% at 50% 6%, #fffdf8 0%, #f3efe6 52%, #e3ddcf 100%)',
  electric: 'linear-gradient(120deg, #0c47c7 0%, #1668ff 42%, #00a8c9 78%, #0fa39b 100%)',
}

const BADGE_STYLES: Record<GlbModel['badge'], string> = {
  'Catalogue match': 'border-teal-bright/40 bg-teal-bright/10 text-teal-bright',
  Speciality: 'border-sun/40 bg-sun/10 text-sun',
  'Concept model': 'border-white/20 bg-white/10 text-white/70',
}

function prettify(name: string) {
  return name
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase())
}

function ToggleButton({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean
  onClick: () => void
  icon: typeof RotateCw
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition',
        active
          ? 'border-transparent bg-[linear-gradient(95deg,#0c47c7,#1668ff_55%,#0b8fb5)] text-white shadow-[0_10px_24px_-12px_rgba(22,104,255,0.9)]'
          : 'border-white/15 bg-white/5 text-white/75 hover:border-white/35 hover:text-white',
      )}
    >
      <Icon className="size-3.5" />
      {label}
    </button>
  )
}

export function Product3DStudio() {
  const reduce = useReducedMotion()
  const { openProduct } = useSiteActions()

  const [launched, setLaunched] = useState(false)
  const [modelId, setModelId] = useState(GLB_MODELS[0].id)
  const [finish, setFinish] = useState<string | null>(null)
  const [finishName, setFinishName] = useState('Original')
  const [autoRotate, setAutoRotate] = useState(!reduce)
  const [wireframe, setWireframe] = useState(false)
  const [hotspots, setHotspots] = useState(true)
  const [explode, setExplode] = useState(0)
  const [theme, setTheme] = useState<Theme>('ink')
  const [view, setView] = useState<{ preset: ViewPreset; nonce: number }>({ preset: 'iso', nonce: 0 })
  const [selectedPart, setSelectedPart] = useState<string | null>(null)

  const model = useMemo(
    () => GLB_MODELS.find((m) => m.id === modelId) ?? GLB_MODELS[0],
    [modelId],
  )

  // The studio opens by default: as the section approaches the viewport we
  // warm the Three.js chunk + default model and launch the viewer — no click
  // needed. Still fully lazy: nothing WebGL-related loads on initial pageview.
  const sectionRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        setLaunched(true)
        import('@/three/GlbViewer')
          .then((m) => m.preloadGlb(assetUrl(`models/${GLB_MODELS[0].file}`)))
          .catch(() => {})
      },
      { rootMargin: '400px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const linkedProduct = useMemo(
    () => (model.productId ? PRODUCTS.find((p) => p.id === model.productId) : undefined),
    [model],
  )

  const chooseModel = (id: string) => {
    setLaunched(true)
    setModelId(id)
    setSelectedPart(null)
    setView((v) => ({ preset: 'iso', nonce: v.nonce + 1 }))
  }

  const setPreset = (preset: ViewPreset) =>
    setView((v) => ({ preset, nonce: v.nonce + 1 }))

  return (
    <section ref={sectionRef} id="studio3d" aria-label="Interactive 3D product studio" className="relative overflow-hidden bg-[#070b18] py-20 lg:py-28">
      {/* Ambient motion-graphics backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="aurora-drift absolute -top-32 left-[8%] size-96 rounded-full bg-[#1668ff]/18 blur-3xl" />
        <div className="aurora-drift-rev absolute right-[6%] -bottom-40 size-[28rem] rounded-full bg-[#0fa3c9]/14 blur-3xl" />
        <div className="grid-lines-animated absolute inset-0 opacity-[0.05]" />
      </div>

      <div className="container-page relative">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-[0.65rem] font-bold tracking-[0.22em] text-teal-bright uppercase">
                Interactive 3D product studio
              </p>
              <h2 className="mt-4 text-4xl leading-[1.02] font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                Handle every product. <span className="text-gradient-bright">In 3D.</span>
              </h2>
              <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-white/65">
                Rotate real cord and harness models, pull them apart in exploded view, try colourways
                and click any part to inspect it — before you ever pick up the phone.
              </p>
            </div>
            <div className="hidden items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-semibold text-white/75 lg:inline-flex">
              <MousePointerClick className="size-4 text-sun" />
              Drag to rotate · Scroll to zoom · Click a part
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_340px]">
          {/* Viewer panel */}
          <Reveal className="min-w-0">
            <div className="w-full max-w-full overflow-hidden rounded-[1.75rem] border border-white/12 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]">
              <div
                className="relative aspect-[16/10] min-h-[340px] transition-[background] duration-700 sm:min-h-[420px]"
                style={{ backgroundImage: THEME_BG[theme] }}
              >
                {!launched ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-8 text-center">
                    <span className="orbit-slow relative flex size-16 items-center justify-center rounded-full border border-white/20 bg-white/8 text-white backdrop-blur">
                      <Boxes className="size-7" />
                    </span>
                    <div>
                      <p className="text-xl font-semibold tracking-tight text-white">
                        {GLB_MODELS.length} products, modelled in 3D
                      </p>
                      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-white/65">
                        Spin, zoom, explode and re-colour moulded cords, harness assemblies and cable
                        coils — right in your browser.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLaunched(true)}
                      className="btn-shine group inline-flex h-12 items-center gap-2 rounded-full bg-[linear-gradient(95deg,#0c47c7_0%,#1668ff_55%,#0b8fb5_100%)] px-6 text-sm font-bold text-white shadow-[0_18px_40px_-16px_rgba(22,104,255,0.95)] transition hover:-translate-y-0.5 hover:brightness-110"
                    >
                      <Play className="size-4 transition-transform group-hover:scale-110" />
                      Launch 3D viewer
                    </button>
                    <p className="font-mono text-[0.62rem] tracking-[0.18em] text-white/45 uppercase">
                      Loads on demand · No plug-ins
                    </p>
                  </div>
                ) : (
                  <Suspense
                    fallback={
                      <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-white/70">
                        Starting 3D viewer…
                      </div>
                    }
                  >
                    <GlbViewer
                      url={assetUrl(`models/${model.file}`)}
                      finish={finish}
                      autoRotate={autoRotate}
                      wireframe={wireframe}
                      explode={explode}
                      showHotspots={hotspots}
                      view={view}
                      selectedPart={selectedPart}
                      onPartSelect={setSelectedPart}
                    />
                  </Suspense>
                )}

                {/* Model title chip */}
                <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-2xl border border-white/15 bg-[#050915]/55 px-4 py-2.5 backdrop-blur-md">
                  <p className="text-[0.58rem] font-bold tracking-[0.2em] text-teal-bright uppercase">
                    {model.categoryLabel}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-white">{model.title}</p>
                </div>
                {selectedPart && (
                  <div className="pointer-events-none absolute top-4 right-4 z-10 hidden rounded-full border border-electric/50 bg-[#1668ff]/85 px-3.5 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur sm:block">
                    {prettify(selectedPart)}
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 bg-[#050915]/80 px-5 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[0.62rem] font-bold tracking-[0.18em] text-white/50 uppercase">
                    Finish
                  </span>
                  {FINISHES.map((f) => (
                    <button
                      key={f.name}
                      type="button"
                      title={`${f.name} finish`}
                      aria-label={`${f.name} finish`}
                      aria-pressed={finishName === f.name}
                      onClick={() => {
                        setFinish(f.value)
                        setFinishName(f.name)
                      }}
                      className={cn(
                        'size-7 rounded-full shadow-inner ring-2 ring-offset-2 ring-offset-[#050915] transition hover:scale-110',
                        finishName === f.name ? 'ring-white' : 'ring-white/15',
                      )}
                      style={{ background: f.swatch }}
                    />
                  ))}
                  <span className="text-xs font-semibold text-white/75">{finishName}</span>
                </div>

                <span className="hidden h-6 w-px bg-white/12 sm:block" aria-hidden="true" />

                <div className="flex flex-wrap items-center gap-2">
                  <ToggleButton active={autoRotate} onClick={() => setAutoRotate((v) => !v)} icon={RotateCw} label="Auto-rotate" />
                  <ToggleButton active={hotspots} onClick={() => setHotspots((v) => !v)} icon={Eye} label="Hotspots" />
                  <ToggleButton active={wireframe} onClick={() => setWireframe((v) => !v)} icon={Boxes} label="Wireframe" />
                </div>

                <label className="flex items-center gap-2.5">
                  <Layers className="size-4 text-teal-bright" />
                  <span className="font-mono text-[0.62rem] font-bold tracking-[0.18em] text-white/50 uppercase">
                    Exploded
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(explode * 100)}
                    onChange={(e) => setExplode(Number(e.target.value) / 100)}
                    aria-label="Exploded view amount"
                    className="w-28 accent-[#2bd4c8]"
                  />
                </label>

                <span className="hidden h-6 w-px bg-white/12 lg:block" aria-hidden="true" />

                <div className="flex flex-wrap items-center gap-2">
                  <Camera className="size-4 text-white/50" />
                  {(['iso', 'front', 'top'] as ViewPreset[]).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPreset(preset)}
                      aria-pressed={view.preset === preset}
                      className={cn(
                        'h-8 rounded-full px-3 text-xs font-bold capitalize transition',
                        view.preset === preset
                          ? 'bg-white text-[#0b1020]'
                          : 'border border-white/15 bg-white/5 text-white/70 hover:text-white',
                      )}
                    >
                      {preset}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setPreset('iso')}
                    aria-label="Reset camera view"
                    title="Reset view"
                    className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:text-white"
                  >
                    <RefreshCcw className="size-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Expand className="size-4 text-white/50" />
                  {(['ink', 'studio', 'electric'] as Theme[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTheme(t)}
                      aria-pressed={theme === t}
                      className={cn(
                        'h-8 rounded-full px-3 text-xs font-bold capitalize transition',
                        theme === t
                          ? 'bg-white text-[#0b1020]'
                          : 'border border-white/15 bg-white/5 text-white/70 hover:text-white',
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Model rail + info */}
          <Reveal delay={0.08} className="min-w-0">
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-[1.75rem] border border-white/12 bg-white/[0.04] p-3 backdrop-blur">
                <div className="max-h-[340px] space-y-1.5 overflow-y-auto pr-1 lg:max-h-[398px]">
                  {GLB_MODELS.map((m, i) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => chooseModel(m.id)}
                      aria-pressed={m.id === modelId}
                      className={cn(
                        'group flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition',
                        m.id === modelId
                          ? 'border-electric/60 bg-[linear-gradient(95deg,rgba(12,71,199,0.35),rgba(15,163,155,0.18))] shadow-[0_16px_36px_-20px_rgba(22,104,255,0.9)]'
                          : 'border-transparent hover:border-white/15 hover:bg-white/6',
                      )}
                    >
                      <span
                        className={cn(
                          'font-mono text-[0.62rem] font-bold tracking-widest',
                          m.id === modelId ? 'text-teal-bright' : 'text-white/40',
                        )}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-bold text-white">{m.title}</span>
                        <span className="block text-xs text-white/50">{m.categoryLabel}</span>
                      </span>
                      <span
                        className={cn(
                          'shrink-0 rounded-full border px-2 py-0.5 font-mono text-[0.55rem] font-bold tracking-wider uppercase',
                          BADGE_STYLES[m.badge],
                        )}
                      >
                        {m.badge}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex-1 rounded-[1.75rem] border border-white/12 bg-white/[0.04] p-5 backdrop-blur">
                <p className="flex items-center gap-2 font-mono text-[0.62rem] font-bold tracking-[0.2em] text-sun uppercase">
                  <Sparkles className="size-3.5" />
                  {selectedPart ? `Inspecting · ${prettify(selectedPart)}` : 'No part selected'}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{model.blurb}</p>
                <p className="mt-3 text-xs leading-relaxed text-white/45">
                  {selectedPart
                    ? 'The highlighted part glows electric blue. Use Exploded to separate every component, or switch finishes to preview a colourway.'
                    : 'Tip: numbered hotspots mark the key components — click one, or click any part of the model directly.'}
                </p>
                {linkedProduct ? (
                  <button
                    type="button"
                    onClick={() => openProduct(linkedProduct)}
                    className="btn-shine group mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-sun px-5 text-sm font-bold text-ink shadow-[0_16px_36px_-16px_rgba(255,210,63,0.9)] transition hover:-translate-y-0.5"
                  >
                    View {linkedProduct.shortName} specs
                    <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                ) : (
                  <p className="mt-5 rounded-2xl border border-dashed border-white/20 px-4 py-3 text-xs leading-relaxed text-white/55">
                    Representative 3D preview — {model.badge === 'Concept model' ? 'not a listed Ragam product.' : 'made to order on enquiry.'}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <p className="mt-6 text-center font-mono text-[0.62rem] tracking-[0.18em] text-white/35 uppercase">
            Interactive previews for illustration · Production specs confirmed per enquiry
          </p>
        </Reveal>
      </div>
    </section>
  )
}
