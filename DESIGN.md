---
version: alpha
name: Ragam Industrial Bright
description: >-
  A photography-first industrial brand system for Ragam Enterprises. Deep ink-navy
  canvases carry full-bleed real photography (bright annealed copper, PVC granules,
  wire bundles, cable reels) while warm paper sections keep long-form product browsing
  calm. A bright UKB-inspired energy layer — electric blue, aqua, sun yellow, tangerine,
  magenta and grape — is applied sparingly to key actions, category coding, status and
  motion. Corners are generous and confident (16–36px), type is modern geometric
  (Sora display + Manrope body + JetBrains Mono for engineering labels), and every
  section has a deliberate entrance, hover or scroll-linked behaviour.
colors:
  # Brand core
  ink: "#0b1020"
  ink-2: "#111936"
  ink-3: "#1a2448"
  navy: "#22156b"
  teal: "#0fa39b"
  teal-bright: "#2bd4c8"
  teal-deep: "#0a6b66"
  copper: "#d68a4c"
  copper-light: "#f0c194"
  # Light surfaces
  paper: "#f5f2ec"
  mist: "#faf8f4"
  sand: "#e9e3d9"
  line: "#ded8cd"
  card: "#ffffff"
  ink-muted: "#646977"
  # Bright energy accents (UKB-inspired, used as accents — never full backgrounds)
  electric: "#1668ff"
  electric-deep: "#0c47c7"
  aqua: "#00b8c9"
  sun: "#ffd23f"
  tangerine: "#ff7a1a"
  magenta: "#ff4d8d"
  grape: "#6d4aff"
  lime: "#84d93b"
  ok: "#17835b"
  # Category coding (product catalogue)
  category-power-cords: "#1668ff"
  category-wiring-harness: "#ffd23f"
  category-wires-cables: "#6d4aff"
typography:
  display:
    fontFamily: "Sora Variable, Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    weight: 600
    tracking: "-0.035em to -0.05em"
    usage: "h1/h2/h3, stat numbers, product names"
  h1:
    fontFamily: "Sora Variable"
    fontSize: "clamp(2.9rem, 5vw, 5.1rem)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.05em"
  h2:
    fontFamily: "Sora Variable"
    fontSize: "clamp(2.25rem, 4vw, 3.65rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.045em"
  h3:
    fontFamily: "Sora Variable"
    fontSize: "1.3rem – 1.65rem"
    fontWeight: 600
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem – 1.0625rem"
    lineHeight: 1.7 – 1.75
    weight: 400 – 600
  label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.56rem – 0.75rem"
    letterSpacing: "0.14em – 0.18em"
    textTransform: uppercase
    usage: ".eyebrow, spec codes, stat units, small captions"
rounded:
  sm: "10px"
  md: "12px"
  lg: "14px"
  xl: "18px"
  card: "1.75rem (28px)"
  media: "1.35rem – 2.1rem"
  band: "2.4rem (38px)"
  pill: "999px"
spacing:
  page-gutter: "clamp(1.5rem, 3vw, 3.25rem)"
  section-y: "5rem (mobile) / 7rem (lg)"
  grid-gap: "1rem – 1.5rem"
  container: "full-width, edge to edge. No centered max-width wrapper."
components:
  button-primary:
    background: "linear-gradient(95deg, #0c47c7 0%, #1668ff 52%, #0b8fb5 100%) on dark; #0b1020 on light"
    foreground: "#ffffff"
    shape: "rounded-full"
    height: "40px (sm) / 48px (lg) / 52px (xl)"
  button-sun:
    background: "#ffd23f"
    foreground: "#0b1020"
    usage: "Primary conversion CTA on dark photo bands (Request a quote, GST pill)"
  button-outline-dark:
    background: "rgba(255,255,255,0.035) + backdrop-blur"
    border: "rgba(255,255,255,0.18), hover border sun/45"
    foreground: "#ffffff"
  card-product:
    surface: "#ffffff"
    border: "#ded8cd, hover ink/15"
    radius: "1.75rem"
    topBar: "4px category gradient (electric→aqua→teal | sun→tangerine→magenta | grape→magenta→electric)"
    media: "4:3; studio blend for Ragam product photos (mix-blend-multiply on warm radial)"
  badge-category:
    power-cords: "bg electric, text white"
    wiring-harness: "bg sun, text ink"
    wires-cables: "bg grape, text white"
  spec-card:
    surface: "radial-gradient(120% 120% at 15% 0%, #1b2652, #0d142a 50%, #080c19)"
    border: "1.5px gradient electric → aqua → sun wrapper"
    text: "white / white-45 muted, aqua spec code"
  eyebrow-pill:
    surface: "white/70 + teal border (light) or teal-bright/8 + teal-bright/30 border (dark)"
    content: "coloured status dot + mono index + label"
  nav:
    height: "floating capsule 70px (top), 60px (scrolled, blurred paper)"
    links: "compact pill nav (text-[0.8rem] base, xl 0.875rem) in a recessed capsule; sliding white active pill (layoutId) driven by scroll-spy"
    cta: "gradient Enquiry pill with white count badge"
