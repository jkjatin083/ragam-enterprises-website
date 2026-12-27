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

export function CapabilityMarquee() {
  // Repeat the reversed list several times so the -50% loop stays seamless
  // even on ultrawide viewports.
  const half = [...ITEMS].reverse()
  const loop = [...half, ...half, ...half, ...half]

  return (
    <section
      aria-label="Ragam product capabilities"
      className="relative z-20 -mt-4 -mb-2 bg-[#070b18] py-3"
    >
      {/* Single ink band drifting right with teal dot separators. The ink
          wrapper overlaps the hero's bottom edge so the tilted band sits
          flush against the film with no paper showing through. */}
      <div className="relative rotate-[0.75deg] scale-[1.04] overflow-hidden bg-[#070b18] py-3.5 text-white shadow-[0_24px_54px_-28px_rgba(7,11,24,0.85)]">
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
        <div className="marquee-track-reverse">
          {loop.map((item, i) => (
            <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-7 pr-7">
              <span className="font-mono text-[0.66rem] font-semibold tracking-[0.22em] text-white/72 uppercase">
                {item}
              </span>
              <span className="relative flex size-2 items-center justify-center" aria-hidden="true">
                <span className="absolute inline-flex size-2 rounded-full bg-teal-bright/40" />
                <span className="relative inline-flex size-1 rounded-full bg-teal-bright" />
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
