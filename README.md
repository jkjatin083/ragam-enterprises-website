# Ragam Enterprises — Website

A premium, SEO-optimised single-page website for **Ragam Enterprises**, a GST-verified manufacturer of power cords, wire harnesses, PVC cable batches and wire bundles in Narela, New Delhi — making connections since **1983**.

Built with real 2K photography, a photography-first industrial art direction (SpaceX-inspired) and bright UKB-inspired colour energy, category-coded product cards, an interactive custom-spec configurator and a full enquiry workflow.

- **Live site (GitHub Pages):** https://jkjatin083.github.io/ragam-enterprises-website/
- **Repository:** https://github.com/jkjatin083/ragam-enterprises-website
- **Local production preview:** `npm.cmd run preview` → http://localhost:4173/

---

## Highlights

- **Real photography throughout** — copper wire coils, PVC granules, colour-coded wire bundles, cable reels and Ragam's own IndiaMART product photos, delivered as responsive WebP (`2400×1800` + `800×600` cards, up to `2560×1440` section imagery).
- **Bright, moving design system** — floating off-white glass pill menubar (shrinking capsule, scroll-spy sliding active pill, 3-column Products mega menu, restyled mobile sheet), electric blue → aqua CTAs, sun-yellow conversion accents, category-coded product cards, rainbow scroll-progress bar with comet head, tilted ink capability marquee band, interactive 3D product studio (lazy WebGL; meshopt-compressed GLB models with hotspots, finish colourways and exploded view), count-up hero stats, scroll-linked quality timeline with a travelling pulse dot, pointer-tracking spotlight cards, drifting aurora glows and current traces, rotating circular seals, hero constellation particles, and a gradient-bordered live spec card. Fully documented in [`DESIGN.md`](./DESIGN.md).
- **Product catalogue** — 22 featured products across Power Cords (8), Wiring Harness (4) and Wires & Cables (10): 2-pin, 3-pin, computer, A/V and plastic cords; power supply, extension and DC power cords; home appliance & multi-colour harnesses, harness cords and connector cables; multi-core PVC, ribbon, HDMI, SATA, VGA, USB adapter, RCA, auxiliary, microphone and ESD grounding cables. Instant category filter + keyword search across descriptions and specs; product dialogs with Overview / Specifications / Customisation tabs.
- **Catalogue expansion from IndiaMART** — the cable & power items from IndiaMART's [PCI cards / cables / adapters category page](https://dir.indiamart.com/indianexporters/pci-cards-adapters.html) were added as made-to-order products (Computer Cables, Power Cords, AV Cables and USB Converters groups). Non-cable groups on that page (motherboards, USB dongles/hubs, server processors, SCSI connectors) were intentionally excluded; photography uses Wikimedia Commons / Pexels sources with full credits in [`CREDITS.md`](./CREDITS.md).
- **Custom-spec configurator** — choose family, connector/end, length and colour; live reference code (`RG-PC-3P-100-BK`), animated preview and one-click add to enquiry.
- **Enquiry workflow** — persistent enquiry list (localStorage), React Hook Form + Zod validation, generated enquiry summary with copy-to-clipboard, IndiaMART hand-off and phone CTA. No backend required.
- **Command palette** — `Ctrl + K` / `⌘K` quick search across products and page sections.
- **SEO** — descriptive title/description/keywords, canonical, Open Graph + Twitter cards with a generated 1200×630 cover, Organization/LocalBusiness + WebSite + 9 Product `ItemList` + FAQPage JSON-LD, `robots.txt`, image-enhanced `sitemap.xml`, PWA manifest and icons, semantic landmarks, `noscript` summary and descriptive alt text.
- **Accessible & responsive** — keyboard-friendly Radix primitives, skip link, focus-visible rings, `aria-live` result counts, reduced-motion support, full-width fluid layout from 320px to ultrawide.
- **Dev-only 3D studio** — the original Three.js cord preview still lives behind `?studio=1` for development, and is never shipped on the homepage.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TypeScript 7 + Vite 8 |
| Styling | Tailwind CSS v4 (`@theme` tokens, custom utilities, keyframes) |
| Components | shadcn-style primitives built on Radix UI (`src/components/ui`) — manually maintained |
| Motion | `motion` (`motion/react`): reveals, layout transitions, scroll progress, scroll-linked timeline, hero pointer parallax, count-up numbers; plus lightweight CSS + canvas motion graphics (`MotionGraphics.tsx`) |
| Forms | React Hook Form + Zod |
| UI utilities | lucide-react icons, cmdk, sonner, class-variance-authority, tailwind-merge |
| Fonts | Sora Variable (display), Manrope Variable (body), JetBrains Mono Variable (engineering labels) — self-hosted via Fontsource |
| Images | Sharp pipeline for WebP generation (`scripts/process-images.mjs`) |
| Linting | oxlint |
| CI/CD | GitHub Actions → GitHub Pages |