motion:
  easing: "cubic-bezier(0.16, 1, 0.3, 1)"
  reveal: "opacity 0→1 + translateY 28px (optional scale), 0.8s, stagger 0.045–0.08s"
  hover-lift: "translateY(-6px) on product cards; -4px to -6px on interactive cards"
  hero-film: "full-bleed 8 s muted looping process film (1920×1080, 24 fps) behind centered copy, brightness 1.2, subtle pointer parallax; pauses when scrolled out of view"
  hero-particles: "lightweight canvas constellation drifting on the open sides of the hero, pointer-linked and paused off-screen"
  product-3d: "lazy WebGL studio (auto-opens on viewport approach, wire harness default): orbit/zoom, hotspot + click-part inspection, exploded slider, finish colourways, wireframe, Iso/Front/Top cameras, Ink/Studio/Electric backdrops; meshopt-compressed GLBs"
  marquee: "single tilted ink band (#070b18) drifting right, 46s linear loop; pauses on hover"
  scroll-progress: "3px rainbow bar fixed top, spring scaleX, with a comet head"
  timeline: "scroll-linked scaleY spring line in Quality & Process (electric→aqua→tangerine) with a travelling pulse dot at the progress head"
  counters: "Hero stats count from 0 in 1.35s ease-out when in view"
  image-swap: "Configurator base image fades/scales in (0.5s); spec code slides up on change (0.25s)"
  ambient-graphics: "travelling current traces (WireTrace), rotating circular text badges, spotlight cards that track the pointer, drifting aurora blobs, animated section-label pulse and gradient text shimmer"
  reduced-motion: "MotionConfig reducedMotion='user' + CSS @media disables marquee/float/pulse/spin/aurora/current/sheen/scroll-dot; Reveal renders statically; hero swaps the film for its poster frame and drops the particle canvas"
---

# Ragam Enterprises — Design System

> **Direction:** _SpaceX-inspired photography-first industrial canvas × UKB Electronics bright energy × Ragam teal / navy / copper DNA._
> Real components and processes (copper, drawing, extrusion, stripping, crimping, moulding, PVC granules, cable reels, moulded plugs) are the hero. Colour and motion are applied with intent so the page feels engineered, not decorated.

## 1. Creative North Star

Ragam Enterprises has been making power cords, wire harnesses and PVC cables in Narela, New Delhi since **1983**. The website should feel like walking a modern cable plant: dark, precise, photographic — then turning a corner into a bright, colour-coded product wall.

Three principles guide every screen:

1. **Show the material.** Bright copper, teal PVC granules, colour-coded wire bundles and finished moulds appear at 2K+ resolution. Never replace real photography with generic icons or illustration where a photograph can do the job.
2. **Engineer the hierarchy.** Full-width layout with a comfortable gutter, generous type scale, mono engineering labels (section indices, spec codes, capacity tags), and clear section anchors.
3. **Energise the action.** Electric blue → aqua gradients, sun-yellow conversion CTAs, category colour coding, animated numbers and scroll-linked lines give a traditionally conservative industry a confident, modern pulse — inspired by the bright blue/cyan energy of UKB Electronics.

## 2. Theme & Surface Rhythm

The page intentionally alternates **dark cinematic bands** with **warm paper browsing bands**:

