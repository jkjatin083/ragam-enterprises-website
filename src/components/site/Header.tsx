import { useEffect, useRef, useState } from 'react'
import type { FocusEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  Cable,
  ChevronDown,
  FileText,
  Menu,
  Phone,
  PlugZap,
  Search,
  ShieldCheck,
  Sparkles,
  Waypoints,
  type LucideIcon,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { COMPANY, PRODUCTS, type CategoryId, type Product } from '@/lib/data'
import { useEnquiry } from '@/lib/enquiry'
import { useSiteActions } from '@/lib/site-context'
import { assetUrl, cn } from '@/lib/utils'
import { RagamLogo } from './Logo'
import { WireTrace } from './MotionGraphics'

const NAV_LINKS = [
  { href: '#capabilities', id: 'capabilities', label: 'Capabilities' },
  { href: '#customise', id: 'customise', label: 'Customisation' },
  { href: '#quality', id: 'quality', label: 'Quality' },
  { href: '#about', id: 'about', label: 'About' },
  { href: '#contact', id: 'contact', label: 'Contact' },
] as const

const SPY_IDS = ['home', 'products', ...NAV_LINKS.map((link) => link.id)] as const

const CATEGORY_LINKS: {
  id: CategoryId
  label: string
  note: string
  icon: LucideIcon
  tile: string
}[] = [
  {
    id: 'power-cords',
    label: 'Power cords',
    note: 'Moulded, supply, extension & DC cords',
    icon: PlugZap,
    tile: 'from-electric to-aqua',
  },
  {
    id: 'wiring-harness',
    label: 'Wiring harness',
    note: 'Appliance, harness cord & connector assemblies',
    icon: Cable,
    tile: 'from-sun to-tangerine text-ink',
  },
  {
    id: 'wires-cables',
    label: 'Wires & cables',
    note: 'Multi-core, ribbon, AV, computer & USB cables',
    icon: Waypoints,
    tile: 'from-grape to-magenta',
  },
]

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

function Thumb({ product, className }: { product: Product; className?: string }) {
  return (
    <span
      className={cn(
        'relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line/80',
        product.blend ? 'product-media bg-[#f3efe7]' : 'bg-mist',
        className,
      )}
    >
      <img
        src={assetUrl(product.imageSmall)}
        alt=""
        loading="lazy"
        decoding="async"
        className={cn(
          'size-full object-cover',
          product.blend && 'object-contain p-1 mix-blend-multiply',
        )}
      />
    </span>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  // Hover opens the mega menu; the first click after a hover-open pins it open
  // instead of immediately toggling it shut.
  const hoverOpenedRef = useRef(false)
  const reduce = useReducedMotion()
  const { count, setOpen: setEnquiryOpen } = useEnquiry()
  const { openProduct, openSearch } = useSiteActions()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: highlight the nav pill matching the section crossing the viewport center.
  useEffect(() => {
    const sections = SPY_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === 'home' ? null : entry.target.id)
          }
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // Close the mega menu on Escape or a pointer press outside the header.
  useEffect(() => {
    if (!productsOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        hoverOpenedRef.current = false
        setProductsOpen(false)
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        hoverOpenedRef.current = false
        setProductsOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [productsOpen])

  const closeProducts = () => {
    hoverOpenedRef.current = false
    setProductsOpen(false)
  }

  const goToCategory = (id: CategoryId) => {
    closeProducts()
    setMobileOpen(false)
    window.dispatchEvent(new CustomEvent('ragam:filter', { detail: id }))
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const seeAllProducts = () => {
    closeProducts()
    window.dispatchEvent(new CustomEvent('ragam:filter', { detail: 'all' }))
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const openAndClose = (product: Product) => {
    closeProducts()
    setMobileOpen(false)
    openProduct(product)
  }

  const handleHeaderBlur = (event: FocusEvent<HTMLElement>) => {
    if (productsOpen && !event.currentTarget.contains(event.relatedTarget as Node | null)) {
      closeProducts()
    }
  }

  const featuredProducts = PRODUCTS.slice(0, 5)
  const productsActive = productsOpen || activeId === 'products'

  return (
    <>
      {/* Utility strip */}
      <div className="relative z-40 bg-[#060915] text-white/60">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[0.7rem] font-medium tracking-wide">
          <p className="flex min-w-0 items-center gap-2.5 truncate">
            <span className="relative flex size-2 shrink-0 items-center justify-center">
              <span className="pulse-ring absolute inline-flex size-2 rounded-full bg-teal-bright/70" />
              <span className="relative inline-flex size-1 rounded-full bg-teal-bright" />
            </span>
            <span className="truncate">
              Manufacturing power cords, wires &amp; wire harnesses in New Delhi since{' '}
              <span className="text-white/90">1983</span>
            </span>
          </p>
          <div className="hidden shrink-0 items-center gap-5 sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-teal-bright" />
              GST-verified manufacturer
            </span>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 text-white/80 transition hover:text-teal-bright"
            >
              <Phone className="size-3" />
              {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Floating glass pill menubar — always off-white */}
      <header
        ref={headerRef}
        onMouseLeave={closeProducts}
        onBlur={handleHeaderBlur}
        className="sticky top-0 z-40 bg-[linear-gradient(180deg,rgba(245,242,236,0.96)_0%,rgba(245,242,236,0.86)_62%,rgba(245,242,236,0)_100%)] px-3 pt-3 pb-2 sm:px-4 lg:px-6"
      >
        <div
          className={cn(
            'relative flex items-center justify-between gap-2 rounded-[1.6rem] border border-ink/10 bg-paper/88 px-2.5 text-ink shadow-[0_18px_46px_-32px_rgba(11,16,32,0.42),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-2xl backdrop-saturate-150 transition-[height,background-color,box-shadow] duration-500 sm:px-3 xl:px-4',
            scrolled
              ? 'h-[60px] bg-paper/94 shadow-[0_24px_56px_-28px_rgba(11,16,32,0.5),inset_0_1px_0_rgba(255,255,255,0.85)]'
              : 'h-[70px]',
          )}
        >
          {/* Brand */}
          <a
            href="#home"
            aria-label="Ragam Enterprises — power cord and wire harness manufacturer in New Delhi"
            onClick={closeProducts}
            className="group shrink-0 rounded-lg transition-transform duration-500 hover:scale-[1.02]"
          >
            <RagamLogo compact={scrolled} />
          </a>

          {/* Primary nav in a recessed capsule with a sliding active pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center rounded-full border border-ink/8 bg-ink/[0.045] p-1 shadow-[inset_0_1px_2px_rgba(11,16,32,0.07)] lg:flex"
          >
            <div
              className="relative"
              onMouseEnter={() => {
                hoverOpenedRef.current = true
                setProductsOpen(true)
              }}
            >
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-haspopup="true"
                aria-controls="products-mega-menu"
                onClick={() => {
                  if (hoverOpenedRef.current) {
                    hoverOpenedRef.current = false
                    setProductsOpen(true)
                  } else {
                    setProductsOpen((open) => !open)
                  }
                }}
                className={cn(
                  'relative inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-[0.8rem] font-semibold transition-colors duration-300 xl:px-3.5 xl:text-[0.875rem] 2xl:text-[0.92rem]',
                  productsActive ? 'text-ink' : 'text-ink/62 hover:text-ink',
                )}
              >
                {productsActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-white shadow-[0_10px_22px_-14px_rgba(11,16,32,0.5)] ring-1 ring-ink/5"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10">Products</span>
                <ChevronDown
                  className={cn(
                    'relative z-10 size-3.5 transition-transform duration-300',
                    productsOpen && 'rotate-180',
                  )}
                />
              </button>
            </div>

            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  onMouseEnter={closeProducts}
                  className={cn(
                    'relative inline-flex h-9 items-center rounded-full px-2.5 text-[0.8rem] font-semibold transition-colors duration-300 xl:px-3.5 xl:text-[0.875rem] 2xl:text-[0.92rem]',
                    isActive ? 'text-ink' : 'text-ink/62 hover:text-ink',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-white shadow-[0_10px_22px_-14px_rgba(11,16,32,0.5)] ring-1 ring-ink/5"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              )
            })}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search products and sections"
              className="group inline-flex h-10 items-center gap-2 rounded-full border border-ink/10 bg-white/75 px-2.5 text-xs font-semibold text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-300 hover:border-electric/40 hover:bg-white hover:text-electric-deep sm:px-3"
            >
              <Search className="size-4 transition-transform duration-300 group-hover:scale-110" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="hidden rounded-md border border-ink/10 bg-paper px-1.5 py-0.5 font-mono text-[0.6rem] tracking-wide text-ink/50 xl:inline">
                ⌘K
              </kbd>
            </button>

            <Button
              type="button"
              size="sm"
              onClick={() => setEnquiryOpen(true)}
              aria-label={count > 0 ? `Open enquiry list, ${count} item${count === 1 ? '' : 's'}` : 'Open enquiry list'}
              className="btn-shine h-10 gap-2 rounded-full border-0 bg-[linear-gradient(95deg,#0c47c7_0%,#1668ff_55%,#0b8fb5_100%)] px-3.5 text-white shadow-[0_14px_30px_-14px_rgba(22,104,255,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:px-4"
            >
              <FileText className="size-3.5" />
              <span className="hidden sm:inline">Enquiry</span>
              {count > 0 && (
                <span
                  key={count}
                  className="count-pop inline-flex size-5 items-center justify-center rounded-full bg-white text-[0.65rem] font-bold text-electric-deep"
                >
                  {count}
                </span>
              )}
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink/10 bg-white/75 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition hover:border-ink/25 hover:bg-white lg:hidden"
            >
              <Menu className="size-4.5" />
            </button>
          </div>

        </div>

        {/* Products mega menu */}
        <AnimatePresence>
          {productsOpen && (
            <motion.div
              id="products-mega-menu"
              initial={reduce ? false : { opacity: 0, y: 10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.985 }}
              transition={{ duration: 0.26, ease: EASE }}
              className="absolute inset-x-3 top-full z-50 mt-0.5 origin-top sm:inset-x-4 lg:inset-x-6"
            >
              <div className="overflow-hidden rounded-[1.9rem] border border-ink/10 bg-white/94 shadow-[0_46px_110px_-34px_rgba(11,16,32,0.6)] backdrop-blur-2xl backdrop-saturate-150">
                <div className="grid lg:grid-cols-[1.05fr_0.98fr_0.88fr]">
                  {/* Browse by range */}
                  <div className="border-b border-line/70 bg-mist/60 p-4 sm:p-5 lg:border-r lg:border-b-0">
                    <div className="flex items-center justify-between px-1">
                      <p className="eyebrow text-[0.6rem] text-muted-foreground/80">
                        Browse by range
                      </p>
                      <span className="font-mono text-[0.6rem] text-muted-foreground/60">
                        3 families
                      </span>
                    </div>
                    <div className="mt-3 flex flex-col gap-1">
                      {CATEGORY_LINKS.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => goToCategory(cat.id)}
                          className="group flex items-center justify-between gap-3 rounded-2xl px-3 py-3 text-left transition-all duration-300 hover:bg-white hover:shadow-[0_16px_34px_-24px_rgba(11,16,32,0.55)]"
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={cn(
                                'inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-[0_10px_20px_-12px_rgba(11,16,32,0.6)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3',
                                cat.tile,
                              )}
                            >
                              <cat.icon className="size-[1.1rem]" />
                            </span>
                            <span>
                              <span className="block text-sm font-bold tracking-[-0.01em] text-ink">
                                {cat.label}
                              </span>
                              <span className="mt-0.5 block text-xs text-muted-foreground">
                                {cat.note}
                              </span>
                            </span>
                          </span>
                          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric" />
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={seeAllProducts}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-electric-deep"
                    >
                      See all {PRODUCTS.length} featured products
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>

                  {/* Popular products */}
                  <div className="border-b border-line/70 p-4 sm:p-5 lg:border-r lg:border-b-0">
                    <div className="flex items-center justify-between px-1">
                      <p className="eyebrow text-[0.6rem] text-muted-foreground/80">
                        Popular products
                      </p>
                      <span className="font-mono text-[0.6rem] text-muted-foreground/60">
                        Top 5
                      </span>
                    </div>
                    <div className="mt-3 flex flex-col gap-0.5">
                      {featuredProducts.map((p, i) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => openAndClose(p)}
                          className="group flex items-center gap-3 rounded-2xl px-2 py-2 text-left transition-colors duration-300 hover:bg-mist"
                        >
                          <Thumb
                            product={p}
                            className="size-11 rounded-xl transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[0.8125rem] font-semibold text-ink transition-colors group-hover:text-electric-deep">
                              {p.shortName}
                            </span>
                            <span className="mt-0.5 block truncate text-[0.7rem] text-muted-foreground">
                              {p.tagline}
                            </span>
                          </span>
                          <span className="font-mono text-[0.6rem] text-muted-foreground/45">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Customisation promo */}
                  <div className="relative overflow-hidden bg-[radial-gradient(120%_120%_at_0%_0%,#1c2d63_0%,#0c1226_56%,#070b18_100%)] p-5 text-white sm:p-6">
                    <div
                      className="pointer-events-none absolute inset-0 grid-lines opacity-50"
                      aria-hidden="true"
                    />
                    <div
                      className="dot-grid-light pointer-events-none absolute inset-0 opacity-40"
                      aria-hidden="true"
                    />
                    <WireTrace
                      className="pointer-events-none absolute -right-16 -bottom-10 h-52 w-72 opacity-70"
                      stroke="rgba(140, 190, 255, 0.55)"
                    />
                    <div className="relative flex h-full flex-col">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sun/30 bg-sun/10 px-3 py-1 font-mono text-[0.58rem] font-semibold tracking-[0.16em] text-sun uppercase">
                        <Sparkles className="size-3" />
                        Customisation
                      </span>
                      <h3 className="mt-4 max-w-[15rem] font-display text-[1.45rem] leading-[1.08] font-semibold tracking-[-0.035em]">
                        Have a drawing or a sample?
                      </h3>
                      <p className="mt-2.5 max-w-[17rem] text-xs leading-relaxed text-white/62">
                        Send length, connector, colour and quantity. We confirm tooling, lead time
                        and a sample plan before production.
                      </p>
                      <Button
                        asChild
                        size="sm"
                        className="btn-shine mt-5 h-10 w-fit gap-2 rounded-full border-0 bg-[linear-gradient(95deg,#0c47c7_0%,#1668ff_52%,#0b8fb5_100%)] px-4 text-white shadow-[0_16px_34px_-16px_rgba(22,104,255,0.95)] hover:brightness-110"
                      >
                        <a href="#customise" onClick={closeProducts}>
                          Build a custom cord
                          <ArrowRight className="size-3.5" />
                        </a>
                      </Button>
                      <a
                        href={COMPANY.indiaMartUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-3 inline-flex w-fit items-center gap-1 text-[0.7rem] font-semibold text-copper-light transition hover:text-white"
                      >
                        Or message us on IndiaMART
                        <ArrowUpRight className="size-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Bottom strip */}
                <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-line/70 bg-paper/70 px-5 py-3 text-[0.72rem] text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="size-3.5 text-teal-deep" />
                    GST-verified manufacturer · 36 products listed on IndiaMART
                  </span>
                  <span className="hidden items-center gap-3 font-mono text-[0.6rem] tracking-[0.12em] uppercase sm:inline-flex">
                    <span>Est. 1983</span>
                    <span className="size-1 rounded-full bg-ink/20" />
                    <span>Narela, New Delhi</span>
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile navigation */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          className="w-[92%] max-w-sm gap-0 overflow-y-auto border-r border-ink/10 bg-paper p-0 [&>*]:shrink-0"
        >
          <SheetHeader className="relative overflow-hidden border-b border-line/70 bg-[radial-gradient(120%_130%_at_0%_0%,#1c2d63_0%,#0c1226_58%,#070b18_100%)] p-6 pb-6 text-white">
            <div
              className="pointer-events-none absolute inset-0 grid-lines opacity-60"
              aria-hidden="true"
            />
            <div
              className="aurora-drift pointer-events-none absolute -top-10 -right-8 size-44 rounded-full bg-[radial-gradient(circle,rgba(43,212,200,0.4),transparent_65%)] blur-2xl"
              aria-hidden="true"
            />
            <SheetTitle asChild>
              <span className="relative inline-block">
                <RagamLogo onDark />
              </span>
            </SheetTitle>
            <SheetDescription className="relative pt-3 text-sm leading-relaxed text-white/65">
              Power cords, wire harnesses &amp; PVC cables — manufactured in Narela, New Delhi since
              1983.
            </SheetDescription>
          </SheetHeader>

          <div className="px-4 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                openSearch()
              }}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-sm font-semibold text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition hover:border-electric/40 hover:text-electric-deep"
            >
              <span className="inline-flex items-center gap-2.5">
                <Search className="size-4" />
                Search products &amp; sections
              </span>
              <kbd className="rounded-md border border-ink/10 bg-paper px-1.5 py-0.5 font-mono text-[0.6rem] text-ink/50">
                ⌘K
              </kbd>
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col px-4 pt-2">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-center justify-between border-b border-line/70 px-2 py-3.5 transition-colors hover:text-electric-deep"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.62rem] font-semibold text-muted-foreground/60">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-xl font-semibold tracking-[-0.03em]">
                    {link.label}
                  </span>
                </span>
                <span className="inline-flex size-8 items-center justify-center rounded-full border border-line bg-white text-ink/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-electric/40 group-hover:text-electric">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            ))}
          </nav>

          <div className="px-5 pt-5">
            <p className="eyebrow px-1 pb-2 text-muted-foreground">Product range</p>
            <div className="flex flex-col gap-1.5">
              {CATEGORY_LINKS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => goToCategory(cat.id)}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-line/80 bg-white px-3.5 py-3 text-left transition hover:border-electric/30 hover:shadow-[0_14px_30px_-24px_rgba(22,104,255,0.6)]"
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        'inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm',
                        cat.tile,
                      )}
                    >
                      <cat.icon className="size-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{cat.label}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {cat.note}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-teal transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              ))}
            </div>
          </div>

          <div className="px-5 pt-5">
            <p className="eyebrow px-1 pb-2 text-muted-foreground">Popular products</p>
            <div className="flex flex-col gap-1">
              {featuredProducts.slice(0, 4).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => openAndClose(p)}
                  className="flex items-center gap-3 rounded-2xl px-2 py-2 text-left transition hover:bg-white"
                >
                  <Thumb product={p} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{p.shortName}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {p.tagline}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2 border-t border-line/70 bg-white/70 p-5">
            <Button asChild size="lg">
              <a href={COMPANY.phoneHref}>
                <Phone className="size-4" />
                Call now
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => {
                setMobileOpen(false)
                setEnquiryOpen(true)
              }}
            >
              <FileText className="size-4" />
              Enquiry
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