## Getting started

> On Windows, use `npm.cmd` / `npx.cmd` if PowerShell blocks `npm.ps1`.
> Requires Node 20.19+ (or 22.12+).

```powershell
npm.cmd install
npm.cmd run dev          # http://127.0.0.1:5173
npm.cmd run build        # tsc -b + vite build → dist/
npm.cmd run preview      # production preview on http://localhost:4173
npm.cmd run typecheck    # tsc -b
npm.cmd run lint         # oxlint
npm.cmd run images       # rebuild public/images from assets-source/
```

Dev-only 3D studio: `http://127.0.0.1:5173/?studio=1`.

## Project structure

```
.
├─ index.html                    SEO meta, Open Graph, JSON-LD, LCP preload, noscript
├─ DESIGN.md                     Design system: palette, type, components, motion, agent guide
├─ AGENTS.md                     Working guide for AI/coding agents
├─ CREDITS.md                    Photography credits & usage
├─ public/
│  ├─ images/products/           Product card WebPs (2400×1800 + 800×600 -sm)
│  ├─ images/real/               Section photography WebPs
│  ├─ video/                     Silent 8 s hero process film + poster frame
│  ├─ favicon.svg, android-chrome-*.png, apple-touch-icon.png
│  ├─ og-cover.jpg               Social share cover (1200×630)
│  ├─ robots.txt, sitemap.xml, site.webmanifest
├─ assets-source/                Original source photos for the Sharp pipeline (not deployed)
├─ scripts/process-images.mjs    Image build pipeline
├─ src/
│  ├─ App.tsx                    Page composition + providers + ScrollProgress
│  ├─ index.css                  Tailwind v4 tokens, utilities, keyframes, reduced-motion
│  ├─ main.tsx                   Entry (mounts App or dev StudioPage)
│  ├─ StudioPage.tsx, three/     Dev-only 3D studio
│  ├─ lib/                       data.ts (company, products, FAQs), enquiry.tsx, site-context.ts, utils.ts, logo-data.ts
│  └─ components/
│     ├─ ui/                     shadcn-style primitives (button, card, dialog, sheet, command, …)
│     └─ site/                   Header, Hero, CapabilityMarquee, ProductCatalog, ProductDialog,
│                                Capabilities, Story, Configurator, Process, Industries, Faq,
│                                CtaBand, Footer, EnquirySheet, CommandMenu, Reveal, ScrollProgress,
│                                MotionGraphics, AnimatedNumber, Logo
└─ .github/workflows/deploy.yml  GitHub Pages build + deploy
```

## Page sections

1. **Header** — dark utility strip above a floating off-white glass pill (70 → 60px on scroll) with scroll-spy sliding active pill, 3-column Products mega menu (categories, popular products, customisation promo) and a numbered mobile sheet.
2. **Hero** — full-bleed 8 s silent process film (copper → drawing → extrusion → stripping → crimping → moulding → finished coil) brightened behind a centered radial ink scrim, centered copy with glass eyebrow pill, count-up stats (`40+ yrs`, `36 products`, `15 yrs`), gradient CTAs, constellation particles, rotating seal, scroll cue and subtle film parallax. Reduced-motion visitors get the poster frame.
3. **Capability marquee** — single tilted ink band drifting right with teal dot separators and product keywords.
4. **Product range (`#products`)** — search + category filters, 22 category-coded product cards, spec dialogs, add-to-enquiry.
4b. **3D product studio (`#studio3d`)** — interactive GLB previews (wire harness by default): orbit/zoom, clickable parts + hotspots, exploded view, finish colourways, wireframe and camera presets; lazy-loads only as the section approaches the viewport.
5. **Capabilities (`#capabilities`)** — dark bento: production rack, bright annealed copper, PVC batches, four manufacturing pillars (grommets, strain relief, testing & packing, wire bundles & looms) with spotlight hover, aurora blobs and current traces.
6. **About (`#about`)** — company facts (Est. 1983, GSTIN, turnover band, IndiaMART history) + real product showcase.
7. **Customisation (`#customise`)** — interactive configurator, animated live spec card, 3-step custom order process.
8. **Quality & process (`#quality`)** — scroll-linked 4-step quality timeline with a travelling pulse dot over real cable-reel photography.
9. **Industries (`#industries`)** — 8 application areas with bright gradient icon tiles and soft spotlight hover.
10. **FAQ (`#faq`)** — six common buyer questions with accordion.
11. **Contact (`#contact`)** — neon-lit plug & socket photo band with quote CTA, phone and IndiaMART links, current traces and rotating seal.
12. **Footer** — navigation, contact facts, GSTIN, image credits dialog, back-to-top.