| Order | Section | Surface | Purpose |
| --- | --- | --- | --- |
| 1 | Header + Hero | Floating off-white glass pill over full-bleed process film (`ragam-hero-8s.mp4`) under a light radial ink scrim, `#050915` fallback | Cinematic first impression, centered copy over visible film |
| 2 | Capability marquee | **Ink band** (`#070b18`) with teal-dot product keywords | Dark grounding strip between hero film and paper catalogue |
| 3 | Product catalogue | Warm paper (`#f5f2ec`), white cards | Calm, scannable browsing of 22 products |
| 3b | 3D product studio (`#studio3d`) | Ink (`#070b18`) with aurora/grid backdrop | Interactive GLB previews — lazy WebGL, opens by default on approach |
| 4 | Capabilities bento | Ink (`#0b1020`) | Material story — cable rack, conductor, PVC batches, pillars |
| 5 | Story / About | Paper | Credibility facts grid + real harness photograph |
| 6 | Configurator | Warm gradient (`#f5f2ec → #ece7dd`) | Interactive spec builder with dark gradient-bordered spec card |
| 7 | Quality & Process | White → warm gradient | Scroll-linked process timeline + cable-reel photography |
| 8 | Industries | Paper | 8 bright gradient icon tiles |
| 9 | FAQ | White | Quiet reading surface |
| 10 | CTA band | Dark photo (`neon-plug.webp`) with rainbow top line | High-contrast conversion moment |
| 11 | Footer | Deep navy (`#070a15`) with rainbow hairline | Utility close |

**Rule:** bright multi-colour gradients never fill large text sections. They live on: the 3px scroll-progress bar, 1–5px hairlines, icon tiles, category badges, buttons, and glow halos.

## 3. Colour System

### Brand core

| Token | Hex | Role |
| --- | --- | --- |
| `ink` | `#0b1020` | Primary dark canvas, dark buttons, body text on light |
| `ink-2` / `ink-3` | `#111936` / `#1a2448` | Elevated dark cards, dropdown surfaces |
| `navy` | `#22156b` | Deep accent in radial hero gradients |
| `teal` | `#0fa39b` | Brand accent, focus ring base |
| `teal-bright` | `#2bd4c8` | Accent text/icons on dark |
| `teal-deep` | `#0a6b66` | Accent text on light (AA contrast) |
| `copper` / `copper-light` | `#d68a4c` / `#f0c194` | Conductor storytelling, captions on dark |
| `paper` / `mist` / `sand` | `#f5f2ec` / `#faf8f4` / `#e9e3d9` | Warm light surfaces |
| `line` | `#ded8cd` | Light borders / dividers |
| `muted-foreground` | `#646977` | Secondary copy on light |

### Bright energy accents (UKB-inspired)

| Token | Hex | Where it appears |
| --- | --- | --- |
| `electric` | `#1668ff` | Primary CTA gradient start, Power Cords category, focus/timeline, links on light |
| `electric-deep` | `#0c47c7` | Gradient anchor, link hover on light |
| `aqua` | `#00b8c9` | CTA gradient end, timeline mid, icon tiles, spec reference code |
| `sun` | `#ffd23f` | Conversion CTA (Request a quote), GST pill, status dots, hero scroll-cue dot, Wiring Harness badge |
| `tangerine` | `#ff7a1a` | Wiring Harness dot/accents, icon tiles, timeline end |
| `magenta` | `#ff4d8d` | Rainbow hairlines, icon tiles, badges gradients |
| `grape` | `#6d4aff` | Wires & Cables category, icon tiles, header capture dot |
| `lime` | `#84d93b` | Reserved accent token (status/energy) |

### Category colour coding

| Category | Top bar | Badge | Dot |
| --- | --- | --- | --- |
| Power cords | `electric → aqua → teal` | electric bg, white text | electric |
| Wiring harness | `sun → tangerine → magenta` | sun bg, ink text | tangerine |
| Wires & cables | `grape → magenta → electric` | grape bg, white text | grape |

### Signature gradients & utilities (`src/index.css`)

- `.text-gradient-bright` — `#2bd4c8 → #3fc6ff → #ffe066` clipped text. **Dark surfaces only.**
- `.text-gradient-electric` — `#1668ff → #0c8fa8 → #0a6b66` clipped text. **Light surfaces only** (keeps contrast on paper).
- `.bg-rainbow-line` — `electric → #00c2b2 → sun → tangerine → magenta` (3–4px hairlines, scroll progress, footer top).
- `.animated-underline` — gradient underline scaling from left on nav hover / `aria-expanded="true"`.
- `.product-media` — warm radial studio backdrop + bottom inner shadow for blended Ragam product photos.

