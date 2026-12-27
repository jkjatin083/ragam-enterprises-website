const ITEMS = [
  '2-Pin Power Cords',
  '3-Pin Power Cords',
  'Computer Cords',
  'Audio & Video Cords',
  'Plastic Power Cords',
  'Wiring Harness',
  'Multi-Core PVC Cables',
  'Ribbon Cables',
  'Custom Moulding',
]

function MarqueeRow({
  items,
  reverse = false,
  variant = 'bright',
}: {
  items: string[]
  reverse?: boolean
  variant?: 'bright' | 'dark'
}) {
  return (
    <div className={reverse ? 'marquee-track-reverse' : 'marquee-track'}>
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-7 pr-7">
          <span
            className={
              variant === 'bright'
                ? 'font-mono text-[0.7rem] font-bold tracking-[0.2em] text-white uppercase sm:text-[0.76rem]'
                : 'font-mono text-[0.66rem] font-semibold tracking-[0.22em] text-white/72 uppercase'
            }
          >
            {item}
          </span>
          {variant === 'bright' ? (
            <span
              className="size-1.5 rotate-45 bg-sun shadow-[0_0_12px_rgba(255,210,63,0.95)]"
              aria-hidden="true"
            />
          ) : (
            <span className="relative flex size-2 items-center justify-center" aria-hidden="true">
              <span className="absolute inline-flex size-2 rounded-full bg-teal-bright/40" />
              <span className="relative inline-flex size-1 rounded-full bg-teal-bright" />
            </span>
          )}
        </span>
      ))}
    </div>
  )
}

export function CapabilityMarquee() {
  const brightLoop = [...ITEMS, ...ITEMS]
  const darkLoop = [...ITEMS.slice().reverse(), ...ITEMS.slice().reverse()]

  return (
    <section
      aria-label="Ragam product capabilities"
      className="relative z-10 -mt-2 -mb-2 overflow-hidden py-3"
    >
      {/* Row 1 — bright electric band, drifting left */}
      <div className="bg-bright-marquee relative -rotate-[0.9deg] scale-[1.04] overflow-hidden py-4 text-white shadow-[0_26px_60px_-28px_rgba(22,104,255,0.8)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent)]"
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0c47c7] to-transparent sm:w-32"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0fa39b] to-transparent sm:w-32"
          aria-hidden="true"
        />
        <MarqueeRow items={brightLoop} variant="bright" />
      </div>

      {/* Row 2 — ink band, drifting the other way */}
      <div className="relative -mt-4 rotate-[0.75deg] scale-[1.04] overflow-hidden bg-[#070b18] py-3.5 text-white shadow-[0_24px_54px_-28px_rgba(7,11,24,0.85)]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(43,212,200,0.5),rgba(255,224,102,0.55),rgba(43,212,200,0.5),transparent)]"
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#070b18] to-transparent sm:w-32"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#070b18] to-transparent sm:w-32"
          aria-hidden="true"
        />
        <MarqueeRow items={darkLoop} variant="dark" reverse />
      </div>
    </section>
  )
}
