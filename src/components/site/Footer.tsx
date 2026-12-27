import { useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  ExternalLink,
  LockKeyhole,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { COMPANY, type CategoryId } from '@/lib/data'
import { RagamLogo } from './Logo'
import { WireTrace } from './MotionGraphics'

const CATEGORY_LINKS: { id: CategoryId; label: string }[] = [
  { id: 'power-cords', label: 'Power cords' },
  { id: 'wiring-harness', label: 'Wiring harness' },
  { id: 'wires-cables', label: 'Wires & cables' },
]

const COMPANY_LINKS = [
  { href: '#about', label: 'About Ragam' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#customise', label: 'Customisation' },
  { href: '#quality', label: 'Quality & process' },
  { href: '#industries', label: 'Industries served' },
  { href: '#faq', label: 'FAQs' },
  { href: '#contact', label: 'Contact' },
]

const PEXELS_CREDITS = [
  { id: '11133641', use: 'Copper wire coils — hero & materials photography' },
  { id: '14745095', use: 'PVC granules — hero & PVC batches feature' },
  { id: '5658527', use: 'Wire bundles — hero, Home Appliances Wiring Harness card' },
  { id: '4097207', use: '2-Pin Power Cords card photograph' },
  { id: '10149816', use: 'Audio & Video Cords card photograph' },
  { id: '3639031', use: 'Plastic Power Cords card photograph' },
  { id: '28286038', use: 'Multi Core Round PVC Cables card photograph' },
  { id: '40336759', use: 'Cable coils — Capabilities feature image' },
  { id: '30367510', use: 'Cable reels — Quality & process feature image' },
  { id: '20609457', use: 'Cable reels outdoors — Quality & process inset' },
  { id: '14071432', use: 'Neon plug & socket — Contact banner' },
  { id: '39234197', use: 'Power strip — Extension Cords card photograph' },
]

const WIKI_CREDITS = [
  {
    title: 'IDC-10 female connector on flat cable (01)',
    author: 'Retired electrician',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    fileUrl:
      'https://commons.wikimedia.org/wiki/File:IDC-10_female_connector_on_flat_cable_(01).jpg',
    use: 'Ribbon Cables card photograph — cropped and resized',
  },
  {
    title: 'U.S. power cord IEC 320.agr.jpg',
    author: 'ArnoldReinhold',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    fileUrl: 'https://commons.wikimedia.org/wiki/File:U.S._power_cord_IEC_320.agr.jpg',
    use: 'Power Supply Cords card photograph — cropped, resized and optimised',
  },
  {
    title: '2.1 mm DC Plug.jpg',
    author: 'oomlout',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    fileUrl: 'https://commons.wikimedia.org/wiki/File:2.1_mm_DC_Plug.jpg',
    use: 'DC Power Cords card photograph — resized and optimised',
  },
  {
    title: 'Cable-lacing-harness-mockup.jpg',
    author: 'David J. Fred (Dfred)',
    license: 'CC BY-SA 2.5',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/',
    fileUrl: 'https://commons.wikimedia.org/wiki/File:Cable-lacing-harness-mockup.jpg',
    use: 'Harness Cords card photograph — resized and colour-graded',
  },
  {
    title: 'BNC connector with 10BASE2 cable-92170.jpg',
    author: 'Raimond Spekking',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    fileUrl:
      'https://commons.wikimedia.org/wiki/File:BNC_connector_with_10BASE2_cable-92170.jpg',
    use: 'Connector Cables card photograph — cropped, resized and optimised',
  },
  {
    title: 'Computer HDMI cable (2026).jpg',
    author: 'Gpkp',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    fileUrl: 'https://commons.wikimedia.org/wiki/File:Computer_HDMI_cable_(2026).jpg',
    use: 'HDMI Cables card photograph — cropped, resized and optimised',
  },
  {
    title: 'SATA-cable.jpg',
    author: 'Evan-Amos',
    license: 'Public domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    fileUrl: 'https://commons.wikimedia.org/wiki/File:SATA-cable.jpg',
    use: 'SATA Cables card photograph — cropped, upscaled and optimised',
  },
  {
    title: 'Vga-cable.jpg',
    author: 'Evan-Amos',
    license: 'Public domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    fileUrl: 'https://commons.wikimedia.org/wiki/File:Vga-cable.jpg',
    use: 'VGA Cables card photograph — cropped, resized and optimised',
  },
  {
    title: 'USB A & B cable.agr.jpg',
    author: 'ArnoldReinhold',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    fileUrl: 'https://commons.wikimedia.org/wiki/File:USB_A_%26_B_cable.agr.jpg',
    use: 'USB Adapter Cables card photograph — cropped, resized and optimised',
  },
  {
    title: 'Cinch-Stecker.jpg',
    author: 'Wollschaf',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    fileUrl: 'https://commons.wikimedia.org/wiki/File:Cinch-Stecker.jpg',
    use: 'RCA Cables card photograph — cropped, resized and optimised',
  },
  {
    title: 'Audio-TRS-Mini-Plug.jpg',
    author: 'Evan-Amos',
    license: 'Public domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    fileUrl: 'https://commons.wikimedia.org/wiki/File:Audio-TRS-Mini-Plug.jpg',
    use: 'Auxiliary Cables card photograph — cropped, resized and optimised',
  },
  {
    title: 'Microphone Cables (2011-02-07 by Kevin B 3).jpg',
    author: 'Kevin B 3',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    fileUrl:
      'https://commons.wikimedia.org/wiki/File:Microphone_Cables_(2011-02-07_by_Kevin_B_3).jpg',
    use: 'Microphone Cables card photograph — cropped, resized and optimised',
  },
  {
    title: 'AntiStatic-Wrist-Guard.jpg',
    author: 'Evan-Amos',
    license: 'Public domain',
    licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
    fileUrl: 'https://commons.wikimedia.org/wiki/File:AntiStatic-Wrist-Guard.jpg',
    use: 'ESD Grounding Cords card photograph — cropped, resized and optimised',
  },
]

function CreditsDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[86dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Image credits & usage</DialogTitle>
          <DialogDescription>
            A transparent record of the photography behind this website and how each image is
            used.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-5 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">
              Ragam Enterprises product photographs
            </h3>
            <p className="mt-1.5">
              3-Pin Power Cords, Computer Cords and Multi-color Wire Harness Assembly card
              photographs come from Ragam Enterprises’ own IndiaMART catalogue. They were
              upscaled, colour-graded and placed on a studio background for this website.
            </p>
          </section>

          <Separator />

          <section>
            <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">
              Homepage process film
            </h3>
            <p className="mt-1.5">
              The 8-second hero loop is an original edit, colour grade and re-frame of
              representative cable-manufacturing footage — copper drawing, extrusion, cutting,
              crimping and moulding. It is representative process imagery and does not depict
              Ragam Enterprises’ own plant, staff or finished products. Visitors who prefer
              reduced motion see the film’s poster frame instead.
            </p>
          </section>

          <Separator />

          <section>
            <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">
              Pexels — free to use under the Pexels License
            </h3>
            <ul className="mt-2 flex flex-col gap-1.5">
              {PEXELS_CREDITS.map((item) => (
                <li key={item.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <span>{item.use}</span>
                  <a
                    href={`https://www.pexels.com/photo/${item.id}/`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[0.68rem] font-semibold text-teal-deep hover:underline"
                  >
                    Pexels #{item.id}
                    <ExternalLink className="size-3" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs">
              Pexels photography is representative industry imagery. It does not depict Ragam
              Enterprises’ own factory, staff or finished products unless explicitly labelled
              “Ragam product photo”. Images were cropped, colour-graded and optimised.
            </p>
          </section>

          <Separator />

          <section>
            <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">
              Wikimedia Commons
            </h3>
            <ul className="mt-2 flex flex-col gap-3">
              {WIKI_CREDITS.map((item) => (
                <li key={item.title} className="rounded-2xl border border-line/80 bg-mist/70 p-3.5">
                  <a
                    href={item.fileUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 font-semibold text-ink hover:text-teal-deep hover:underline"
                  >
                    {item.title}
                    <ExternalLink className="size-3.5" />
                  </a>
                  <p className="mt-1 text-xs">
                    By {item.author} ·{' '}
                    <a
                      href={item.licenseUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-semibold text-teal-deep hover:underline"
                    >
                      {item.license}
                    </a>
                    . {item.use}.
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-xs">
              Wikimedia Commons photographs are representative product photography of each cable
              type — they do not depict Ragam Enterprises products. Images were cropped, resized
              and optimised. CC BY / CC BY-SA images are credited to their authors under the
              linked licences.
            </p>
          </section>

          <p className="rounded-2xl border border-line/80 bg-mist/70 p-3.5 text-xs">
            The interactive 3D cord preview, 3D Ragam brand mark and vector logo are original
            renders built for this website. They are illustrative; actual products follow your
            approved sample or drawing.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function Footer() {
  const [creditsOpen, setCreditsOpen] = useState(false)

  const filterCategory = (id: CategoryId) => {
    window.dispatchEvent(new CustomEvent('ragam:filter', { detail: id }))
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="relative overflow-hidden bg-[#070a15] pt-16 pb-8 text-white/55">
      <div className="bg-rainbow-line absolute inset-x-0 top-0 h-1" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
      <div
        className="aurora-drift pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(15,163,155,0.18),transparent_66%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="aurora-drift-rev pointer-events-none absolute -right-20 -bottom-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(22,104,255,0.14),transparent_66%)] blur-3xl"
        aria-hidden="true"
      />
      <WireTrace
        className="pointer-events-none absolute right-0 -bottom-10 hidden h-[320px] w-[520px] opacity-25 lg:block"
        stroke="rgba(140, 190, 255, 0.55)"
      />
      <div className="container-page relative">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.75fr_0.8fr_1.1fr] lg:gap-12">
          {/* Brand */}
          <div>
            <a href="#home" aria-label="Ragam Enterprises — back to top" className="inline-block rounded-lg">
              <RagamLogo onDark />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50">
              Ragam Enterprises is a GST-verified manufacturer of power cords, wiring harnesses,
              wires and cables in Narela, New Delhi. Serving OEMs, appliance brands and
              wholesalers across India since 1983.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.68rem] font-medium text-white/65">
                <ShieldCheck className="size-3.5 text-teal-bright" />
                GST-verified
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.68rem] font-medium text-white/65">
                Est. 1983
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.68rem] font-medium text-white/65">
                IndiaMART member since 2011
              </span>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.02em] text-white">Products</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {CATEGORY_LINKS.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => filterCategory(cat.id)}
                    className="text-left text-white/55 transition hover:text-teal-bright"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => filterCategory('power-cords')}
                  className="text-left text-white/55 transition hover:text-teal-bright"
                >
                  2-Pin & 3-Pin Power Cords
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => filterCategory('wiring-harness')}
                  className="text-left text-white/55 transition hover:text-teal-bright"
                >
                  Home Appliance Wiring Harness
                </button>
              </li>
              <li>
                <a
                  href={COMPANY.indiaMartPowerCordsUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-white/55 transition hover:text-teal-bright"
                >
                  Full IndiaMART catalogue
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.02em] text-white">Company</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/55 transition hover:text-teal-bright">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.02em] text-white">Contact</h3>
            <ul className="mt-4 flex flex-col gap-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-teal-bright" />
                <span className="text-white/60">
                  <span className="block font-semibold text-white/85">Ragam Enterprises</span>
                  Narela, New Delhi, Delhi 110040, India
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-teal-bright" />
                <span>
                  <a href={COMPANY.phoneHref} className="block font-semibold text-white/85 transition hover:text-teal-bright">
                    {COMPANY.phoneDisplay}
                  </a>
                  <span className="text-xs text-white/40">IndiaMART contact line</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-teal-bright" />
                <span>
                  <span className="block font-mono text-xs font-semibold tracking-wide text-white/80">
                    GSTIN {COMPANY.gstin}
                  </span>
                  <span className="text-xs text-white/40">
                    Proprietorship · Registered 2017
                  </span>
                </span>
              </li>
            </ul>
            <Button
              asChild
              size="sm"
              className="mt-5 h-10 bg-white text-ink hover:bg-white/90"
            >
              <a href={COMPANY.indiaMartUrl} target="_blank" rel="noreferrer noopener">
                Message on IndiaMART
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>

        <Separator className="mt-12 bg-white/8" />

        <div className="mt-6 flex flex-col gap-4 text-xs text-white/38 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 Ragam Enterprises. All rights reserved.</p>
          <p className="max-w-xl lg:text-center">
            Power cord, wire harness & PVC cable manufacturer in Narela, New Delhi · GSTIN{' '}
            {COMPANY.gstin}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setCreditsOpen(true)}
              className="font-medium text-white/48 underline-offset-4 transition hover:text-teal-bright hover:underline"
            >
              Image credits
            </button>
            <a
              href="https://ragam-enterprises.jkjatin083.workers.dev/"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-medium text-white/35 transition hover:text-white/70"
            >
              <LockKeyhole className="size-3" />
              Team ERP
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex size-8 items-center justify-center rounded-full border border-white/12 text-white/60 transition hover:border-teal-bright/50 hover:text-teal-bright"
            >
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </div>
      </div>

      <CreditsDialog open={creditsOpen} onOpenChange={setCreditsOpen} />
    </footer>
  )
}