## 4. Typography

- **Display — Sora Variable (600):** headlines, stat figures, product names, spec headings. Tracking is tight (`-0.03em` to `-0.05em`). Hero h1 is centered and runs `2.55rem → 5.6rem` at line-height `0.95`.
- **Body/UI — Manrope Variable (400–700):** paragraphs, buttons, navigation, labels, form fields. Body copy sits at `0.95–1.0625rem` with `1.7–1.75` line-height.
- **Engineering mono — JetBrains Mono Variable:** `.eyebrow` labels (uppercase, `0.14–0.18em` tracking), section indices (`01`…`07`), configurator reference codes (`RG-PC-3P-100-BK`), GSTIN, image capacity tags, marquee items.
- **Gradient headline rule:** one highlighted phrase per heading — use `.text-gradient-bright` on dark, `.text-gradient-electric` on light. Never gradient an entire paragraph.

## 5. Layout & Spacing

- **Full-width, edge-to-edge.** `.container-page` sets `width:100%; max-width:none; padding-inline: clamp(1.5rem, 3vw, 3.25rem)`. Do **not** reintroduce a centered `max-w-7xl` page shell.
- Inner text blocks may use local max-widths (`max-w-xl`–`max-w-3xl`) for readable line lengths.
- Section rhythm: `py-20` mobile → `py-24/py-28` desktop; inner grid gaps `1rem–1.5rem`.
- Header: dark utility strip (`h-9`) + sticky wrapper (`px-3 pt-3 sm:px-4 lg:px-6`) holding a floating glass capsule — `70px` at the top, tightening to `60px` on scroll. The capsule is **always off-white** (`bg-paper/88`, `backdrop-blur-2xl`, `border-ink/10`) with dark logo, ink nav links and light search pills; it never flips to a dark bar over the hero. Desktop nav appears at `lg+` (compact links that widen at `xl+`); mobile uses a full-height left sheet.
- Z-index map: scroll progress `z-[70]`, header/utility `z-40`, mega menu `z-50`, hero film + scrims `z-0`, hero copy / rotating badge / scroll cue / footage chip `z-10`, overlays/dialogs from Radix.

## 6. Component Blueprint

### Header & navigation
- Dark utility strip (`h-9`) with phone + GST note; float rainbow scroll-progress bar across the very top.
- Floating off-white glass pill menubar (MotionSites-style capsule): sticky wrapper with `pt-3` breathing room, `rounded-[1.6rem]`, `border-ink/10`, `bg-paper/88` → `bg-paper/94`, `backdrop-blur-2xl`, soft inner highlight and drop shadow. Height `70px → 60px` on scroll (`Logo compact`), with the dark logo, ink nav links and light circular search / menu pills in **both** states. The Enquiry pill stays a bright electric gradient (`btn-shine`) with a white `count-pop` badge.
- Primary nav lives in a recessed capsule (`rounded-full`, `bg-ink/[0.045]`, inset shadow). The active link (scroll-spy via `IntersectionObserver` over `#home, #products, #capabilities, #customise, #quality, #about, #contact`) gets a sliding white pill via `layoutId="nav-active-pill"`.
- Products mega-menu (`AnimatePresence` panel under the pill): three columns — browse-by-range category tiles (icon tiles in category colours), 5 popular products with thumbnails, and a dark customisation promo tile with `WireTrace`, gradient CTA and IndiaMART link — plus a bottom strip. Opens on hover/click, closes on header mouse-leave, outside pointerdown, blur or Escape; `MouseEnter` on other links closes it.
- Mobile sheet: dark gradient header with logo + aurora blob, search button, numbered display-size nav links, product-range tiles and popular products, then Call / Enquiry actions; content children are `shrink-0` so the header never compresses.
- Search pill opens the `⌘K` command palette.

### Buttons
| Variant | Look | Use |
| --- | --- | --- |
| Electric gradient | `linear-gradient(95deg,#0c47c7,#1668ff,#0b8fb5)`, white text, lift on hover, blue glow | Primary action on dark (Explore the range, Enquiry, Add custom spec) |
| Sun | `bg-sun`, ink text, amber glow | Conversion on photo band (Request a quote, GST badge) |
| Ink | `bg-ink`, white text | Primary action on light surfaces |
| Outline | Hairline border + translucent fill; hover border shifts to sun/45 on dark | Secondary actions |
| Icon add (product card) | 40px circle, `electric → aqua` gradient, lifts/scales to 110% on hover | Add to enquiry |

