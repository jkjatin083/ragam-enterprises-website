import { useEffect, useMemo, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCopy,
  ExternalLink,
  Minus,
  PackageOpen,
  Phone,
  Plus,
  Trash2,
} from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'
import { COMPANY } from '@/lib/data'
import { useEnquiry, type EnquiryItem } from '@/lib/enquiry'
import { assetUrl, cn } from '@/lib/utils'

const enquirySchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z
    .string()
    .regex(/^[+\d][\d\s\-()]{7,}$/, 'Enter a valid phone number with country/STD code'),
  company: z.string().optional(),
  city: z.string().optional(),
  email: z
    .union([
      z.literal(''),
      z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address'),
    ])
    .optional(),
  notes: z.string().optional(),
})

type FormValues = z.infer<typeof enquirySchema>

const DEFAULT_VALUES: FormValues = {
  name: '',
  phone: '',
  company: '',
  city: '',
  email: '',
  notes: '',
}

function buildSummary(values: FormValues, items: EnquiryItem[]) {
  const lines: string[] = []
  lines.push('RAGAM ENTERPRISES — ENQUIRY')
  lines.push('')
  lines.push(`Name: ${values.name.trim()}`)
  lines.push(`Phone: ${values.phone.trim()}`)
  if (values.company?.trim()) lines.push(`Company: ${values.company.trim()}`)
  if (values.city?.trim()) lines.push(`City: ${values.city.trim()}`)
  if (values.email?.trim()) lines.push(`Email: ${values.email.trim()}`)
  lines.push('')
  lines.push('PRODUCTS / REQUIREMENT')
  items.forEach((item, i) => {
    lines.push(`${i + 1}. ${item.name} — Qty ${item.qty.toLocaleString('en-IN')}`)
    if (item.detail) lines.push(`   Detail: ${item.detail}`)
  })
  if (values.notes?.trim()) {
    lines.push('')
    lines.push('NOTES')
    lines.push(values.notes.trim())
  }
  lines.push('')
  lines.push('Prepared from the Ragam Enterprises website.')
  return lines.join('\n')
}