## Verified company facts used on the site

| Field | Value |
| --- | --- |
| Established | 1983 |
| Location | Narela, New Delhi, Delhi 110040, India |
| GSTIN | `07AAIPB7632D1Z2` (registered 2017) |
| Legal status | Proprietorship manufacturer |
| Owner | Ravinder Nath Bhardwaj |
| Team size | 11–25 people |
| GST turnover band | ₹5–25 Cr (as listed on IndiaMART) |
| IndiaMART member | Since July 2011 · 36 listed products |
| Phone (IndiaMART line) | +91 8047 312 393 |
| IndiaMART | https://www.indiamart.com/ragam-enterprises/ |

No unverified certifications or client claims are made anywhere on the site.

## Image pipeline

All photography is pre-optimised and committed under `public/images/`. Raw sources are kept in `assets-source/` (outside `public/`, so they are never deployed).

```powershell
npm.cmd run images
```

This runs `scripts/process-images.mjs`, which crops, colour-grades, sharpens and encodes:
- `public/images/products/<slug>.webp` (2400×1800) and `<slug>-sm.webp` (800×600)
- `public/images/real/*.webp` for section use

Three product cards use Ragam Enterprises' own IndiaMART photos (`blend: true`) — these are composited on a warm studio gradient with `mix-blend-multiply` and must stay `object-contain`. See [`CREDITS.md`](./CREDITS.md) for the full source list, and use the **Image credits** dialog in the footer for the in-site record.

## SEO & metadata

- `index.html` holds title, description, keywords, canonical, Open Graph/Twitter tags, theme colour, geo tags, LCP preload (`video/ragam-hero-poster.jpg`) and four JSON-LD blocks (Organization + LocalBusiness, WebSite, ItemList of 22 Products, FAQPage).
- `public/robots.txt` allows all crawlers and points to the sitemap.
- `public/sitemap.xml` lists the canonical URL with `lastmod`, `changefreq`, `priority` and four image entries.
- `public/og-cover.jpg` (1200×630) is regenerated from the live hero at 1440×756 DPR 2 and cropped with Sharp.
- Primary keyword targets: *power cord manufacturer in Delhi / India, 2 pin power cord manufacturer, 3 pin power cord supplier, power supply cords, extension cords, DC power cords, computer power cords, wire harness manufacturer New Delhi, harness cords, connector cables, PVC cable manufacturer, ribbon cable supplier, PVC cable compound supplier, copper wire conductor supplier, wire bundle manufacturer, HDMI cable manufacturer, VGA cable supplier, SATA cable manufacturer, USB adapter cables, RCA cable supplier, auxiliary cable manufacturer, microphone cable manufacturer, ESD grounding cord supplier, custom power cords*.

## Deployment

`main` is deployed automatically by GitHub Actions (`.github/workflows/deploy.yml`) to GitHub Pages using `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages`. The Vite `base` is `./`, so the build also works from any sub-path or static host (Cloudflare Pages, Netlify, S3, etc.).

To trigger a manual deployment, run the workflow from the repository's **Actions** tab (`workflow_dispatch`) or push to `main`.

### Local production server

```powershell
npm.cmd run build
npm.cmd run preview     # http://localhost:4173/ (0.0.0.0:4173)
```

## Design & workflow references

- [`DESIGN.md`](./DESIGN.md) — full design system in Stitch / [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) format (chosen direction: SpaceX-inspired photography-first canvas + Ragam teal/navy/copper + UKB-inspired bright accents and component motion).
- [UKB Electronics — Electronics Products](https://ukbelectronics.com/electronics-products/) — inspiration for bright colour energy and component motion only; no assets or copy were copied.
- [MotionSites](https://www.motionsites.ai/) — layout and motion inspiration for the floating glass pill navigation, centered cinematic hero, constellation particles, rotating seals and spotlight/current motion graphics only; no assets or copy were copied.
- Product, company and catalogue facts sourced from Ragam Enterprises' IndiaMART storefront and catalogue pages.
- Photography credits: [`CREDITS.md`](./CREDITS.md).

## Licence

Website source © 2026 Ragam Enterprises. Third-party photography remains under its respective licences (Pexels License, CC0 1.0) as listed in `CREDITS.md`. Fonts (Sora, Manrope, JetBrains Mono) are licensed under the SIL Open Font License.
