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
  const loop = [...ITEMS, ...ITEMS]
  return (
    <div
      className="bg-bright-marquee relative overflow-hidden py-4 text-white"
      aria-label="Ragam product capabilities"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0c47c7] to-transparent sm:w-28"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0fa39b] to-transparent sm:w-28"
        aria-hidden="true"
      />
      <div className="marquee-track items-center gap-8">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-8">
            <span className="font-mono text-[0.7rem] font-semibold tracking-[0.18em] text-white uppercase sm:text-[0.74rem]">
              {item}
            </span>
            <span className="size-1.5 rotate-45 bg-sun shadow-[0_0_12px_rgba(255,210,63,0.9)]" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}
