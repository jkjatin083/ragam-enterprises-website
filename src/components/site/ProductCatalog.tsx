import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Plus, Search, SearchX, X } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  CATEGORIES,
  COMPANY,
  PRODUCTS,
  type CategoryId,
} from '@/lib/data'
import { useEnquiry } from '@/lib/enquiry'
import { useSiteActions } from '@/lib/site-context'
import { assetUrl, cn } from '@/lib/utils'
import { Reveal, SectionLabel } from './Reveal'

type FilterId = 'all' | CategoryId

const CATEGORY_ACCENT: Record<
  CategoryId,
  { bar: string; badge: string; dot: string; glow: string }
> = {
  'power-cords': {
    bar: 'from-electric via-aqua to-teal',
    badge: 'bg-electric text-white shadow-[0_10px_22px_-12px_rgba(22,104,255,0.9)]',
    dot: 'bg-electric',
    glow: 'hover:shadow-[0_34px_70px_-38px_rgba(22,104,255,0.55)]',
  },
  'wiring-harness': {
    bar: 'from-sun via-tangerine to-magenta',
    badge: 'bg-sun text-ink shadow-[0_10px_22px_-12px_rgba(255,122,26,0.75)]',
    dot: 'bg-tangerine',
    glow: 'hover:shadow-[0_34px_70px_-38px_rgba(255,122,26,0.5)]',
  },
  'wires-cables': {
    bar: 'from-grape via-magenta to-electric',
    badge: 'bg-grape text-white shadow-[0_10px_22px_-12px_rgba(109,74,255,0.85)]',
    dot: 'bg-grape',
    glow: 'hover:shadow-[0_34px_70px_-38px_rgba(109,74,255,0.5)]',
  },
}

function matchesQuery(search: string, haystack: string) {
  const terms = search.toLowerCase().split(/\s+/).filter(Boolean)
  return terms.every((term) => haystack.toLowerCase().includes(term))
}

