import { useEffect, useId, useRef } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'

import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/*  SpotlightCard — cursor-tracking radial glow over cards             */
/* ------------------------------------------------------------------ */

export function SpotlightCard({
  children,
  className,
  spot = 'rgba(120, 190, 255, 0.16)',
}: {
  children: ReactNode
  className?: string
  spot?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    el.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={cn('spotlight-card', className)}
      style={{ '--spot': spot } as CSSProperties}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  RotatingBadge — circular text stamp that slowly rotates            */
/* ------------------------------------------------------------------ */

export function RotatingBadge({
  text,
  center,
  className,
  duration = '22s',
}: {
  text: string
  center?: ReactNode
  className?: string
  duration?: string
}) {
  const rawId = useId()
  const pathId = `badge-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <div
      aria-hidden="true"
      className={cn('relative inline-flex items-center justify-center', className)}
    >
      <svg
        viewBox="0 0 100 100"
        className="orbit-slow absolute inset-0 size-full"
        style={{ animationDuration: duration }}
      >
        <defs>
          <path
            id={pathId}
            d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
            fill="none"
          />
        </defs>
        <text className="fill-current font-mono text-[7.4px] font-semibold tracking-[0.14em] uppercase">
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      {center ? (
        <span className="relative z-10 inline-flex items-center justify-center">{center}</span>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  WireTrace — circuit trace illustration with travelling current     */
/* ------------------------------------------------------------------ */

const TRACES = [
  { d: 'M0 62 H138 Q160 62 160 84 V178 Q160 200 182 200 H320', tone: '#2bd4c8', speed: 'current-flow' },
  { d: 'M600 42 H472 Q450 42 450 64 V128 Q450 150 428 150 H300', tone: '#ffe066', speed: 'current-flow-slow' },
  { d: 'M0 322 H118 Q140 322 140 300 V242 Q140 220 162 220 H264', tone: '#ffd23f', speed: 'current-flow-slow' },
  { d: 'M600 352 H502 Q480 352 480 330 V282 Q480 260 458 260 H360', tone: '#4d9bff', speed: 'current-flow' },
] as const

const TRACE_NODES: [number, number][] = [
  [320, 200],
  [300, 150],
  [264, 220],
  [360, 260],
  [182, 200],
  [428, 150],
]

export function WireTrace({
  className,
  stroke = 'rgba(120, 170, 255, 0.42)',
}: {
  className?: string
  stroke?: string
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 400"
      fill="none"
      className={cn('pointer-events-none', className)}
    >
      <g stroke={stroke} strokeWidth="1" strokeOpacity="0.32">
        <path d="M0 62 H138 Q160 62 160 84 V178 Q160 200 182 200 H320" />
        <path d="M600 42 H472 Q450 42 450 64 V128 Q450 150 428 150 H300" />
        <path d="M0 322 H118 Q140 322 140 300 V242 Q140 220 162 220 H264" />
        <path d="M600 352 H502 Q480 352 480 330 V282 Q480 260 458 260 H360" />
        <path d="M224 400 V342 Q224 320 246 320 H310" />
        <path d="M408 0 V70 Q408 92 386 92 H326" />
        <path d="M520 0 V92 Q520 112 540 112 H600" />
        <path d="M0 208 H44 Q64 208 64 188 V132" />
      </g>
      <g fill="none" strokeWidth="2" strokeLinecap="round">
        {TRACES.map((trace) => (
          <path
            key={trace.d}
            d={trace.d}
            pathLength={100}
            stroke={trace.tone}
            className={trace.speed}
          />
        ))}
      </g>
      <g fill={stroke}>
        {TRACE_NODES.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="5.5" fillOpacity="0.18" />
            <circle cx={cx} cy={cy} r="2.4" />
          </g>
        ))}
        <circle cx="310" cy="320" r="2.4" />
        <circle cx="326" cy="92" r="2.4" />
        <circle cx="64" cy="132" r="2.4" />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  HeroParticles — lightweight constellation canvas for the hero      */
/* ------------------------------------------------------------------ */

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  tint: string
  phase: number
  depth: number
}

const PARTICLE_PALETTE = [
  '190, 240, 255',
  '43, 212, 200',
  '120, 170, 255',
  '255, 224, 130',
  '240, 193, 148',
]

export function HeroParticles({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (reduce) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let visible = true
    let w = 0
    let h = 0
    let particles: Particle[] = []
    const pointer = { x: -9999, y: -9999, active: false }

    const seed = () => {
      const count = Math.max(22, Math.min(58, Math.round((w * h) / 30000)))
      particles = Array.from({ length: count }, () => {
        const depth = 0.4 + Math.random() * 0.6
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.34 * depth,
          vy: (Math.random() - 0.5) * 0.34 * depth,
          r: 0.7 + Math.random() * 1.9 * depth,
          tint: PARTICLE_PALETTE[Math.floor(Math.random() * PARTICLE_PALETTE.length)],
          phase: Math.random() * Math.PI * 2,
          depth,
        }
      })
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = Math.max(1, rect.width)
      h = Math.max(1, rect.height)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
    }

    const onPointerReset = () => {
      pointer.active = false
      pointer.x = -9999
      pointer.y = -9999
    }

    const draw = (time: number) => {
      raf = requestAnimationFrame(draw)
      if (!visible) return
      ctx.clearRect(0, 0, w, h)
      const maxLink = Math.min(148, Math.max(96, Math.min(w, h) * 0.17))

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const dist = Math.hypot(dx, dy)
          if (dist > 0.5 && dist < 150) {
            const force = (1 - dist / 150) * 0.3 * p.depth
            p.x += (dx / dist) * force
            p.y += (dy / dist) * force
          }
        }
        if (p.x < -12) p.x = w + 12
        if (p.x > w + 12) p.x = -12
        if (p.y < -12) p.y = h + 12
        if (p.y > h + 12) p.y = -12
      }

      ctx.lineWidth = 1
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq < maxLink * maxLink) {
            const alpha = (1 - Math.sqrt(distSq) / maxLink) * 0.17
            ctx.strokeStyle = `rgba(150, 210, 255, ${alpha.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      if (pointer.active) {
        for (const p of particles) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const dist = Math.hypot(dx, dy)
          if (dist < 190) {
            const alpha = (1 - dist / 190) * 0.36
            ctx.strokeStyle = `rgba(255, 224, 130, ${alpha.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.stroke()
          }
        }
      }

      for (const p of particles) {
        const twinkle = 0.55 + 0.45 * Math.sin(time * 0.0012 + p.phase)
        const alpha = (0.3 + 0.5 * p.depth) * twinkle
        if (p.r > 1.9) {
          ctx.fillStyle = `rgba(${p.tint}, ${(alpha * 0.16).toFixed(3)})`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.fillStyle = `rgba(${p.tint}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    resize()
    raf = requestAnimationFrame(draw)

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
      },
      { threshold: 0.02 },
    )
    intersectionObserver.observe(canvas)

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('blur', onPointerReset)
    document.documentElement.addEventListener('pointerleave', onPointerReset)

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('blur', onPointerReset)
      document.documentElement.removeEventListener('pointerleave', onPointerReset)
    }
  }, [reduce])

  if (reduce) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 size-full', className)}
    />
  )
}
