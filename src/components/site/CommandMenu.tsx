import { useEffect } from 'react'
import {
  Cable,
  ExternalLink,
  FileText,
  Hash,
  Phone,
  Search,
} from 'lucide-react'

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
import { COMPANY, PRODUCTS, type Product } from '@/lib/data'
import { useEnquiry } from '@/lib/enquiry'
import { useSiteActions } from '@/lib/site-context'

const SECTIONS = [
  { id: 'products', label: 'Product range', keywords: 'catalogue power cords harness cables' },
  { id: 'capabilities', label: 'Inside the line', keywords: 'copper capabilities manufacturing' },
  { id: 'customise', label: 'Customisation builder', keywords: 'custom spec cord harness' },
  { id: 'quality', label: 'Quality & process', keywords: 'testing inspection qc process' },
  { id: 'about', label: 'About Ragam', keywords: 'company story 1983 facts gst' },
  { id: 'industries', label: 'Industries served', keywords: 'applications appliances electronics' },
  { id: 'faq', label: 'FAQs', keywords: 'questions quote moq payment' },
  { id: 'contact', label: 'Contact & quote', keywords: 'phone address indiamart enquiry' },
]

export function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { openProduct } = useSiteActions()
  const { setOpen: setEnquiryOpen } = useEnquiry()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  const selectProduct = (product: Product) => {
    onOpenChange(false)
    window.setTimeout(() => openProduct(product), 130)
  }

  const jumpTo = (id: string) => {
    onOpenChange(false)
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 90)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search Ragam Enterprises"
      description="Find products, sections and quick actions"
    >
      <CommandInput placeholder="Search products, specs or sections…" />
      <CommandList>
        <CommandEmpty>
          No results found. Try “3 pin”, “harness”, “ribbon” or “PVC”.
        </CommandEmpty>

        <CommandGroup heading="Products">
          {PRODUCTS.map((product) => (
            <CommandItem
              key={product.id}
              value={`${product.name} ${product.categoryLabel} ${product.tags.join(' ')} ${product.tagline}`}
              onSelect={() => selectProduct(product)}
            >
              <Cable className="size-4 text-teal-deep" />
              <span className="truncate font-semibold">{product.name}</span>
              <CommandShortcut>{product.categoryLabel}</CommandShortcut>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Jump to section">
          {SECTIONS.map((section) => (
            <CommandItem
              key={section.id}
              value={`${section.label} ${section.keywords}`}
              onSelect={() => jumpTo(section.id)}
            >
              <Hash className="size-4" />
              <span>{section.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick actions">
          <CommandItem
            value="request a quote enquiry list"
            onSelect={() => {
              onOpenChange(false)
              window.setTimeout(() => setEnquiryOpen(true), 130)
            }}
          >
            <FileText className="size-4 text-teal-deep" />
            <span>Request a quote</span>
            <CommandShortcut>Enquiry</CommandShortcut>
          </CommandItem>
          <CommandItem
            value={`call now phone ${COMPANY.phoneDisplay}`}
            onSelect={() => {
              onOpenChange(false)
              window.location.href = COMPANY.phoneHref
            }}
          >
            <Phone className="size-4" />
            <span>Call {COMPANY.phoneDisplay}</span>
          </CommandItem>
          <CommandItem
            value="open indiamart profile full catalogue"
            onSelect={() => {
              onOpenChange(false)
              window.open(COMPANY.indiaMartUrl, '_blank', 'noopener,noreferrer')
            }}
          >
            <ExternalLink className="size-4" />
            <span>Open IndiaMART profile</span>
            <CommandShortcut>External</CommandShortcut>
          </CommandItem>
          <CommandItem
            value="search tips keyboard shortcut"
            onSelect={() => jumpTo('products')}
          >
            <Search className="size-4" />
            <span>Browse all featured products</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
