# Image credits & usage

This site uses a mix of Ragam Enterprises' own catalogue photography and licensed stock / public-domain photography. All stock imagery is **representative industry photography** — it does not depict Ragam Enterprises' own factory, staff or finished products unless explicitly labelled “Ragam product photo”. All images were cropped, colour-graded, resized and converted to WebP for performance.

The same record is available in the site UI via **Footer → Image credits**.

## 1. Ragam Enterprises product photographs (own catalogue)

Source: Ragam Enterprises' IndiaMART catalogue. Upscaled with Lanczos3, lightly sharpened, colour-graded and composited on a warm studio background.

| File | Used for |
| --- | --- |
| `images/products/3-pin-power-cords.webp` (+ `-sm`) | 3 Pin Power Cords card, configurator preview |
| `images/products/computer-cords.webp` (+ `-sm`) | Computer Cords card |
| `images/products/multi-color-wire-harness-assembly.webp` (+ `-sm`) | Multi-color Wire Harness Assembly card and About section showcase |

## 2. Pexels photography — Pexels License (free to use)

Source pattern: `https://www.pexels.com/photo/<id>/`

| Pexels ID | Used for | Notes |
| --- | --- | --- |
| [#11133641](https://www.pexels.com/photo/11133641/) | `images/real/copper-coils.webp` | Bright annealed copper wire coils — hero main tile |
| [#14745095](https://www.pexels.com/photo/14745095/) | `images/real/pvc-granules.webp` | PVC granules & polymer pellets — hero tile, Capabilities feature |
| [#5658527](https://www.pexels.com/photo/5658527/) | `images/real/wire-bundles.webp`, `images/products/home-appliances-wiring-harness.webp` (+ `-sm`) | Colour-coded wire bundles — hero tile, Home Appliances Wiring Harness card |
| [#4097207](https://www.pexels.com/photo/4097207/) | `images/products/2-pin-power-cords.webp` (+ `-sm`) | 2 Pin Power Cords card |
| [#10149816](https://www.pexels.com/photo/10149816/) | `images/products/audio-video-cords.webp` (+ `-sm`) | Audio & Video Cords card |
| [#3639031](https://www.pexels.com/photo/3639031/) | `images/products/plastic-power-cords.webp` (+ `-sm`) | Plastic Power Cords card |
| [#28286038](https://www.pexels.com/photo/28286038/) | `images/products/multi-core-round-pvc-cables.webp` (+ `-sm`) | Multi Core Round PVC Cables card |
| [#40336759](https://www.pexels.com/photo/40336759/) | `images/real/cables-rack.webp` | Cable coils on a production rack — Capabilities feature |
| [#30367510](https://www.pexels.com/photo/30367510/) | `images/real/cable-reels.webp` | Cable reels in a manufacturing plant — Quality & Process feature |
| [#20609457](https://www.pexels.com/photo/20609457/) | `images/real/cable-reels-outdoor.webp` | Stacked cable reels — Quality & Process inset |
| [#14071432](https://www.pexels.com/photo/14071432/) | `images/real/neon-plug.webp` | Neon-lit plug & socket — Contact CTA band |

Pexels License summary: free to use, no attribution required (credit given here voluntarily), modification permitted; not to be sold unaltered or used to imply endorsement by people or brands depicted.

## 3. Wikimedia Commons

| File | Author | Licence | Used for |
| --- | --- | --- | --- |
| [IDC-10 female connector on flat cable (01)](https://commons.wikimedia.org/wiki/File:IDC-10_female_connector_on_flat_cable_(01).jpg) | Retired electrician | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | `images/products/ribbon-cables.webp` (+ `-sm`) — cropped, colour-graded and resized |

## 4. Brand & vector assets

- Ragam Enterprises logo mark (vector) was recreated from the company's supplied logo geometry for crisp rendering at all sizes (`src/lib/logo-data.ts`, `Logo.tsx`, `favicon.svg`, PWA icons).
- The dev-only 3D cord models and 3D brand mark in `src/three/` are original procedural renders created for this project and are not part of the production homepage imagery.
- Product names, catalogue copy and company facts are derived from Ragam Enterprises' IndiaMART storefront and catalogue pages, and Ragam's existing internal ERP records.

## 5. Source files

Originals used by `scripts/process-images.mjs` live in `assets-source/` (outside `public/`). Stock source files are kept under their download names (e.g. `assets-source/stock/pexels-11133641.jpg`).

To add or swap an image:

1. Place the original in `assets-source/` (Ragam photos) or `assets-source/stock/` (stock).
2. Add or update the corresponding block in `scripts/process-images.mjs`.
3. Run `npm.cmd run images`.
4. Update the Pexels/Wikimedia list in `src/components/site/Footer.tsx` **and** this file.
5. Update alt text in the consuming component and any affected “representative image” labels.

## 6. Fonts

- **Sora**, **Manrope**, **JetBrains Mono** — self-hosted via `@fontsource-variable/*`, SIL Open Font License 1.1.

## 7. Inspiration

- [UKB Electronics — Electronics Products](https://ukbelectronics.com/electronics-products/) — referenced for bright colour energy and component motion ideas only. No imagery, logo, copy or code was copied.
- [SpaceX](https://www.spacex.com/) via the awesome-design-md style library — referenced for photography-first layout principles.
- [Adela](https://adela.co.in/index.php), [Volex power cords](https://www.volex.com/products/power-cords/) and [Adela Electricals on IndiaMART](https://www.indiamart.com/adela-electricals/) — referenced for information architecture and catalogue structure only.
