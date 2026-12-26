import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  ChevronDown,
  FileText,
  Menu,
  Phone,
  Search,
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

const NAV_LINKS = [
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#customise', label: 'Customisation' },
  { href: '#quality', label: 'Quality' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

const CATEGORY_LINKS: { id: CategoryId; label: string; note: string; dot: string }[] = [
  { id: 'power-cords', label: 'Power cords', note: '2-pin, 3-pin, computer, A/V & plastic', dot: 'bg-electric' },
  { id: 'wiring-harness', label: 'Wiring harness', note: 'Appliance & multi-colour assemblies', dot: 'bg-tangerine' },
  { id: 'wires-cables', label: 'Wires & cables', note: 'Multi-core PVC & ribbon cables', dot: 'bg-grape' },
]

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
  const { count, setOpen: setEnquiryOpen } = useEnquiry()
  const { openProduct, openSearch } = useSiteActions()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goToCategory = (id: CategoryId) => {
    setProductsOpen(false)
    setMobileOpen(false)
    window.dispatchEvent(new CustomEvent('ragam:filter', { detail: id }))
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const openAndClose = (product: Product) => {
    setProductsOpen(false)
    setMobileOpen(false)
    openProduct(product)
  }

  const featuredProducts = PRODUCTS.slice(0, 5)

  return (
    <>
      {/* Utility strip */}
      <div className="relative z-40 bg-[#070a15] text-white/60">
        <div className="container-page flex h-9 items-center justify-between gap-4 text-[0.7rem] font-medium tracking-wide">
          <p className="truncate">
            Manufacturing power cords, wires & wire harnesses in New Delhi since{' '}
            <span className="text-white/85">1983</span>
          </p>
          <div className="hidden items-center gap-5 sm:flex">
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

      {/* Sticky header */}
      <header
        className={cn(
          'sticky top-0 z-40 transition-all duration-300',
          scrolled
            ? 'border-b border-line/70 bg-paper/88 text-ink shadow-[0_14px_40px_-30px_rgba(11,16,32,0.45)] backdrop-blur-xl'
            : 'border-b border-white/6 bg-[#090d1c] text-white',
        )}
      >
        <div
          className={cn(
            'container-page flex items-center justify-between gap-4 transition-all duration-300',
            scrolled ? 'h-[68px]' : 'h-[82px]',
          )}
        >
          <a
            href="#home"
            aria-label="Ragam Enterprises — power cord and wire harness manufacturer in New Delhi"
            className="shrink-0 rounded-lg"
          >
            <RagamLogo onDark={!scrolled} compact={scrolled} />
          </a>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary navigation">
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-haspopup="true"
                onClick={() => setProductsOpen((v) => !v)}
                className={cn(
                  'animated-underline inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-base font-semibold transition-colors',
                  scrolled ? 'text-ink/80 hover:bg-ink/5 hover:text-ink' : 'text-white/80 hover:bg-white/8 hover:text-white',
                )}
              >
                Products
                <ChevronDown
                  className={cn('size-4 transition-transform duration-200', productsOpen && 'rotate-180')}
                />
              </button>

              {productsOpen && (
                <div className="absolute top-full left-0 pt-3">
                  <div className="grid w-[600px] grid-cols-[1.02fr_0.98fr] gap-2 rounded-[1.6rem] border border-line bg-white p-3 text-ink shadow-[0_36px_90px_-36px_rgba(11,16,32,0.5)]">
                    <div className="rounded-2xl bg-mist p-3">
                      <p className="eyebrow px-2 pt-1 text-muted-foreground">Browse by range</p>
                      <div className="mt-2 flex flex-col gap-1">
                        {CATEGORY_LINKS.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => goToCategory(cat.id)}
                            className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-white hover:shadow-[0_10px_26px_-20px_rgba(11,16,32,0.5)]"
                          >
                            <span className="flex items-start gap-2.5">
                              <span className={cn('mt-1.5 size-2 shrink-0 rounded-full', cat.dot)} aria-hidden="true" />
                              <span>
                                <span className="block text-sm font-semibold">{cat.label}</span>
                                <span className="mt-0.5 block text-xs text-muted-foreground">{cat.note}</span>
                              </span>
                            </span>
                            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric" />
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setProductsOpen(false)
                          window.dispatchEvent(new CustomEvent('ragam:filter', { detail: 'all' }))
                          document
                            .getElementById('products')
                            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }}
                        className="mt-2 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-teal-deep hover:underline"
                      >
                        See all 9 featured products
                        <ArrowUpRight className="size-3.5" />
                      </button>
                    </div>
                    <div className="p-2">
                      <p className="eyebrow px-1 pt-1 text-muted-foreground">Popular products</p>
                      <div className="mt-2 flex flex-col gap-0.5">
                        {featuredProducts.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => openAndClose(p)}
                            className="flex items-center gap-3 rounded-xl px-2 py-1.5 text-left transition hover:bg-mist"
                          >
                            <Thumb product={p} className="size-10 rounded-lg" />
                            <span className="min-w-0">
                              <span className="block truncate text-[0.8125rem] font-semibold">{p.shortName}</span>
                              <span className="block truncate text-[0.7rem] text-muted-foreground">{p.tagline}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  'animated-underline inline-flex h-10 items-center rounded-full px-3.5 text-base font-semibold transition-colors',
                  scrolled ? 'text-ink/80 hover:bg-ink/5 hover:text-ink' : 'text-white/80 hover:bg-white/8 hover:text-white',
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search products and sections"
              className={cn(
                'inline-flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition-all duration-300',
                scrolled
                  ? 'border-line bg-white/70 text-ink/70 hover:border-electric/45 hover:text-electric-deep'
                  : 'border-white/12 bg-white/6 text-white/75 hover:border-sun/45 hover:bg-white/12 hover:text-sun',
              )}
            >
              <Search className="size-4" />
              <span className="hidden font-mono text-[0.625rem] tracking-widest xl:inline">⌘K</span>
            </button>

            <Button
              type="button"
              size="sm"
              onClick={() => setEnquiryOpen(true)}
              className="h-10 gap-2 rounded-full border-0 bg-[linear-gradient(95deg,#0c47c7_0%,#1668ff_55%,#0b8fb5_100%)] px-4 text-white shadow-[0_12px_28px_-14px_rgba(22,104,255,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_16px_32px_-14px_rgba(22,104,255,0.95)]"
            >
              <FileText className="size-3.5" />
              <span className="hidden sm:inline">Enquiry</span>
              {count > 0 && (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-white text-[0.65rem] font-bold text-electric-deep">
                  {count}
                </span>
              )}
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-full border transition xl:hidden',
                scrolled
                  ? 'border-line bg-white/70 text-ink'
                  : 'border-white/15 bg-white/6 text-white',
              )}
            >
              <Menu className="size-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[90%] max-w-sm gap-0 overflow-y-auto bg-paper p-0">
          <SheetHeader className="border-b border-line/70 bg-white/60 p-6 pb-5">
            <SheetTitle asChild>
              <span>
                <RagamLogo />
              </span>
            </SheetTitle>
            <SheetDescription className="pt-2 text-sm leading-relaxed text-muted-foreground">
              Power cords, wire harnesses & PVC cables — manufactured in Narela, New Delhi since 1983.
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-col gap-1 p-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-xl font-semibold tracking-[-0.02em] transition hover:bg-white"
              >
                {link.label}
                <ArrowUpRight className="size-4 text-muted-foreground" />
              </a>
            ))}
          </div>

          <div className="px-5">
            <p className="eyebrow px-1 pb-2 text-muted-foreground">Product range</p>
            <div className="flex flex-col gap-1.5">
              {CATEGORY_LINKS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => goToCategory(cat.id)}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-line/80 bg-white px-4 py-3 text-left transition hover:border-electric/30 hover:shadow-[0_14px_30px_-24px_rgba(22,104,255,0.6)]"
                >
                  <span className="flex items-start gap-2.5">
                    <span className={cn('mt-1.5 size-2 shrink-0 rounded-full', cat.dot)} aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-semibold">{cat.label}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">{cat.note}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-teal" />
                </button>
              ))}
            </div>
          </div>

          <div className="px-5 pt-5">
            <p className="eyebrow px-1 pb-2 text-muted-foreground">Popular products</p>
            <div className="flex flex-col gap-1">
              {featuredProducts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => openAndClose(p)}
                  className="flex items-center gap-3 rounded-2xl px-2 py-2 text-left transition hover:bg-white"
                >
                  <Thumb product={p} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{p.shortName}</span>
                    <span className="block truncate text-xs text-muted-foreground">{p.tagline}</span>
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