### Product cards
- White surface, `rounded-[1.75rem]`, 4px category gradient strip at the top of the 4:3 media area, category badge top-left, arrow circle revealed on hover, image zoom `scale(1.035)`.
- Blended Ragam photos: `.product-media` warm backdrop + `object-contain` + `mix-blend-multiply`; label reads “Ragam product photo”. Do **not** switch these to `object-cover`.
- Body: accent dot + mono eyebrow, Sora product name, 2-line tagline, up to 3 mist tags, footer pinned to bottom (`mt-auto`) with “View specs” + gradient add button.
- Grid animates with `AnimatePresence` + `layout`; hover lifts card 6px and casts a category-tinted shadow.

### Configurator
- Left builder: family toggle cards, pill single-select groups with ink active state, bright step indices.
- Right spec card: sticky `top-24`, 1.5px `electric → aqua → sun` gradient border wrapper around a dark radial card; image crossfades per family; spec code (`RG-XX-XX-XXX-XX`) animates up on every change; reference code box tinted electric with aqua text; gradient Add CTA.
- Three process step cards use bright gradient icon tiles (electric→aqua, tangerine→magenta, grape→electric).

### Process timeline
- Scroll-linked 2px gradient line (`electric → aqua → tangerine`) scales from top as the user reads through four steps, using `useScroll` + `useSpring`, with a glowing pulse dot riding the progress head (`useTransform`).
- Number badges: 44px `electric → aqua` gradient circles with white ring separation.
- Quality collage: zoom-on-hover cable-reel photo, floating inset photo, sun-yellow GST verification pill.

### Hero (centered cinematic)
- Full-bleed process film (`brightness 1.2`, `contrast 1.03`, `saturate 1.12`) fills `min-h-[calc(100svh-118px)]`; subtle pointer parallax on the film layer (`useMotionValue`/`useSpring`/`useTransform`, skipped for touch and reduced motion).
- Legibility: light centered radial scrim (desktop + mobile variants), top/bottom vertical gradient, `noise-overlay`, thin luminous top hairline and corner crop ticks. The film stays visibly bright on the open sides.
- Copy is centered over the film: glass eyebrow pill with pulse dot, 2-line `text-gradient-bright text-gradient-animate` headline, brighter paragraph, gradient primary CTA (`btn-shine`) + glass secondary CTA, trust chips and 3 glass stat cards.
- Motion graphics: `HeroParticles` constellation canvas masked away from the centre, `RotatingBadge` seal bottom-left (desktop), animated scroll cue bottom-centre (desktop, only shown when the viewport is at least 1024×880 so it stays clear of the stat cards), and the `Process film · representative footage` chip bottom-right (desktop).
- Reduced motion: static poster image instead of video, no particle canvas, no parallax.

### Capabilities (dark bento)
- Large cable-rack photo tile with caption overlay; conductor card with copper “Cu” watermark and orbiting conic halo; PVC-granules photo tile; four pillar cards with differently tinted icon tiles (teal-bright, sun, tangerine, violet) that straighten and scale on hover.
- Every card uses `SpotlightCard` (pointer-tracking `--mx/--my` radial glow), backs onto `grid-lines-animated`, drifting aurora blobs and a `WireTrace` current illustration.

### Industries
- 8 cards, each with a distinct bright gradient icon tile (electric→aqua, sun→tangerine, grape→electric, aqua→teal, tangerine→magenta, electric-deep→grape, teal→aqua, magenta→grape) that rotates `-6deg` and scales on hover, inside `SpotlightCard` for a soft light radar spot.

### Marquee & scroll progress
- Single tilted ink band (`#070b18`, `rotate-[0.75deg]`, `scale-[1.04]`) drifting right with teal dot separators, a teal→sun top hairline and matching `#070b18` edge fades; `marquee-track-reverse` runs a 46s linear loop and pauses on hover. The list is repeated four times so the `-50%` loop stays seamless on ultrawide screens. The wrapper carries an ink `#070b18` background and `-mt-4` overlap so the strip sits flush against the hero film's bottom edge with no paper showing through at any width (the page root's `overflow-x-clip` absorbs the rotated band's horizontal overrun).
- Fixed 3px rainbow bar tracks scroll with a soft spring and a white comet head at the leading edge.