export function EnquirySheet() {
  const { open, setOpen, items, updateQty, removeItem, clear } = useEnquiry()
  const [stage, setStage] = useState<'build' | 'ready'>('build')
  const [summary, setSummary] = useState('')
  const prevItemsRef = useRef(items)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onSubmit',
  })

  useEffect(() => {
    if (prevItemsRef.current !== items) {
      prevItemsRef.current = items
      if (stage === 'ready') setStage('build')
    }
  }, [items, stage])

  const totalUnits = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items],
  )

  const onSubmit = (values: FormValues) => {
    setSummary(buildSummary(values, items))
    setStage('ready')
  }

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary)
      toast.success('Enquiry copied', { description: 'Paste it into IndiaMART chat, WhatsApp or email.' })
    } catch {
      toast.error('Could not access the clipboard', {
        description: 'Select the summary text above and copy it manually.',
      })
    }
  }

  const startNew = () => {
    clear()
    reset(DEFAULT_VALUES)
    setSummary('')
    setStage('build')
  }

  const goToProducts = () => {
    setOpen(false)
    window.setTimeout(() => {
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 180)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-[94%] max-w-lg gap-0 p-0 sm:max-w-lg">
        <SheetHeader className="border-b border-line/70 bg-mist/70 px-6 pt-6 pb-5">
          <p className="eyebrow text-[0.625rem] text-teal-deep">Request a quotation</p>
          <SheetTitle className="mt-1 font-display text-[1.75rem] font-semibold tracking-[-0.04em]">
            {stage === 'ready' ? 'Your enquiry is ready' : 'Your enquiry list'}
          </SheetTitle>
          <SheetDescription className="text-sm leading-relaxed">
            {stage === 'ready'
              ? 'Copy the summary below, then send it to us on IndiaMART or call our team.'
              : 'Add products with quantities and share your details. We’ll prepare a clean summary you can send straight to our team.'}
          </SheetDescription>

          <div className="mt-3 flex items-center gap-2 text-[0.68rem] font-semibold text-muted-foreground">
            <span className={cn('inline-flex items-center gap-1.5', stage === 'build' ? 'text-ink' : 'text-teal-deep')}>
              <span className={cn('flex size-5 items-center justify-center rounded-full font-mono text-[0.6rem]', stage === 'build' ? 'bg-ink text-white' : 'bg-teal/15 text-teal-deep')}>
                {stage === 'ready' ? <CheckCircle2 className="size-3.5" /> : '1'}
              </span>
              Build list
            </span>
            <span className="h-px w-5 bg-line" />
            <span className={cn('inline-flex items-center gap-1.5', stage === 'ready' && 'text-ink')}>
              <span className={cn('flex size-5 items-center justify-center rounded-full font-mono text-[0.6rem]', stage === 'ready' ? 'bg-ink text-white' : 'bg-secondary text-muted-foreground')}>
                2
              </span>
              Send summary
            </span>
          </div>
        </SheetHeader>

        {stage === 'ready' ? (
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6">
            <div className="flex items-start gap-3 rounded-2xl border border-teal/25 bg-teal/[0.06] p-4">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-teal text-white">
                <CheckCircle2 className="size-4.5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">
                  {items.length} {items.length === 1 ? 'product' : 'products'} ·{' '}
                  {totalUnits.toLocaleString('en-IN')} {totalUnits === 1 ? 'unit' : 'units'} in your summary
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Nothing has been sent automatically. Copy this summary and share it with our
                  team on IndiaMART, or call us to place the enquiry.
                </p>
              </div>
            </div>

            <pre className="mt-4 max-h-[38dvh] overflow-auto rounded-2xl border border-line bg-mist p-4 font-mono text-[0.7rem] leading-relaxed whitespace-pre-wrap text-ink/80">
{summary}
            </pre>

            <div className="mt-4 flex flex-col gap-2.5">
              <Button asChild size="xl" className="w-full">
                <a href={COMPANY.indiaMartUrl} target="_blank" rel="noreferrer noopener">
                  Continue on IndiaMART
                  <ExternalLink className="size-4" />
                </a>
              </Button>
              <div className="grid grid-cols-2 gap-2.5">
                <Button type="button" variant="outline" size="lg" onClick={copySummary}>
                  <ClipboardCopy className="size-4" />
                  Copy summary
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={COMPANY.phoneHref}>
                    <Phone className="size-4" />
                    Call team
                  </a>
                </Button>
              </div>
              <p className="mt-1 text-center text-[0.7rem] leading-relaxed text-muted-foreground">
                On IndiaMART, search for <span className="font-semibold text-ink">Ragam Enterprises, New Delhi</span> or
                call <a className="font-semibold text-teal-deep hover:underline" href={COMPANY.phoneHref}>{COMPANY.phoneDisplay}</a>.
              </p>
            </div>

            <button
              type="button"
              onClick={startNew}
              className="mx-auto mt-4 text-xs font-semibold text-muted-foreground underline-offset-4 hover:text-ink hover:underline"
            >
              Start a new enquiry
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 py-14 text-center">
            <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-secondary text-ink">
              <PackageOpen className="size-7" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.03em]">
              Your list is empty
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Add products from the catalogue, or configure a custom specification and add it
              to your enquiry.
            </p>
            <Button type="button" className="mt-6" onClick={goToProducts}>
              Browse products
              <ArrowRight className="size-4" />
            </Button>
            <a
              href={COMPANY.phoneHref}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-teal-deep"
            >
              <Phone className="size-3.5" />
              Or call {COMPANY.phoneDisplay}
            </a>
          </div>
        ) : (
          <>
            <form
              id="enquiry-form"
              onSubmit={handleSubmit(onSubmit)}
              className="flex-1 overflow-y-auto px-6 py-5"
              noValidate
            >
              <div className="flex items-center justify-between">
                <p className="eyebrow text-[0.625rem] text-muted-foreground">
                  Selected items · {items.length}
                </p>
                <button
                  type="button"
                  onClick={clear}
                  className="text-[0.7rem] font-semibold text-muted-foreground underline-offset-2 hover:text-destructive hover:underline"
                >
                  Clear list
                </button>
              </div>

              <ul className="mt-3 flex flex-col gap-2.5">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-start gap-3 rounded-2xl border border-line/80 bg-white p-3"
                  >
                    <span
                      className={cn(
                        'relative size-16 shrink-0 overflow-hidden rounded-xl border border-line/70',
                        item.blend ? 'product-media bg-[#f3efe7]' : 'bg-mist',
                      )}
                    >
                      {item.image && (
                        <img
                          src={assetUrl(item.imageSmall ?? item.image)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className={cn(
                            'size-full',
                            item.blend ? 'object-contain p-1 mix-blend-multiply' : 'object-cover',
                          )}
                        />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm leading-snug font-semibold text-ink">{item.name}</p>
                      {item.detail && (
                        <p className="mt-0.5 line-clamp-2 text-[0.7rem] leading-relaxed text-muted-foreground">
                          {item.detail}
                        </p>
                      )}
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex h-8 items-center rounded-full border border-line bg-white">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => updateQty(item.key, item.qty - 1)}
                            className="inline-flex size-8 items-center justify-center rounded-full text-ink/65 transition hover:bg-secondary hover:text-ink"
                          >
                            <Minus className="size-3" />
                          </button>
                          <input
                            aria-label={`Quantity of ${item.name}`}
                            inputMode="numeric"
                            value={item.qty}
                            onChange={(e) => {
                              const n = Number.parseInt(e.target.value.replace(/\D/g, ''), 10)
                              updateQty(item.key, Number.isFinite(n) ? n : 1)
                            }}
                            className="w-9 border-0 bg-transparent p-0 text-center text-xs font-bold text-ink outline-none"
                          />
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => updateQty(item.key, item.qty + 1)}
                            className="inline-flex size-8 items-center justify-center rounded-full text-ink/65 transition hover:bg-secondary hover:text-ink"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name} from enquiry`}
                          onClick={() => removeItem(item.key)}
                          className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-line/70 pt-5">
                <p className="eyebrow text-[0.625rem] text-muted-foreground">Your details</p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
                    <Label htmlFor="enq-name">Full name *</Label>
                    <Input
                      id="enq-name"
                      autoComplete="name"
                      placeholder="Your name"
                      aria-invalid={!!errors.name}
                      {...register('name')}
                    />
                    {errors.name && (
                      <p className="text-[0.7rem] font-medium text-destructive">{errors.name.message}</p>
                    )}
                  </div>
                  <div className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
                    <Label htmlFor="enq-phone">Phone / WhatsApp *</Label>
                    <Input
                      id="enq-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98xxx xxxxx"
                      aria-invalid={!!errors.phone}
                      {...register('phone')}
                    />
                    {errors.phone && (
                      <p className="text-[0.7rem] font-medium text-destructive">{errors.phone.message}</p>
                    )}
                  </div>
                  <div className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
                    <Label htmlFor="enq-company">Company</Label>
                    <Input id="enq-company" autoComplete="organization" placeholder="Company name" {...register('company')} />
                  </div>
                  <div className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
                    <Label htmlFor="enq-city">City</Label>
                    <Input id="enq-city" autoComplete="address-level2" placeholder="City / State" {...register('city')} />
                  </div>
                  <div className="col-span-2 flex flex-col gap-1.5">
                    <Label htmlFor="enq-email">Email (optional)</Label>
                    <Input
                      id="enq-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      aria-invalid={!!errors.email}
                      {...register('email')}
                    />
                    {errors.email && (
                      <p className="text-[0.7rem] font-medium text-destructive">{errors.email.message}</p>
                    )}
                  </div>
                  <div className="col-span-2 flex flex-col gap-1.5">
                    <Label htmlFor="enq-notes">Requirement notes</Label>
                    <Textarea
                      id="enq-notes"
                      rows={4}
                      placeholder="Cable length, colour, connector type, drawing/sample reference, target quantity, delivery city…"
                      {...register('notes')}
                    />
                  </div>
                </div>
                <p className="mt-3 text-[0.7rem] leading-relaxed text-muted-foreground">
                  Your details are used only to prepare and respond to this enquiry. This
                  website does not store or transmit the form to a server.
                </p>
              </div>
            </form>

            <div className="border-t border-line/70 bg-white/95 p-5 backdrop-blur">
              <Button form="enquiry-form" type="submit" size="xl" className="w-full">
                Prepare enquiry summary
                <ArrowRight className="size-4" />
              </Button>
              <p className="mt-2 text-center text-[0.68rem] text-muted-foreground">
                Next step lets you copy it and continue on IndiaMART or call.
              </p>
            </div>
          </>
        )}

      </SheetContent>
    </Sheet>
  )
}
