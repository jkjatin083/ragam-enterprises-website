/**
 * Interactive 3D model catalogue — GLB models in `public/models/`
 * (meshopt-compressed; see AGENTS.md guardrail 2). `productId` links a
 * model to a catalogue product in `src/lib/data.ts`; models without one
 * are labelled as speciality or concept previews so nothing implies a
 * listed product it isn't. The first entry is the studio's default model.
 */
export interface GlbModel {
  id: string
  file: string
  title: string
  categoryLabel: string
  blurb: string
  badge: 'Catalogue match' | 'Speciality' | 'Concept model'
  productId?: string
}

export const GLB_MODELS: GlbModel[] = [
  {
    id: 'wire-harness',
    file: 'wire_harness.glb',
    title: 'Wiring Harness Assembly',
    categoryLabel: 'Wiring Harness',
    blurb:
      'Branching multi-colour harness with nylon connectors and crimped terminals — pick any wire run to inspect it.',
    badge: 'Catalogue match',
    productId: 'h-multicolor',
  },
  {
    id: 'indian-3pin',
    file: 'indian_power_cord_black.glb',
    title: 'Indian 3-Pin Power Cord',
    categoryLabel: 'Power Cords',
    blurb:
      'Moulded Indian 3-pin plug with C13 appliance inlet — the cord Ragam moulds in Narela, shown part by part.',
    badge: 'Catalogue match',
    productId: 'p-3pin',
  },
  {
    id: 'power-cord',
    file: 'power_cord.glb',
    title: '2-Pin Device Power Cord',
    categoryLabel: 'Power Cords',
    blurb: 'Slim Europlug-to-C7 device cord for adapters and compact appliances.',
    badge: 'Catalogue match',
    productId: 'p-2pin',
  },
  {
    id: 'three-core-coil',
    file: 'three_core_cable_coil.glb',
    title: '3-Core PVC Cable Coil',
    categoryLabel: 'Wires & Cables',
    blurb:
      'Three-core PVC cable, coiled — strip back the sheath with the exploded view to see the colour-coded cores.',
    badge: 'Catalogue match',
    productId: 'c-multicore',
  },
  {
    id: 'two-core-coil',
    file: 'two_core_cable_coil.glb',
    title: '2-Core PVC Cable Coil',
    categoryLabel: 'Wires & Cables',
    blurb: 'Two-core PVC cable coil for appliance internal wiring and extensions.',
    badge: 'Catalogue match',
    productId: 'c-multicore',
  },
  {
    id: 'rca',
    file: 'rca_cable.glb',
    title: 'RCA Audio/Video Cable',
    categoryLabel: 'Wires & Cables',
    blurb: 'Composite AV lead with colour-coded RCA plugs — yellow video, red and white audio.',
    badge: 'Catalogue match',
    productId: 'c-rca',
  },
  {
    id: 'vga',
    file: 'vga_cable.glb',
    title: 'VGA Cable',
    categoryLabel: 'Wires & Cables',
    blurb: 'Blue-moulded DB15 VGA lead with nickel shells and gold-plated pins.',
    badge: 'Catalogue match',
    productId: 'c-vga',
  },
  {
    id: 'sata-power',
    file: 'sata_power_cable.glb',
    title: 'SATA Power Cable',
    categoryLabel: 'Wires & Cables',
    blurb: 'SATA power lead with bundled red, black and yellow conductors.',
    badge: 'Catalogue match',
    productId: 'c-sata',
  },
  {
    id: 'wire-coil',
    file: 'wire_coil.glb',
    title: 'PVC Wire Coil — Multi-colour',
    categoryLabel: 'Wires & Cables',
    blurb: 'Coil of colour-coded PVC hook-up wires in six standard shades.',
    badge: 'Catalogue match',
    productId: 'c-multicore',
  },
  {
    id: 'coaxial-bnc',
    file: 'coaxial_bnc_cable.glb',
    title: 'Coaxial BNC Cable',
    categoryLabel: 'Speciality cables',
    blurb:
      'Crimped BNC coaxial lead with nickel barrel and gold centre pin — made to order on enquiry.',
    badge: 'Speciality',
  },
  {
    id: 'ev-charger',
    file: 'ev_charger.glb',
    title: 'EV Charger Unit',
    categoryLabel: 'Concept visualisation',
    blurb:
      'Representative 3D model of a wall-box EV charger with mains input and output cable. Concept preview only — not a listed Ragam product.',
    badge: 'Concept model',
  },
]