### 3D product studio
- `Product3DStudio` (dark ink section after the catalogue) + `GlbViewer` (Canvas, `src/three/`): the Three.js chunk is dynamically imported only when the section nears the viewport (`IntersectionObserver`, `rootMargin: 400px`) and the viewer auto-opens — it must never enter the initial bundle or `index.html` preloads. Default model is the wiring harness; catalogue order follows `src/lib/models3d.ts` (9 catalogue matches linked to product dialogs, Coax BNC = Speciality, EV charger = Concept model, labelled in-rail and in-panel).
- Models live in `public/models/*.glb`, meshopt-compressed via `@gltf-transform/cli` (dedup → weld → quantize → meshopt; 47 MB → 15.8 MB; part names/materials preserved — never `optimize`, which joins parts). Viewer loads via drei `useGLTF(url, false, true)` (meshopt decoder on, Draco off), auto-normalizes scale/centre/floor per model, and frames the camera from the normalized model height.
- Interactions: drag orbit + scroll/pinch zoom (damped, pan disabled), auto-rotate (off under reduced motion), up to 5 numbered hotspots (DOM markers projected per-frame — no drei `Html`, avoiding extra React roots) plus click-any-part picking with electric-blue emissive highlight, exploded-view slider (parts travel along centroid directions), finish colourways (non-metal materials tinted; Original restores), wireframe toggle, Iso/Front/Top camera presets + reset, and Ink/Studio/Electric backdrops behind the transparent canvas. Panels keep the glass/aurora language; "View specs" opens the mapped catalogue dialog.

### CTA band, FAQ, Footer
- CTA band: photo background with dark left-to-right gradient, rainbow top hairline, `WireTrace` current lines, rotating `RotatingBadge` seal (`CUSTOM CORDS · HARNESSES · PVC CABLES ·`, desktop), sun primary CTA (`btn-shine`), gradient headline highlight, sun icons, outline phone button.
- FAQ: accordion in mist panel; left rail has gradient icon tile + ink call button + outline IndiaMART button.
- Footer: rainbow hairline, drifting aurora blobs, `WireTrace`, 4-column layout, mono GSTIN, credits dialog, ERP link, back-to-top circle.

### Enquiry sheet & dialogs (shadcn/Radix)
- Enquiry sheet uses React Hook Form + Zod validation, localStorage persistence, summary generation/copy, IndiaMART hand-off and phone CTA. Keep validation messages friendly and inline.

## 7. Motion & Interaction System

All animation is purposeful and restrained to reinforce the engineering story:

- **Entrances:** `Reveal` fades/slides content 28px over `0.8s` with `[0.16, 1, 0.3, 1]` (optional `scale`); hero content staggers in at `0.08s`; hero stat numbers count up in `1.35s`; `SectionLabel` carries a pulsing status dot.
- **Ambient:** the hero process film loops (8.0 s, silent, 120 BPM cut rhythm) with subtle pointer parallax and pauses via `IntersectionObserver` when the hero leaves the viewport; `HeroParticles` drifts and links on the open sides (paused off-screen, unmounted for reduced motion); the ink capability band drifts right; pulse rings on hero badge / footage chip; gradient hero text shimmers (`text-gradient-animate`); aurora blobs drift; `WireTrace` current pulses travel along circuit paths; circular `RotatingBadge` seals rotate.
- **Hover:** cards lift, images zoom, category shadows tint, icon tiles rotate, buttons lift and arrow icons nudge, `btn-shine` sweeps a highlight, product cards pass a `card-sheen` glint, `SpotlightCard` tracks the pointer with a soft radial glow, nav links slide an active pill.
- **Scroll-linked:** rainbow progress bar + comet head; process timeline fill + travelling pulse dot; header capsule tightens `70px → 60px`; scroll-spy moves the nav pill.
- **State changes:** category filtering reflows with layout + stagger; configurator image crossfades and spec code re-enters on every change; command palette and sheets use Radix transitions.
- **Reduced motion:** `MotionConfig reducedMotion="user"` disables transform animations for users who prefer reduced motion; CSS `@media (prefers-reduced-motion: reduce)` kills the marquee, float, pulse, orbit, aurora, current flow, shimmer, sheen, scroll-dot and smooth scroll; the hero renders the static poster frame instead of the video and no particle canvas. Never rely on motion alone to communicate state.

