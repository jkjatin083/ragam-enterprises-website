# AGENTS.md — Ragam Enterprises Website

Guidance for AI coding agents working in this repository.

## Project at a glance

- **What:** Single-page marketing + catalogue website for Ragam Enterprises — a GST-verified power cord, wire harness and PVC cable manufacturer in Narela, New Delhi (Est. 1983).
- **Stack:** React 19, TypeScript 7, Vite 8, Tailwind CSS v4, shadcn-style components (Radix primitives in `src/components/ui`), Motion (`motion/react`), React Hook Form + Zod, cmdk, sonner, lucide-react.
- **Design system:** Read [`DESIGN.md`](./DESIGN.md) before changing UI. Direction is photography-first industrial (SpaceX-inspired) with UKB-inspired bright electric accents and component motion.
- **Live target:** GitHub Pages at `https://jkjatin083.github.io/ragam-enterprises-website/` (relative `base: './'` in `vite.config.ts`).
- **Deployment:** `.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages on pushes to `main`.

## Commands (Windows PowerShell)

> Use `npm.cmd` / `npx.cmd` — `npm.ps1` is blocked by the execution policy. Always set the working directory to this repo (`C:\Users\Admin\ragam-enterprises-website`); the default shell directory may be `C:\Windows\system32`.

| Task | Command |
| --- | --- |
| Dev server (127.0.0.1:5173) | `npm.cmd run dev` |
| Type-check | `npx.cmd tsc -b` |
| Production build | `npm.cmd run build` |
| Preview build (port 4173) | `npm.cmd run preview` |
| Lint (oxlint) | `npm.cmd run lint` |
| Rebuild image set | `npm.cmd run images` |
| Dev-only 3D studio | open `http://127.0.0.1:5173/?studio=1` |

## Repository map

```
index.html                     SEO meta, Open Graph, JSON-LD, LCP preload, noscript
public/                        favicon/PWA icons, og-cover.jpg, robots.txt, sitemap.xml, images/, video/
  video/                       Hero process film (ragam-hero-480.mp4 default, ragam-hero-720.mp4 desktop; 8 s silent loops) + poster
  images/products/             WebP product cards (2400×1800 + 800×600 -sm)
  images/real/                 WebP hero/section photography
assets-source/                 Original source photography (NOT deployed) + stock/ originals
scripts/process-images.mjs     Sharp pipeline → public/images (run via npm run images)
src/
  App.tsx                      Page composition, providers, ScrollProgress, MotionConfig
  index.css                    Tailwind v4 tokens (@theme), utilities, keyframes, reduced motion
  main.tsx                     Entry; mounts App or StudioPage (?studio=)
  StudioPage.tsx + src/three/  Dev-only Three.js cord studio (?studio=1); never mounted on the homepage
  lib/data.ts                  Company facts, products, categories, industries, process, FAQs
  lib/enquiry.tsx              Enquiry cart context + localStorage
  lib/site-context.ts          Actions context (openProduct, openSearch)
  lib/utils.ts                 cn(), assetUrl() (respects Vite BASE_URL)
  components/ui/               shadcn-style primitives (Radix based) — do not run shadcn CLI
  components/site/             Page sections: Header, Hero, CapabilityMarquee, ProductCatalog,
                               Capabilities, Story, Configurator, Process, Industries, Faq, CtaBand,
                               Footer, ProductDialog, EnquirySheet, CommandMenu, Reveal, ScrollProgress,
                               MotionGraphics (SpotlightCard, RotatingBadge, WireTrace, HeroParticles),
                               AnimatedNumber, Logo
.github/workflows/deploy.yml   GitHub Pages build + deploy
DESIGN.md                      Full visual system + agent guide
CREDITS.md                     Photography credits and usage
```

## Guardrails