export function ProductCatalog() {
  const [category, setCategory] = useState<FilterId>('all')
  const [query, setQuery] = useState('')
  const { addProduct } = useEnquiry()
  const { openProduct } = useSiteActions()
  const reduce = useReducedMotion()

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail
      if (detail === 'all' || detail === 'power-cords' || detail === 'wiring-harness' || detail === 'wires-cables') {
        setCategory(detail)
        setQuery('')
      }
    }
    window.addEventListener('ragam:filter', handler)
    return () => window.removeEventListener('ragam:filter', handler)
  }, [])

  const counts = useMemo(() => {
    const map: Record<FilterId, number> = {
      all: PRODUCTS.length,
      'power-cords': 0,
      'wiring-harness': 0,
      'wires-cables': 0,
    }
    for (const p of PRODUCTS) map[p.category] += 1
    return map
  }, [])

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (!query.trim()) return true
      const haystack = [
        p.name,
        p.tagline,
        p.description,
        p.categoryLabel,
        ...p.tags,
        ...p.specs.map((s) => `${s.label} ${s.value}`),
      ].join(' ')
      return matchesQuery(query, haystack)
    })
  }, [category, query])

  return (
    <section
      id="products"
      className="relative scroll-mt-24 bg-paper py-20 lg:py-28"
      aria-labelledby="products-heading"
    >
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl">
            <SectionLabel index="01">Product range</SectionLabel>
            <h2
              id="products-heading"
              className="mt-5 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.045em] text-balance text-ink sm:text-5xl lg:text-[3.65rem]"
            >
              Every connection has
              <br className="hidden sm:block" />{' '}
              <span className="text-gradient-electric">a Ragam cord.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-[0.975rem] leading-relaxed text-muted-foreground sm:text-base">
              Power cords, wiring harnesses and cables — manufactured for appliance brands,
              electronics OEMs and wholesalers. Filter the range, open any product for
              specifications, or add it straight to your enquiry.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="shrink-0">
            <div className="relative flex flex-wrap items-center gap-x-6 gap-y-3 overflow-hidden rounded-2xl border border-line/80 bg-white/60 px-5 py-4 pt-5 lg:flex-col lg:items-start lg:gap-2">
              <span
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-electric via-aqua to-sun"
                aria-hidden="true"
              />
              <p className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink">
                36<span className="ml-1.5 font-sans text-sm font-medium text-muted-foreground">products on IndiaMART</span>
              </p>
              <a
                href={COMPANY.indiaMartUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-teal-deep hover:underline"
              >
                View the full catalogue
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Filter controls */}
        <Reveal delay={0.08} className="mt-10 lg:mt-12">
          <div className="flex flex-col gap-4 rounded-[1.5rem] border border-line/80 bg-white/55 p-3 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
            <ToggleGroup
              type="single"
              value={category}
              onValueChange={(value) => value && setCategory(value as FilterId)}
              aria-label="Filter products by category"
              className="flex flex-wrap gap-1.5"
            >
              {CATEGORIES.map((cat) => (
                <ToggleGroupItem
                  key={cat.id}
                  value={cat.id}
                  className="h-10 gap-2 rounded-full border border-transparent px-4 text-[0.8125rem] font-semibold text-ink/65 hover:bg-white hover:text-ink data-[state=on]:border-transparent data-[state=on]:bg-ink data-[state=on]:text-white data-[state=on]:shadow-[0_12px_26px_-16px_rgba(22,104,255,0.75)]"
                >
                  {cat.label}
                  <span className="font-mono text-[0.65rem] opacity-60">
                    {String(counts[cat.id]).padStart(2, '0')}
                  </span>
                </ToggleGroupItem>
              ))}
            </ToggleGroup>

            <div className="relative w-full lg:w-[290px]">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cords, harnesses, specs…"
                aria-label="Search products"
                className="h-11 rounded-full border-line bg-white pr-10 pl-10 shadow-none focus-visible:border-electric/45 focus-visible:ring-electric/20"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                  className="absolute top-1/2 right-3 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-ink"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <div className="mt-6 flex items-center justify-between gap-3 px-1">
          <p className="text-xs font-medium text-muted-foreground" aria-live="polite">
            Showing <span className="font-semibold text-ink">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'product' : 'products'}
            {category !== 'all' && (
              <>
                {' '}in <span className="font-semibold text-ink">{CATEGORIES.find((c) => c.id === category)?.label}</span>
              </>
            )}
          </p>
          {(category !== 'all' || query) && (
            <button
              type="button"
              onClick={() => {
                setCategory('all')
                setQuery('')
              }}
              className="text-xs font-semibold text-teal-deep hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Product grid */}
        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((product, index) => {
                const accent = CATEGORY_ACCENT[product.category]
                return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  whileHover={reduce ? undefined : { y: -6 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.18), ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <Card
                    className={cn(
                      'card-sheen group relative flex h-full flex-col gap-0 overflow-hidden rounded-[1.75rem] border-line/80 bg-white p-0 transition-[border-color,box-shadow] duration-500 hover:border-ink/15',
                      accent.glow,
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => openProduct(product)}
                      aria-label={`View details for ${product.name}`}
                      className={cn(
                        'relative block aspect-[4/3] w-full overflow-hidden text-left',
                        product.blend ? 'product-media bg-[#f3efe7]' : 'bg-mist',
                      )}
                    >
                      <span
                        className={cn('absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r', accent.bar)}
                        aria-hidden="true"
                      />
                      <img
                        src={assetUrl(product.image)}
                        srcSet={`${assetUrl(product.imageSmall)} 800w, ${assetUrl(product.image)} 2400w`}
                        sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 92vw"
                        width={2400}
                        height={1800}
                        loading="lazy"
                        decoding="async"
                        alt={`${product.name} — ${product.tagline} | Ragam Enterprises, New Delhi`}
                        className={cn(
                          'size-full transition-transform duration-700 ease-out group-hover:scale-[1.035]',
                          product.blend
                            ? 'object-contain p-3 mix-blend-multiply sm:p-4'
                            : 'object-cover',
                        )}
                      />
                      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 pt-5">
                        <Badge
                          variant="outline"
                          className={cn(
                            'border-0 px-3 py-1 text-[0.65rem] font-bold tracking-[0.09em] uppercase',
                            accent.badge,
                          )}
                        >
                          {product.categoryLabel}
                        </Badge>
                        <span className="inline-flex size-9 translate-y-1 items-center justify-center rounded-full border border-white/70 bg-white/92 text-ink opacity-0 shadow-sm backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </div>
                      {product.blend && (
                        <span className="absolute right-4 bottom-4 rounded-full border border-white/70 bg-white/78 px-2.5 py-1 font-mono text-[0.56rem] tracking-[0.12em] text-ink/55 uppercase backdrop-blur">
                          Ragam product photo
                        </span>
                      )}
                    </button>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <p className="eyebrow flex items-center gap-1.5 text-[0.625rem] text-muted-foreground/70">
                          <span className={cn('size-1.5 rounded-full', accent.dot)} aria-hidden="true" />
                          {product.eyebrow}
                        </p>
                        <span className="font-mono text-[0.625rem] text-muted-foreground/45">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-[1.35rem] leading-tight font-semibold tracking-[-0.035em] text-ink">
                        {product.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {product.tagline}
                      </p>

                      <div className="mt-4 mb-6 flex flex-wrap gap-1.5">
                        {product.tags.slice(0, 3).map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="border border-line/60 bg-mist px-2.5 py-1 text-[0.66rem] font-semibold text-ink/65"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line/70 pt-4">
                        <button
                          type="button"
                          onClick={() => openProduct(product)}
                          className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition hover:text-electric-deep"
                        >
                          View specs
                          <ArrowRight className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                        </button>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              type="button"
                              size="icon"
                              aria-label={`Add ${product.name} to enquiry`}
                              onClick={() => addProduct(product)}
                              className="size-10 rounded-full border-0 bg-gradient-to-br from-electric to-aqua text-white shadow-[0_12px_26px_-12px_rgba(22,104,255,0.9)] transition-all duration-300 hover:scale-110 hover:brightness-110 active:scale-95"
                            >
                              <Plus className="size-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Add to enquiry</TooltipContent>
                        </Tooltip>
                      </div>
                    </div>
                  </Card>
                </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-line bg-white/60 px-6 py-16 text-center">
            <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-secondary text-ink">
              <SearchX className="size-6" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.03em]">
              No products match that search
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Try a different keyword like “3 pin”, “harness”, “HDMI” or “PVC”, or reset the
              filters to see all {PRODUCTS.length} featured products.
            </p>
            <Button
              type="button"
              className="mt-6"
              onClick={() => {
                setCategory('all')
                setQuery('')
              }}
            >
              Show all products
            </Button>
          </div>
        )}

        <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-line/70 bg-white/45 px-5 py-4 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>
            Also available: flat cables, single-core and shielded PVC cables, custom harnesses
            and more. <span className="text-ink/80">Need a variant that isn’t listed?</span>
          </p>
          <a
            href="#customise"
            className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-electric-deep hover:underline"
          >
            Configure a custom spec
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
