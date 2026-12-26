import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Product } from '@/lib/data'
import { useEnquiry } from '@/lib/enquiry'
import { assetUrl, cn } from '@/lib/utils'

export function ProductDialog({
  product,
  open,
  onOpenChange,
}: {
  product: Product | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [qty, setQty] = useState(1)
  const { addProduct, setOpen: setEnquiryOpen } = useEnquiry()

  useEffect(() => {
    setQty(1)
  }, [product?.id])

  const handleAdd = () => {
    if (!product) return
    addProduct(product, undefined, qty)
    onOpenChange(false)
    setEnquiryOpen(true)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[94dvh] gap-0 overflow-hidden bg-white p-0 sm:max-w-5xl">
        {product && (
          <div className="grid max-h-[94dvh] grid-cols-1 overflow-y-auto lg:max-h-[88dvh] lg:grid-cols-[0.98fr_1.02fr] lg:overflow-hidden">
            {/* Media */}
            <div
              className={cn(
                'relative min-h-[260px] overflow-hidden sm:min-h-[340px] lg:min-h-[680px]',
                product.blend ? 'product-media bg-[#f2eee6]' : 'bg-mist',
              )}
            >
              <img
                src={assetUrl(product.image)}
                srcSet={`${assetUrl(product.imageSmall)} 800w, ${assetUrl(product.image)} 2400w`}
                sizes="(min-width: 1024px) 46vw, 94vw"
                width={2400}
                height={1800}
                alt={`${product.name} — ${product.tagline} | Ragam Enterprises, New Delhi`}
                className={cn(
                  'absolute inset-0 size-full',
                  product.blend
                    ? 'object-contain p-6 mix-blend-multiply sm:p-10 lg:p-12'
                    : 'object-cover',
                )}
              />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
                <Badge
                  variant="outline"
                  className="border-white/70 bg-white/90 px-3 py-1 text-[0.65rem] font-bold tracking-[0.1em] text-ink uppercase shadow-sm backdrop-blur"
                >
                  {product.categoryLabel}
                </Badge>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/55 to-transparent px-6 pt-16 pb-5">
                <p className="font-mono text-[0.6rem] tracking-[0.16em] text-white/80 uppercase">
                  {product.blend ? 'Ragam product photograph' : 'Representative product photograph'}
                </p>
                <p className="mt-1 text-xs text-white/65">
                  Finish, markings and packaging follow your approved sample or drawing.
                </p>
              </div>
            </div>

            {/* Details */}
            <div className="flex min-h-0 flex-col lg:overflow-y-auto">
              <div className="px-6 pt-7 pb-2 sm:px-8 sm:pt-9">
                <p className="eyebrow text-[0.625rem] text-teal-deep">{product.eyebrow}</p>
                <DialogTitle className="mt-3 font-display text-[2rem] leading-[1.02] font-semibold tracking-[-0.045em] text-ink sm:text-[2.35rem]">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {product.description}
                </DialogDescription>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {product.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="border border-line/60 bg-mist px-2.5 py-1 text-[0.66rem] font-semibold text-ink/70"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="px-6 pt-4 sm:px-8">
                <Tabs defaultValue="overview" key={product.id}>
                  <TabsList className="w-full justify-start overflow-x-auto bg-secondary/70">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="specs">Specifications</TabsTrigger>
                    <TabsTrigger value="custom">Customisation</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="pt-2">
                    <ul className="flex flex-col gap-3">
                      {product.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/80">
                          <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-teal/12 text-teal-deep">
                            <Check className="size-3" strokeWidth={2.8} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex items-start gap-3 rounded-2xl border border-line/70 bg-mist/70 p-4">
                      <ShieldCheck className="mt-0.5 size-4 shrink-0 text-teal-deep" />
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        Manufactured by Ragam Enterprises, Narela, New Delhi — a GST-verified
                        manufacturer supplying OEMs and wholesalers across India since 1983.
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="specs" className="pt-2">
                    <dl className="overflow-hidden rounded-2xl border border-line/80">
                      {product.specs.map((spec, i) => (
                        <div
                          key={spec.label}
                          className={cn(
                            'grid grid-cols-[0.8fr_1.2fr] gap-4 px-4 py-3 text-sm',
                            i % 2 === 0 ? 'bg-mist/65' : 'bg-white',
                          )}
                        >
                          <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                            {spec.label}
                          </dt>
                          <dd className="leading-snug text-ink/85">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                      Specifications are indicative and confirmed against your approved sample,
                      drawing and order. Electrical ratings are manufactured to customer
                      requirement.
                    </p>
                  </TabsContent>

                  <TabsContent value="custom" className="pt-2">
                    <ul className="flex flex-col gap-3">
                      {product.customisation.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/80">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 rounded-2xl border border-dashed border-teal/35 bg-teal/[0.055] p-4">
                      <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                        <Sparkles className="size-4 text-teal-deep" />
                        Have a drawing or a physical sample?
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        Share it with our team. We’ll confirm feasibility, tooling (if any),
                        packing and delivery schedule before you place an order.
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              <Separator className="mt-6 bg-line/70" />

              <div className="flex flex-col gap-3 px-6 py-5 sm:px-8">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      Quantity
                    </span>
                    <div className="inline-flex h-10 items-center rounded-full border border-line bg-white">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        className="inline-flex size-10 items-center justify-center rounded-full text-ink/70 transition hover:bg-secondary hover:text-ink"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <input
                        aria-label="Quantity"
                        inputMode="numeric"
                        value={qty}
                        onChange={(e) => {
                          const next = Number.parseInt(e.target.value.replace(/\D/g, ''), 10)
                          setQty(Number.isFinite(next) ? Math.min(99999, Math.max(1, next)) : 1)
                        }}
                        className="w-12 border-0 bg-transparent p-0 text-center text-sm font-bold text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQty((q) => Math.min(99999, q + 1))}
                        className="inline-flex size-10 items-center justify-center rounded-full text-ink/70 transition hover:bg-secondary hover:text-ink"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                  </div>
                  <span className="hidden text-right text-[0.7rem] leading-snug text-muted-foreground sm:block">
                    No fixed MOQ listed —
                    <br />
                    share your requirement.
                  </span>
                </div>

                <Button type="button" size="xl" onClick={handleAdd} className="w-full">
                  <Plus className="size-4" />
                  Add {qty.toLocaleString('en-IN')} {qty === 1 ? 'unit' : 'units'} to enquiry
                </Button>

                {product.indiaMartUrl && (
                  <a
                    href={product.indiaMartUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-muted-foreground transition hover:text-teal-deep"
                  >
                    <ExternalLink className="size-3.5" />
                    View this product on IndiaMART
                    <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