1. **Never run `npx shadcn ...` in this environment.** The CLI previously resolved to a sibling project (`C:\Users\Admin\ragam-enterprises`). UI primitives are hand-maintained in `src/components/ui`. Leave sibling ERP repos untouched.
2. **No 3D on the homepage.** The production homepage ships no WebGL/Three.js code, GLB models or 3D product cards — the homepage 3D product studio was removed because the `three-vendor` chunk plus GLB downloads slowed the site down. Do not re-add it. The original Three.js cord studio remains dev-only at `?studio=1` (`import.meta.env.DEV`), stays in a separate `three-vendor` chunk in `vite.config.ts`, and must never appear in `dist/index.html` preloads or the production bundle.
3. **Layout is full-width.** `.container-page` must stay `max-width: none` with `padding-inline: clamp(1.5rem, 3vw, 3.25rem)`. Inner text max-widths are fine; a centered page container is not.
4. **Product photos with `blend: true`** (3-pin, computer, multi-color harness) rely on `.product-media` + `mix-blend-multiply` + `object-contain`. Do not switch them to `object-cover`.
5. **Keep claims factual.** Only use verified facts already in `src/lib/data.ts`: Est. 1983, Narela New Delhi 110040, GSTIN 07AAIPB7632D1Z2 (registered 2017), proprietor Ravinder Nath Bhardwaj, 11–25 employees, ₹5–25 Cr turnover band, IndiaMART member since July 2011, 36 listed products, phone +91 8047 312 393 (IndiaMART line). Never invent certifications (ISO/BIS/ISI) or customers.
6. **Stock photography must stay labelled.** Keep “representative image” context labels and update `Footer.tsx` credits (and `CREDITS.md`) whenever a Pexels/Wikimedia image is added, swapped or removed.
7. **Never hand-edit `public/images/products|real` WebPs.** Change `scripts/process-images.mjs` and re-run `npm.cmd run images`. Raw originals live in `assets-source/` (not in `public/`).
8. **Respect reduced motion.** New animations use `motion/react` (`useReducedMotion`, `MotionConfig reducedMotion="user"` already wraps the app) or CSS that is disabled inside the `prefers-reduced-motion` block in `src/index.css`. Every new CSS animation class must be added to that block's kill list; canvas motion (e.g. `HeroParticles`) must return null / not start under `useReducedMotion()`.
9. **TypeScript is strict about unused locals.** Run `npx.cmd tsc -b` after edits. `tsconfig.app.json` uses `paths: { "@/*": ["./src/*"] }` without `baseUrl` (TS 7).
10. **Motion typing:** define reusable easings as `[number, number, number, number]` tuples when used inside `Variants`.
11. **Menubar is always off-white.** The sticky `<header>` in `Header.tsx` is a transparent sticky wrapper (`pt-3`) holding a floating glass capsule (`rounded-[1.6rem] border-ink/10 bg-paper/88` → `bg-paper/94` + `backdrop-blur-2xl` when scrolled, `70px → 60px`). It stays in the off-white/paper family in both top and scrolled states (only height, background opacity and scroll shadow change) — keep the dark logo, ink nav links, recessed pill nav with white sliding active pill, and light search/menu pills; the utility strip above stays dark `#060915`. The mega menu panel is an `AnimatePresence` sibling under the capsule that relies on header `onMouseLeave`, outside pointerdown and Escape to close.
12. **Catalogue size:** 22 featured products in `src/lib/data.ts` — Power Cords 8, Wiring Harness 4, Wires & Cables 10 — selected from Ragam's 36 IndiaMART listings and the cable/power groups on IndiaMART's [PCI cards/adapters category page](https://dir.indiamart.com/indianexporters/pci-cards-adapters.html). Header mega-menu shows the first 5 (`PRODUCTS.slice(0, 5)`); keep new items grouped by category. When adding products, update `index.html` (ItemList JSON-LD `numberOfItems` + item, keywords), `Footer.tsx` credits / `CREDITS.md` for any new imagery, and `README.md` counts.
13. **Hero film stays light and smooth.** Only ship the 480p (`ragam-hero-480.mp4`, ~0.86 MB) and 720p (`ragam-hero-720.mp4`, ~1.9 MB) H.264 encodes plus the 1280×720 poster (~144 KB); never put the old 8.5 MB 1080p master back in `public/`. The colour grade is baked into the encodes and poster — do not put CSS `filter`, full-screen `noise-overlay` or `backdrop-blur` layers over the moving video. `Hero.tsx` picks a tier in `getTier()`: `off` = poster only (save-data, 2G, ≤2 cores & ≤2 GB), `lite` = 480p without particles or pointer parallax (≤4 cores or ≤4 GB), `full` = 720p + effects only on ≥768px viewports; every other phone/narrow window gets 480p. Keep the 3D studio out of the homepage (guardrail 2).

## Design change checklist

- Colours follow `DESIGN.md` tokens: `ink`, `paper`, `teal*`, `copper*`, and the bright set (`electric`, `electric-deep`, `aqua`, `sun`, `tangerine`, `magenta`, `grape`, `lime`).
- Headings: `.text-gradient-bright` on dark surfaces, `.text-gradient-electric` on light surfaces. One highlight per heading.
- Category coding stays consistent: Power cords = electric blue, Wiring harness = sun/tangerine, Wires & cables = grape.
- New section labels use `<SectionLabel index="NN">…</SectionLabel>` and wrap content in `<Reveal>` where appropriate.
- Buttons: gradient electric for primary dark actions, `bg-sun text-ink` for high-conversion photo CTA, `bg-ink` on light surfaces, outline for secondary.

## Verification before committing

```powershell
Set-Location C:\Users\Admin\ragam-enterprises-website
npx.cmd tsc -b
npm.cmd run lint
npm.cmd run build
```

If Playwright is needed, a working setup exists at `C:\Users\Admin\AppData\Local\Temp\opencode\pw` using `playwright-core` with Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`. Test both desktop (1440×900) and mobile (390×844), check no console errors, no broken images, no horizontal overflow, and re-run the key flows:

- Category filter + product search
- Product dialog (Overview/Specifications tabs) → add to enquiry
- Enquiry sheet → validation → summary + copy
- Configurator (family/end/length/colour) → spec code → add custom spec
- Command palette (Ctrl+K) → open product
- Mobile menu category jump → add to enquiry → sheet
- Image credits dialog

## Environment notes

- Workspace shell starts in `C:\Windows\system32`; always pass `workdir` or `Set-Location`.
- Google Images is IP-blocked from this machine; use the Pexels CDN/API-free search pages via Playwright (headed) or Wikimedia Commons when new stock photos are required.
- Commit style: concise imperative subject lines (e.g., `Add bright accent system and motion pass`).

## Current status / deploying

- Git remote: `https://github.com/jkjatin083/ragam-enterprises-website` (public).
- GitHub Pages is configured with `build_type=workflow`; `.github/workflows/deploy.yml` runs on push to `main`.
- Local production preview: `npm.cmd run preview` → `http://localhost:4173/`.