## 8. Photography

- **Product cards (22 total — Power Cords 08, Wiring Harness 04, Wires & Cables 10):** Ragam Enterprises' own IndiaMART photos for 3-Pin Power Cords, Computer Cords and Multi-color Wire Harness Assembly (upscaled + studio-composited); Pexels product photography for 2-Pin, Audio & Video, Plastic, Home Appliances Wiring Harness and Extension Cords; Wikimedia Commons photography (public domain / CC BY / CC BY-SA, credited) for the added cable range — Ribbon, Power Supply, DC Power, Harness Cords, Connector, HDMI, SATA, VGA, USB Adapter, RCA, Auxiliary, Microphone and ESD Grounding Cords. All are WebP, 2400×1800 + 800×600 (`-sm`) responsive variants.
- **Hero process film:** `public/video/ragam-hero-8s.mp4` (1920×1080, 24 fps, 8.0 s, H.264, silent) with poster `public/video/ragam-hero-poster.jpg`. Original edit + colour grade of representative wire/cable manufacturing footage — silent, captions and third-party marks removed, 8 s loop. A quiet bottom-right chip reads “Process film · representative footage”.
- **Real section photography (Pexels):** `pvc-granules` (capabilities), `cables-rack` (capabilities), `cable-reels` + `cable-reels-outdoor` (quality), `neon-plug` (CTA band). `copper-coils` and `wire-bundles` remain in the image library for reuse.
- **Alt text formula:** `{Subject} — {qualifier} | Ragam Enterprises, New Delhi` for products; descriptive + “representative” disclaimers for stock imagery. Decorative images use `alt=""`.
- **Disclosure:** every stock/representative image and film is labelled in-context (“Representative image”, “Ragam product photo”, hero “Process film · representative footage” chip, footer credits, CTA corner tag). The full credit list lives in `Footer.tsx` → Image credits dialog, mirrored in `CREDITS.md`.
- **Image pipeline:** `node scripts/process-images.mjs` (`npm run images`) rebuilds everything from `assets-source/` into `public/images/{products,real}`. Never edit generated WebPs by hand.

## 9. Depth & Elevation

- Light cards rest on hairline borders, not heavy shadows; on hover they gain a soft category-tinted glow.
- Dark surfaces rely on layered radial gradients, `.grid-lines`, and coloured blur halos instead of borders.
- Hero film sits on `#050915` with a centered radial ink scrim sized to the copy, lighter top/bottom vertical scrims, a thin luminous top hairline, corner crop ticks and a soft-light noise overlay. Brightness is lifted (`brightness 1.2`) so the film reads clearly on the open sides; constellation particles sit between film and copy, masked out of the centre.

## 10. Accessibility

- Text contrast: body ink on paper/white; teal-deep/electric-deep for accent text on light; white/teal-bright/sun on ink. Avoid white text on sun (use ink).
- Interactive elements are real `<button>` / `<a>` elements with visible `:focus-visible` 2px teal outline and offset.
- Sections use `aria-labelledby`; filter results announce via `aria-live="polite"`; icon-only buttons have `aria-label`.
- Skip-to-products link is the first focusable element.
- Motion respects `prefers-reduced-motion`.

## 11. Do / Don't

**Do**
- Keep photography large, sharp and real; use 2K–4K sources compressed to WebP.
- Use one gradient highlight per headline and one primary bright CTA per band.
- Use category colours consistently across badges, dots, top bars, header mega-menu icon tiles and mobile menu icon tiles.
- Keep `.container-page` full-width with the fluid gutter.
- Use Sora for display, Manrope for body, JetBrains Mono for labels/codes.
- Run `npx.cmd tsc -b`, `npm.cmd run build` and `npm.cmd run lint` before pushing.

**Don't**
- Don't wrap the page in a centered `max-w-*` container.
- Don't flip the sticky menubar to a dark bar at the top of the page — the floating capsule stays off-white (`bg-paper/88` → `bg-paper/94` + blur) in every scroll state, with the dark logo and ink links.
- Don't fill whole sections with rainbow gradients or use sun yellow as a large text background.
- Don't apply `object-cover` to `blend: true` product photos.
- Don't mount the Three.js studio on the homepage (it stays dev-only behind `?studio=`).
- Don't use gradient text on light backgrounds with the bright (teal→yellow) gradient — use `.text-gradient-electric`.
- Don't animate without a reduced-motion path.
- Don't remove in-context “representative image” labels or the credits dialog.

## 12. Responsive Behaviour

- **Mobile (`< 640px`):** single-column centered hero over a darkened film (shorter eyebrow, tighter rhythm so it fits one viewport; rotating badge, scroll cue and footage chip hidden), header shows logo + circular search + gradient enquiry + circular menu buttons; product grid 1-up; configurator stacks (builder → spec card → steps); bento tiles stack; footer collapses to single column.
- **Tablet (`md`):** product grid 2-up; configurator step cards 3-up; industries 2-up.
- **Desktop (`lg`):** centered hero copy over a full-bleed film with `RotatingBadge` (bottom-left), scroll cue (bottom-centre) and footage chip (bottom-right); full floating pill nav appears at `lg` (compact) and widens at `xl`; bento 12-col; configurator 2-col with sticky spec card; industries 4-up; footer 4-col. The hero scroll cue uses `.hero-scroll-cue` (visible at `min-width: 1024px` and `min-height: 880px`) so short laptop viewports keep the copy clear.
- **Wide (`xl+`):** roomier nav links and search pill with `⌘K`; product grid 3-up; hero h1 at `5.6rem`.
- The hero film fills `min-h-[calc(100svh-118px)]` with `object-cover`; the centered radial scrim reaches ~0.79 ink at the core and fades out by ~84% of the ellipse, and the footage chip is desktop-only.

## 13. Content Voice

- Direct, technical, confident; British/Indian English (`customised`, `colour`, `moulding`, metres).
- Lead with manufacturing facts: since 1983, Narela New Delhi 110040, GSTIN 07AAIPB7632D1Z2, 36 products on IndiaMART, IndiaMART member since July 2011, IndiaMART contact line +91 8047 312 393, owner Ravinder Nath Bhardwaj.
- Explain the material chain: bright electrolytic annealed copper → flexible PVC moulding → cut/crimped wire bundles → tested and packed.
- Never invent certifications (ISO/ISI/BIS) or clients.

## 14. Agent Guide (Implementation Map)

| Concern | File(s) |
| --- | --- |
| Design tokens, utilities, keyframes | `src/index.css` (`@theme`, `@layer components`, keyframes) |
| Page composition | `src/App.tsx` (mounts `ScrollProgress`, header, sections, dialogs, providers) |
| Hero | `src/components/site/Hero.tsx`, `AnimatedNumber.tsx`, `MotionGraphics.tsx` (`HeroParticles`, `RotatingBadge`) |
| Motion graphics primitives | `src/components/site/MotionGraphics.tsx` (`SpotlightCard`, `RotatingBadge`, `WireTrace`, `HeroParticles`) + CSS utilities in `src/index.css` |
| Marquee | `src/components/site/CapabilityMarquee.tsx` |
| Catalogue & accents | `src/components/site/ProductCatalog.tsx` (`CATEGORY_ACCENT`), `ProductDialog.tsx` |
| Configurator | `src/components/site/Configurator.tsx` |
| Process timeline | `src/components/site/Process.tsx` |
| Industries tones | `src/components/site/Industries.tsx` (`TILE_TONES`) |
| Capabilities pillars | `src/components/site/Capabilities.tsx` (`PILLARS[].tone`) |
| Reveal/labels | `src/components/site/Reveal.tsx` |
| Scroll progress | `src/components/site/ScrollProgress.tsx` |
| Header/mega menu | `src/components/site/Header.tsx` (`CATEGORY_LINKS[].tile`) |
| Data (products, FAQs, company) | `src/lib/data.ts` |
| SEO, JSON-LD, preload | `index.html`, `public/robots.txt`, `public/sitemap.xml` |
| Image pipeline | `scripts/process-images.mjs`, sources in `assets-source/` |
| Credits | `src/components/site/Footer.tsx`, `CREDITS.md` |

When adding a section: reuse `SectionLabel`, `Reveal`, `container-page`, existing radius/colour tokens; give it an index in the eyebrow sequence; keep dark/light rhythm intentional; add photography credits if new stock imagery is introduced.

---

_Inspired by SpaceX-style photography-first industrial minimalism and the bright colour energy of UKB Electronics, adapted to Ragam Enterprises' teal/navy/copper brand. Authored as a Stitch / awesome-design-md compatible `DESIGN.md`._
