export const SITE_URL = 'https://jkjatin083.github.io/ragam-enterprises-website/'

export const COMPANY = {
  name: 'Ragam Enterprises',
  tagline: 'Power cords, wire harnesses & cables — engineered to connect.',
  established: 1983,
  yearsLabel: '40+ years',
  location: 'Narela, New Delhi, Delhi 110040',
  city: 'New Delhi',
  state: 'Delhi',
  postalCode: '110040',
  country: 'IN',
  gstin: '07AAIPB7632D1Z2',
  gstRegistration: 2017,
  legalStatus: 'Proprietorship',
  natureOfBusiness: 'Manufacturer',
  turnoverBand: '₹5–25 Cr',
  employees: '11–25 people',
  owner: 'Ravinder Nath Bhardwaj',
  ownerRole: 'Owner',
  phoneDisplay: '+91 8047 312 393',
  phoneHref: 'tel:+918047312393',
  indiaMartUrl: 'https://www.indiamart.com/ragam-enterprises/',
  indiaMartPowerCordsUrl: 'https://www.indiamart.com/ragam-enterprises/power-cords.html',
  memberSince: 'July 2011',
  listedProducts: 36,
} as const

export type CategoryId = 'power-cords' | 'wiring-harness' | 'wires-cables'
export type StudioVariant =
  | '3pin'
  | '2pin'
  | 'computer'
  | 'plastic'
  | 'audio'
  | 'harness'
  | 'multicolor-harness'
  | 'multicore'
  | 'ribbon'

export interface Product {
  id: string
  slug: string
  name: string
  shortName: string
  category: CategoryId
  categoryLabel: string
  eyebrow: string
  tagline: string
  description: string
  seoDescription: string
  image: string
  imageSmall: string
  blend?: boolean
  studio: StudioVariant
  tags: string[]
  specs: { label: string; value: string }[]
  highlights: string[]
  customisation: string[]
  indiaMartUrl?: string
  featured?: boolean
}

export const CATEGORIES: { id: 'all' | CategoryId; label: string; blurb: string }[] = [
  { id: 'all', label: 'All products', blurb: 'The complete Ragam range' },
  { id: 'power-cords', label: 'Power cords', blurb: 'Moulded plugs, supply, extension & DC cords' },
  { id: 'wiring-harness', label: 'Wiring harness', blurb: 'Harness cords & connectorised assemblies' },
  { id: 'wires-cables', label: 'Wires & cables', blurb: 'Multi-core, ribbon, AV, computer & USB cables' },
]

const IMG = 'images/products/'

export const PRODUCTS: Product[] = [
  {
    id: 'p-2pin',
    slug: '2-pin-power-cords',
    name: '2 Pin Power Cords',
    shortName: '2-Pin Power Cords',
    category: 'power-cords',
    categoryLabel: 'Power Cords',
    eyebrow: 'POWER CORDS / 01',
    tagline: 'Flexible PVC moulded cord. Also known as Mixi Cords.',
    description:
      'Manufactured with flexible PVC moulding and excellent insulation, our 2-pin power cords are available in twin parallel and sheathed constructions with bright electrolytic annealed copper conductors, with or without crimp-type pins.',
    seoDescription:
      '2 pin power cord manufacturer in New Delhi. Flexible PVC moulded 2-pin cords with annealed copper conductors, optional crimp pins and custom grommets.',
    image: `${IMG}2-pin-power-cords.webp`,
    imageSmall: `${IMG}2-pin-power-cords-sm.webp`,
    studio: '2pin',
    tags: ['2-Pin', 'PVC moulded', 'Copper conductor', 'Custom grommets'],
    specs: [
      { label: 'Configuration', value: '2-pin; twin parallel or sheathed' },
      { label: 'Conductor', value: 'Bright electrolytic annealed copper' },
      { label: 'Insulation', value: 'Flexible PVC moulding' },
      { label: 'Termination', value: 'With or without crimp-type pins' },
      { label: 'Grommets', value: 'Developed to customer requirement' },
      { label: 'Typical use', value: 'Mixer / Mixi cords & small appliances' },
    ],
    highlights: [
      'Flexible PVC moulding with high dielectric strength',
      'Choice of twin parallel or sheathed cable construction',
      'Grommets tooled to match your appliance inlet',
    ],
    customisation: [
      'Cord length & conductor construction',
      'Crimp-type pin or direct conductor termination',
      'Grommet profile, colour & packaging',
    ],
    indiaMartUrl: 'https://www.indiamart.com/proddetail/2-pin-power-cords-3442494162.html',
    featured: true,
  },
  {
    id: 'p-3pin',
    slug: '3-pin-power-cords',
    name: '3 Pin Power Cords',
    shortName: '3-Pin Power Cords',
    category: 'power-cords',
    categoryLabel: 'Power Cords',
    eyebrow: 'POWER CORDS / 02',
    tagline: 'Built for electric, electronic and computer applications.',
    description:
      'A wide assortment of 3-pin power cords for electric & electronic appliances and the computer industry. Every batch is produced by an experienced team and can be customised to match your drawing, length and connector requirements.',
    seoDescription:
      '3 pin power cord manufacturer & supplier in Delhi for appliances, electronics and computers. Custom-made 3-pin power cords from Ragam Enterprises.',
    image: `${IMG}3-pin-power-cords.webp`,
    imageSmall: `${IMG}3-pin-power-cords-sm.webp`,
    blend: true,
    studio: '3pin',
    tags: ['3-Pin', 'Appliance grade', 'Computer use', 'Made to order'],
    specs: [
      { label: 'Configuration', value: '3-pin moulded plug' },
      { label: 'Conductor', value: 'Annealed copper' },
      { label: 'Insulation', value: 'Flexible PVC' },
      { label: 'Applications', value: 'Electric & electronic appliances, computers' },
      { label: 'Customisation', value: 'Made to order as per customer requirement' },
      { label: 'Supply', value: 'Bulk quantities, dispatched by road' },
    ],
    highlights: [
      'Moulded construction for dependable strain relief',
      'Suitable for domestic appliances and computer equipment',
      'Custom lengths and connector arrangements available',
    ],
    customisation: [
      'Cable length, gauge & colour',
      'Plug and appliance-end connector combination',
      'Bulk packing and customised packaging',
    ],
    indiaMartUrl: 'https://www.indiamart.com/proddetail/3-pin-power-cords-3442529962.html',
    featured: true,
  },
  {
    id: 'p-computer',
    slug: 'computer-cords',
    name: 'Computer Cords',
    shortName: 'Computer Cords',
    category: 'power-cords',
    categoryLabel: 'Power Cords',
    eyebrow: 'POWER CORDS / 03',
    tagline: 'Standard computer power cords that resist fluctuations and vibration.',
    description:
      'Made from premium-quality raw material, our computer cords are built to resist severe fluctuations and vibration. Standard power cord configurations are available for computers, peripherals and electronic equipment.',
    seoDescription:
      'Computer power cord manufacturer in New Delhi. Durable computer cords with moulded connectors for PCs, peripherals and electronic equipment.',
    image: `${IMG}computer-cords.webp`,
    imageSmall: `${IMG}computer-cords-sm.webp`,
    blend: true,
    studio: 'computer',
    tags: ['Computer', 'IEC-style', 'Vibration resistant', 'Custom lengths'],
    specs: [
      { label: 'Type', value: 'Computer / appliance power cords' },
      { label: 'Construction', value: 'Moulded plug & connector, flexible PVC cable' },
      { label: 'Conductor', value: 'Copper' },
      { label: 'Durability', value: 'Designed to resist fluctuations and vibration' },
      { label: 'Applications', value: 'Computers, peripherals, electronic equipment' },
      { label: 'Customisation', value: 'Lengths and connector types as required' },
    ],
    highlights: [
      'Moulded strain relief at both ends',
      'Stable performance under vibration and supply fluctuation',
      'Suitable for OEM and replacement requirements',
    ],
    customisation: [
      'Cord length & colour',
      'Wall-plug and appliance-connector configuration',
      'Bulk cartons & customised packaging',
    ],
    indiaMartUrl: 'https://www.indiamart.com/proddetail/computer-cords-3442551288.html',
    featured: true,
  },
  {
    id: 'p-av',
    slug: 'audio-video-cords',
    name: 'Audio & Video Cords',
    shortName: 'Audio & Video Cords',
    category: 'power-cords',
    categoryLabel: 'Power Cords',
    eyebrow: 'POWER CORDS / 04',
    tagline: 'Colour-coded A/V cords with a long-lasting finish.',
    description:
      'Audio and video cords manufactured in a wide range of specifications, known for their ability to resist severe fluctuations and their efficient, long-lasting finish. Multiple connector and length combinations are available.',
    seoDescription:
      'Audio and video cords manufacturer in New Delhi. Colour-coded A/V cords and patch cords with durable connectors for consumer electronics.',
    image: `${IMG}audio-video-cords.webp`,
    imageSmall: `${IMG}audio-video-cords-sm.webp`,
    studio: 'audio',
    tags: ['Audio / Video', 'RCA & patch', 'Colour coded', 'Durable finish'],
    specs: [
      { label: 'Product line', value: 'Audio & video cords, A/V patch cords' },
      { label: 'Connector options', value: 'Moulded RCA / A/V connector configurations' },
      { label: 'Conductors', value: 'Copper' },
      { label: 'Colour coding', value: 'Red, white and yellow identifiers' },
      { label: 'Applications', value: 'Audio-video equipment & consumer electronics' },
      { label: 'Customisation', value: 'Lengths and connector combinations on request' },
    ],
    highlights: [
      'Moulded connector bodies with defined strain relief',
      'Colour-coded for quick, error-free installation',
      'Consistent performance across long service life',
    ],
    customisation: [
      'Cord length & wire gauge',
      'Connector type, plating & colour coding',
      'Retail packing or bulk cartons',
    ],
    indiaMartUrl: 'https://www.indiamart.com/proddetail/audio-video-cords-3543505533.html',
    featured: false,
  },
  {
    id: 'p-plastic',
    slug: 'plastic-power-cords',
    name: 'Plastic Power Cords',
    shortName: 'Plastic Power Cords',
    category: 'power-cords',
    categoryLabel: 'Power Cords',
    eyebrow: 'POWER CORDS / 05',
    tagline: 'Dependable moulded plastic power cords for daily use.',
    description:
      'Engineered with versatile, quality-checked components sourced from trusted vendors, these moulded plastic power cords are made for outstanding performance over years of use. Available in standard and customised configurations.',
    seoDescription:
      'Plastic power cord manufacturer in Delhi. Durable moulded plastic power cords with quality-checked components for domestic and industrial use.',
    image: `${IMG}plastic-power-cords.webp`,
    imageSmall: `${IMG}plastic-power-cords-sm.webp`,
    studio: 'plastic',
    tags: ['Moulded plastic', 'Long service life', 'Ivory finish', 'Bulk supply'],
    specs: [
      { label: 'Type', value: 'Moulded plastic power cords' },
      { label: 'Moulding', value: 'Plasticised PVC injection moulding' },
      { label: 'Components', value: 'Quality-checked, sourced from trusted vendors' },
      { label: 'Finish options', value: 'Ivory / white as standard; colours on request' },
      { label: 'Applications', value: 'Domestic appliances, electronic equipment' },
      { label: 'Supply', value: 'Bulk & customised packaging' },
    ],
    highlights: [
      'Clean, moulded plug geometry with reliable grip',
      'Built for long service life in daily-use appliances',
      'Available in ivory or custom colours subject to quantity',
    ],
    customisation: [
      'Body & cable colour',
      'Cord length and conductor construction',
      'Packing format for OEM lines',
    ],
    indiaMartUrl: 'https://www.indiamart.com/proddetail/plastic-power-cords-4585145833.html',
    featured: false,
  },
  {
    id: 'p-supply',
    slug: 'power-supply-cords',
    name: 'Power Supply Cords',
    shortName: 'Power Supply Cords',
    category: 'power-cords',
    categoryLabel: 'Power Cords',
    eyebrow: 'POWER CORDS / 06',
    tagline: 'Moulded power supply cords for SMPS, monitors and peripherals.',
    description:
      'Moulded power supply cords that connect SMPS units, monitors, printers, set-top boxes and computer peripherals to mains power. Flexible PVC cable and annealed copper conductors are fitted with moulded connectors in the length, colour and configuration you need.',
    seoDescription:
      'Power supply cord manufacturer in New Delhi. Moulded power supply cords for SMPS, monitors, printers and IT peripherals, made to order by Ragam Enterprises.',
    image: `${IMG}power-supply-cords.webp`,
    imageSmall: `${IMG}power-supply-cords-sm.webp`,
    studio: 'computer',
    tags: ['Power supply', 'Moulded', 'IEC-style', 'Made to order'],
    specs: [
      { label: 'Type', value: 'Power supply / appliance cord' },
      { label: 'Construction', value: 'Moulded plug & connector with flexible PVC cable' },
      { label: 'Conductor', value: 'Annealed copper' },
      { label: 'Connector end', value: 'IEC-style & appliance connectors as per requirement' },
      { label: 'Lengths', value: 'Standard & custom lengths on request' },
      { label: 'Supply', value: 'Bulk quantities, dispatched by road across India' },
    ],
    highlights: [
      'Moulded connectors with defined strain relief',
      'Suited to SMPS units, monitors, printers and peripherals',
      'Made in standard and custom lengths to match your equipment',
    ],
    customisation: [
      'Cord length, conductor gauge & colour',
      'Plug and connector-end combinations',
      'Bulk cartons & customised packaging',
    ],
    featured: false,
  },
  {
    id: 'p-extension',
    slug: 'extension-cords',
    name: 'Extension Cords',
    shortName: 'Extension Cords',
    category: 'power-cords',
    categoryLabel: 'Power Cords',
    eyebrow: 'POWER CORDS / 07',
    tagline: 'Moulded extension cords and multi-socket boards made to order.',
    description:
      'Extension cords for homes, offices and light commercial use — built with moulded plugs and sockets on flexible PVC cable. Socket count, switch options, cord length, colour and packing are made to your requirement.',
    seoDescription:
      'Extension cord manufacturer in New Delhi. Moulded extension cords and multi-socket boards with flexible PVC cable, made to order by Ragam Enterprises.',
    image: `${IMG}extension-cords.webp`,
    imageSmall: `${IMG}extension-cords-sm.webp`,
    studio: 'plastic',
    tags: ['Extension cord', 'Multi-socket', 'Moulded', 'Custom length'],
    specs: [
      { label: 'Type', value: 'Extension cord / multi-socket board' },
      { label: 'Construction', value: 'Moulded plug & sockets with flexible PVC cable' },
      { label: 'Conductor', value: 'Annealed copper' },
      { label: 'Socket layout', value: 'Socket count & switch options to requirement' },
      { label: 'Lengths', value: 'Custom lengths on request' },
      { label: 'Packing', value: 'Bulk cartons / customised packaging' },
    ],
    highlights: [
      'Flexible PVC cable with moulded plug and sockets',
      'Multi-socket layouts built around your requirement',
      'Custom cord lengths, colours and packaging',
    ],
    customisation: [
      'Socket count, layout & switch options',
      'Cord length, gauge & colour',
      'Packaging & labelling',
    ],
    featured: false,
  },
  {
    id: 'p-dc',
    slug: 'dc-power-cords',
    name: 'DC Power Cords',
    shortName: 'DC Power Cords',
    category: 'power-cords',
    categoryLabel: 'Power Cords',
    eyebrow: 'POWER CORDS / 08',
    tagline: 'DC power leads with moulded barrel connectors for electronic equipment.',
    description:
      'Low-voltage DC power cords and leads for routers, set-top boxes, LED lighting, speakers and small electronic appliances. Flexible PVC cable is terminated with moulded DC plugs in the connector size, polarity and length you specify.',
    seoDescription:
      'DC power cord manufacturer in New Delhi. Low-voltage DC power leads with moulded barrel connectors for electronics, routers and LED fixtures.',
    image: `${IMG}dc-power-cords.webp`,
    imageSmall: `${IMG}dc-power-cords-sm.webp`,
    studio: 'computer',
    tags: ['DC power', 'Barrel connector', 'Moulded lead', 'Made to order'],
    specs: [
      { label: 'Type', value: 'DC power cord / low-voltage lead' },
      { label: 'Connector', value: 'Moulded DC / barrel connectors as per drawing' },
      { label: 'Insulation', value: 'Flexible PVC' },
      { label: 'Conductor', value: 'Copper' },
      { label: 'Lengths', value: 'Custom lengths on request' },
      { label: 'Applications', value: 'Electronics, routers, LED fixtures & small appliances' },
    ],
    highlights: [
      'Moulded DC plugs for a consistent, secure fit',
      'Flexible PVC leads supplied in custom lengths',
      'Connector size, polarity and gauge built to your specification',
    ],
    customisation: [
      'Connector size & polarity',
      'Cord length, gauge & colour',
      'Bulk packing & labelling',
    ],
    featured: false,
  },
  {
    id: 'h-home',
    slug: 'home-appliances-wiring-harness',
    name: 'Home Appliances Wiring Harness',
    shortName: 'Home Appliance Harness',
    category: 'wiring-harness',
    categoryLabel: 'Wiring Harness',
    eyebrow: 'WIRING HARNESS / 01',
    tagline: 'Assemblies for domestic electrical and electronic appliances.',
    description:
      'Wire harnesses built for home appliances and domestic electrical & electronic equipment. Assemblies are produced to your drawing with defined wire routing, colour coding, terminations and connectors.',
    seoDescription:
      'Home appliance wiring harness manufacturer in New Delhi. Custom wire harness assemblies for domestic electrical and electronic appliances.',
    image: `${IMG}home-appliances-wiring-harness.webp`,
    imageSmall: `${IMG}home-appliances-wiring-harness-sm.webp`,
    studio: 'harness',
    tags: ['Home appliances', 'Custom assembly', 'Colour coded', 'Made to drawing'],
    specs: [
      { label: 'Category', value: 'Wiring harness for home appliances' },
      { label: 'Construction', value: 'Multi-colour insulated wires, connectors & terminals' },
      { label: 'Production', value: 'Assembled to customer drawing / sample' },
      { label: 'Quality', value: 'In-house testing facilities' },
      { label: 'Packaging', value: 'Customised packaging available' },
      { label: 'Industry', value: 'Domestic electrical & electronic appliances' },
    ],
    highlights: [
      'Clean, consistent wire routing for easy assembly',
      'Multiple circuits bundled into one plug-and-play harness',
      'Built for repeat volume production',
    ],
    customisation: [
      'Circuit layout & wire schedule',
      'Connector, terminal & sleeve selection',
      'Labeling and customised packaging',
    ],
    indiaMartUrl: 'https://www.indiamart.com/ragam-enterprises/wiring-harness.html',
    featured: true,
  },
  {
    id: 'h-multicolor',
    slug: 'multi-color-wire-harness-assembly',
    name: 'Multi-color Wire Harness Assembly',
    shortName: 'Multi-color Wire Harness',
    category: 'wiring-harness',
    categoryLabel: 'Wiring Harness',
    eyebrow: 'WIRING HARNESS / 02',
    tagline: 'Colour-coded multi-branch assemblies, made to order.',
    description:
      'A multi-colour wire harness assembly for appliances, electronics and control panels. Colour-coded conductors simplify identification and servicing while moulded connectors keep every branch secure.',
    seoDescription:
      'Multi-color wire harness assembly manufacturer in Delhi. Colour-coded wire harnesses with connectors and terminals built to your drawing.',
    image: `${IMG}multi-color-wire-harness-assembly.webp`,
    imageSmall: `${IMG}multi-color-wire-harness-assembly-sm.webp`,
    blend: true,
    studio: 'multicolor-harness',
    tags: ['Multi-colour', 'Multi-branch', 'Connectorised', 'OEM supply'],
    specs: [
      { label: 'Category', value: 'Multi-colour wire harness assembly' },
      { label: 'Conductors', value: 'Colour-coded insulated wires' },
      { label: 'Terminations', value: 'Crimp terminals & moulded connectors' },
      { label: 'Routing', value: 'Multi-branch layout as per drawing' },
      { label: 'Quality', value: 'In-house inspection & testing' },
      { label: 'Packaging', value: 'Bulk / customised packaging' },
    ],
    highlights: [
      'Colour coding for faster identification and service',
      'Multi-branch routing with secure connector terminations',
      'Scalable from trial quantity to bulk production',
    ],
    customisation: [
      'Wire colours, lengths & branch positions',
      'Connector types and terminal plating',
      'Harness labels, ties & protective sleeving',
    ],
    indiaMartUrl: 'https://www.indiamart.com/ragam-enterprises/wiring-harness.html',
    featured: false,
  },
  {
    id: 'h-cords',
    slug: 'harness-cords',
    name: 'Harness Cords',
    shortName: 'Harness Cords',
    category: 'wiring-harness',
    categoryLabel: 'Wiring Harness',
    eyebrow: 'WIRING HARNESS / 03',
    tagline: 'Loomed harness cords with moulded plugs and connectors, built to drawing.',
    description:
      'Ready-to-fit harness cords that combine flexible cable, moulded plugs and connectors into a single loom. Wires are cut, stripped, crimped and bound to your drawing so each assembly drops straight into your appliance or equipment line.',
    seoDescription:
      'Harness cord manufacturer in New Delhi. Loomed harness cords and cable assemblies with moulded plugs, built to drawing by Ragam Enterprises.',
    image: `${IMG}harness-cords.webp`,
    imageSmall: `${IMG}harness-cords-sm.webp`,
    studio: 'harness',
    tags: ['Harness cord', 'Loomed', 'Crimped terminals', 'Made to drawing'],
    specs: [
      { label: 'Category', value: 'Harness cords / cable looms' },
      { label: 'Construction', value: 'Insulated wires, cable, plugs & connectors' },
      { label: 'Terminations', value: 'Crimped terminals & moulded plugs' },
      { label: 'Production', value: 'Built to customer drawing / sample' },
      { label: 'Quality', value: 'In-house inspection & testing' },
      { label: 'Packaging', value: 'Bulk / customised packing' },
    ],
    highlights: [
      'One-part cord looms for faster assembly',
      'Colour-coded wires for quick identification',
      'Consistent build, batch after batch',
    ],
    customisation: [
      'Wire schedule & circuit layout',
      'Plug, connector & terminal selection',
      'Sleeving, labelling & packing',
    ],
    featured: false,
  },
  {
    id: 'h-connector',
    slug: 'connector-cables',
    name: 'Connector Cables',
    shortName: 'Connector Cables',
    category: 'wiring-harness',
    categoryLabel: 'Wiring Harness',
    eyebrow: 'WIRING HARNESS / 04',
    tagline: 'Connectorised cable assemblies built to your pinout and length.',
    description:
      'Cable assemblies terminated with the connector of your choice — coaxial, multi-pin or moulded — for equipment interconnects and panel wiring. Each assembly is cut, terminated and checked to your pinout, length and labelling requirement.',
    seoDescription:
      'Connector cable manufacturer in New Delhi. Connectorised cable assemblies with coaxial, multi-pin or moulded connectors, built to pinout by Ragam Enterprises.',
    image: `${IMG}connector-cables.webp`,
    imageSmall: `${IMG}connector-cables-sm.webp`,
    studio: 'harness',
    tags: ['Connectorised', 'Coaxial & multi-pin', 'Custom pinout', 'Made to order'],
    specs: [
      { label: 'Type', value: 'Connectorised cable assemblies' },
      { label: 'Connectors', value: 'Coaxial / multi-pin / moulded as required' },
      { label: 'Cable', value: 'Flexible PVC or shielded constructions on request' },
      { label: 'Lengths', value: 'Custom lengths on request' },
      { label: 'Pinout', value: 'As per customer drawing' },
      { label: 'Testing', value: 'In-house continuity & fit checks' },
    ],
    highlights: [
      'Terminated to your pinout and length',
      'Coaxial, multi-pin and moulded connector options',
      'Checked for continuity and fit in-house',
    ],
    customisation: [
      'Connector type & plating',
      'Cable type, length & colour',
      'Labels, sleeving & packing',
    ],
    featured: false,
  },
  {
    id: 'c-multicore',
    slug: 'multi-core-round-pvc-cables',
    name: 'Multi Core Round PVC Cables',
    shortName: 'Multi Core PVC Cables',
    category: 'wires-cables',
    categoryLabel: 'Wires & Cables',
    eyebrow: 'WIRES & CABLES / 01',
    tagline: 'Round PVC-sheathed cables with colour-coded cores.',
    description:
      'Multi-core round PVC cables for domestic, electronic and industrial wiring. Colour-coded cores are protected by a tough, flexible PVC sheath; core count and conductor sizes are offered to suit your application.',
    seoDescription:
      'Multi core round PVC cable manufacturer in New Delhi. PVC-sheathed multi-core copper cables for domestic, electronic and industrial wiring.',
    image: `${IMG}multi-core-round-pvc-cables.webp`,
    imageSmall: `${IMG}multi-core-round-pvc-cables-sm.webp`,
    studio: 'multicore',
    tags: ['Multi-core', 'Round PVC', 'Colour-coded cores', 'Cut to length'],
    specs: [
      { label: 'Construction', value: 'Multi-core, round PVC-sheathed' },
      { label: 'Conductor', value: 'Copper' },
      { label: 'Core identification', value: 'Colour-coded cores' },
      { label: 'Configurations', value: 'Multiple core counts & sizes available' },
      { label: 'Applications', value: 'Domestic, electronic & industrial wiring' },
      { label: 'Supply', value: 'Coils / cut lengths as required' },
    ],
    highlights: [
      'Flexible round PVC sheath for easy routing',
      'Colour-coded cores for clear circuit identification',
      'Available in several core and conductor combinations',
    ],
    customisation: [
      'Core count and conductor size',
      'Sheath colour and coil length',
      'Cut-to-length supply on request',
    ],
    indiaMartUrl: 'https://www.indiamart.com/proddetail/multi-core-round-pvc-cables-3442493948.html',
    featured: false,
  },
  {
    id: 'c-ribbon',
    slug: 'ribbon-cables',
    name: 'Ribbon Cables',
    shortName: 'Ribbon Cables',
    category: 'wires-cables',
    categoryLabel: 'Wires & Cables',
    eyebrow: 'WIRES & CABLES / 02',
    tagline: 'Flat parallel-conductor cables for tidy internal wiring.',
    description:
      'Ribbon cables with parallel conductors held to a uniform pitch for clean, space-saving internal wiring. Available in multiple conductor counts and with connectors or cut lengths to suit your assembly.',
    seoDescription:
      'Ribbon cable supplier in New Delhi. Flat ribbon cables with parallel conductors for electronics, appliances and internal equipment wiring.',
    image: `${IMG}ribbon-cables.webp`,
    imageSmall: `${IMG}ribbon-cables-sm.webp`,
    studio: 'ribbon',
    tags: ['Flat ribbon', 'Parallel conductors', 'IDC compatible', 'Space saving'],
    specs: [
      { label: 'Type', value: 'Flat ribbon cable' },
      { label: 'Construction', value: 'Parallel conductors at uniform pitch' },
      { label: 'Conductor counts', value: 'Multiple options available' },
      { label: 'Termination', value: 'Cut lengths or terminated assemblies' },
      { label: 'Applications', value: 'Electronics, appliances & internal equipment wiring' },
      { label: 'Packing', value: 'Standard reels / customised lengths' },
    ],
    highlights: [
      'Space-saving flat profile for compact equipment',
      'Uniform conductor pitch for mass-termination connectors',
      'Consistent insulation and colour identification',
    ],
    customisation: [
      'Conductor count & length',
      'Connector termination on one or both ends',
      'Custom labelling and packing',
    ],
    indiaMartUrl: 'https://www.indiamart.com/proddetail/ribbon-cables-3442533997.html',
    featured: false,
  },
  {
    id: 'c-hdmi',
    slug: 'hdmi-cables',
    name: 'HDMI Cables',
    shortName: 'HDMI Cables',
    category: 'wires-cables',
    categoryLabel: 'Wires & Cables',
    eyebrow: 'WIRES & CABLES / 03',
    tagline: 'HDMI cables for TVs, monitors, projectors and AV equipment.',
    description:
      'HDMI cables for connecting televisions, monitors, projectors, set-top boxes and home-theatre equipment. Moulded HDMI plugs, flexible PVC jackets and colour options are built to your length and packing requirement.',
    seoDescription:
      'HDMI cable manufacturer in New Delhi. Moulded HDMI cables for TVs, monitors, projectors and AV equipment, made to length by Ragam Enterprises.',
    image: `${IMG}hdmi-cables.webp`,
    imageSmall: `${IMG}hdmi-cables-sm.webp`,
    studio: 'computer',
    tags: ['HDMI', 'Audio / video', 'Moulded plugs', 'Custom lengths'],
    specs: [
      { label: 'Type', value: 'HDMI cable' },
      { label: 'Connectors', value: 'Moulded HDMI male-to-male' },
      { label: 'Jacket', value: 'Flexible PVC in standard & custom colours' },
      { label: 'Lengths', value: 'Standard & custom lengths on request' },
      { label: 'Applications', value: 'TVs, monitors, projectors & AV equipment' },
      { label: 'Packing', value: 'Bulk / customised packing' },
    ],
    highlights: [
      'Moulded HDMI plugs with defined strain relief',
      'Flexible cable in standard and custom lengths',
      'Built for TV, monitor and projector connections',
    ],
    customisation: [
      'Cable length & jacket colour',
      'Connector finish & moulding colour',
      'Retail packing or bulk cartons',
    ],
    featured: false,
  },
  {
    id: 'c-sata',
    slug: 'sata-cables',
    name: 'SATA Cables',
    shortName: 'SATA Cables',
    category: 'wires-cables',
    categoryLabel: 'Wires & Cables',
    eyebrow: 'WIRES & CABLES / 04',
    tagline: 'SATA data cables for hard drives, SSDs and optical drives.',
    description:
      'SATA data cables for internal connections between hard drives, SSDs, optical drives and motherboards. Supplied in standard and OEM lengths with moulded end connectors and optional locking latches, in the colours your build requires.',
    seoDescription:
      'SATA cable manufacturer in New Delhi. SATA data cables for HDD, SSD and optical drives in standard and OEM lengths from Ragam Enterprises.',
    image: `${IMG}sata-cables.webp`,
    imageSmall: `${IMG}sata-cables-sm.webp`,
    studio: 'computer',
    tags: ['SATA', 'Data cable', 'Internal wiring', 'OEM lengths'],
    specs: [
      { label: 'Type', value: 'SATA data cable' },
      { label: 'Connectors', value: 'Moulded SATA data connectors' },
      { label: 'Lengths', value: 'Standard & OEM lengths' },
      { label: 'Colours', value: 'Standard colours; custom colours on request' },
      { label: 'Applications', value: 'HDD, SSD, optical drives & motherboards' },
      { label: 'Packing', value: 'Bulk / customised packing' },
    ],
    highlights: [
      'Moulded SATA connectors for a secure fit',
      'Standard and OEM lengths for system builders',
      'Colour options to match your build',
    ],
    customisation: [
      'Cable length & colour',
      'Connector latching options',
      'Bulk cartons & customised packing',
    ],
    featured: false,
  },
  {
    id: 'c-vga',
    slug: 'vga-cables',
    name: 'VGA Cables',
    shortName: 'VGA Cables',
    category: 'wires-cables',
    categoryLabel: 'Wires & Cables',
    eyebrow: 'WIRES & CABLES / 05',
    tagline: 'VGA video cables with moulded 15-pin D-sub connectors.',
    description:
      'VGA video cables for monitors, projectors and legacy computer equipment, terminated with moulded 15-pin D-sub connectors and thumbscrews. Cable length, connector finish and optional ferrite cores are made to requirement.',
    seoDescription:
      'VGA cable manufacturer in New Delhi. Moulded 15-pin D-sub VGA video cables for monitors, projectors and legacy PCs, made to length by Ragam Enterprises.',
    image: `${IMG}vga-cables.webp`,
    imageSmall: `${IMG}vga-cables-sm.webp`,
    studio: 'computer',
    tags: ['VGA', '15-pin D-sub', 'Moulded', 'Video cable'],
    specs: [
      { label: 'Type', value: 'VGA video cable' },
      { label: 'Connectors', value: '15-pin D-sub (HD15) male, with thumbscrews' },
      { label: 'Construction', value: 'Coaxial / multi-core video cable' },
      { label: 'Jacket', value: 'Flexible PVC' },
      { label: 'Lengths', value: 'Standard & custom lengths on request' },
      { label: 'Applications', value: 'Monitors, projectors & legacy PCs' },
    ],
    highlights: [
      'Moulded 15-pin D-sub plugs with thumbscrews',
      'Coaxial / multi-core construction for video signals',
      'Standard and custom lengths for OEM and replacement use',
    ],
    customisation: [
      'Cable length & colour',
      'Connector finish & moulding colour',
      'Bulk cartons & customised packing',
    ],
    featured: false,
  },
  {
    id: 'c-usb',
    slug: 'usb-adapter-cables',
    name: 'USB Adapter Cables',
    shortName: 'USB Adapter Cables',
    category: 'wires-cables',
    categoryLabel: 'Wires & Cables',
    eyebrow: 'WIRES & CABLES / 06',
    tagline: 'USB cables and adapter leads for peripherals, charging and data.',
    description:
      'USB cables and converter leads for charging, data and equipment interconnects — USB-A, USB-B, Micro-USB, USB-C and serial-converter cable assemblies built to your pinout, length and connector combination.',
    seoDescription:
      'USB cable assembly manufacturer in New Delhi. USB adapter cables and converter leads built to pinout and length by Ragam Enterprises.',
    image: `${IMG}usb-adapter-cables.webp`,
    imageSmall: `${IMG}usb-adapter-cables-sm.webp`,
    studio: 'computer',
    tags: ['USB', 'Adapter lead', 'Charging & data', 'Custom pinout'],
    specs: [
      { label: 'Type', value: 'USB cable / adapter lead' },
      { label: 'Connectors', value: 'USB-A, USB-B, Micro-USB, USB-C & others as required' },
      { label: 'Conductor', value: 'Copper' },
      { label: 'Jacket', value: 'PVC in standard & custom colours' },
      { label: 'Lengths', value: 'Standard & custom lengths on request' },
      { label: 'Applications', value: 'Peripherals, chargers & equipment links' },
    ],
    highlights: [
      'Connector combinations built to your device or drawing',
      'Flexible PVC leads in standard and custom lengths',
      'Suitable for charging, data and equipment interconnects',
    ],
    customisation: [
      'Connector types & pinout',
      'Cable length, gauge & colour',
      'Bulk cartons & customised packing',
    ],
    featured: false,
  },
  {
    id: 'c-rca',
    slug: 'rca-cables',
    name: 'RCA Cables',
    shortName: 'RCA Cables',
    category: 'wires-cables',
    categoryLabel: 'Wires & Cables',
    eyebrow: 'WIRES & CABLES / 07',
    tagline: 'Colour-coded RCA audio and video cables with moulded plugs.',
    description:
      'RCA cables for analogue audio and video connections on televisions, amplifiers, set-top boxes and DVD players. Colour-coded moulded RCA plugs — red, white, yellow and more — are assembled in the lengths and combinations you need.',
    seoDescription:
      'RCA cable manufacturer in New Delhi. Colour-coded RCA audio and video cables with moulded plugs, made to length by Ragam Enterprises.',
    image: `${IMG}rca-cables.webp`,
    imageSmall: `${IMG}rca-cables-sm.webp`,
    studio: 'audio',
    tags: ['RCA', 'Colour coded', 'Audio / video', 'Moulded plugs'],
    specs: [
      { label: 'Type', value: 'RCA audio / video cable' },
      { label: 'Connectors', value: 'Moulded RCA plugs, colour-coded' },
      { label: 'Conductors', value: 'Copper' },
      { label: 'Jacket', value: 'Flexible PVC' },
      { label: 'Lengths', value: 'Standard & custom lengths on request' },
      { label: 'Packing', value: 'Bulk / customised packing' },
    ],
    highlights: [
      'Colour-coded plugs for quick, error-free hookup',
      'Moulded bodies with defined strain relief',
      'Single, stereo and multi-plug combinations made to order',
    ],
    customisation: [
      'Cable length & colour coding',
      'Connector count & plug finish',
      'Retail packing or bulk cartons',
    ],
    featured: false,
  },
  {
    id: 'c-aux',
    slug: 'auxiliary-cables',
    name: 'Auxiliary Cables',
    shortName: 'Auxiliary Cables',
    category: 'wires-cables',
    categoryLabel: 'Wires & Cables',
    eyebrow: 'WIRES & CABLES / 08',
    tagline: '3.5 mm auxiliary audio cables for phones, speakers and car audio.',
    description:
      'Auxiliary audio cables and aux adapters with 3.5 mm plugs for connecting phones, tablets, speakers, car stereos and audio equipment. Moulded plugs, flexible PVC jackets and custom lengths are available to your requirement.',
    seoDescription:
      'Auxiliary cable manufacturer in New Delhi. 3.5 mm aux audio cables and adapter leads for phones, speakers and car audio, made by Ragam Enterprises.',
    image: `${IMG}auxiliary-cables.webp`,
    imageSmall: `${IMG}auxiliary-cables-sm.webp`,
    studio: 'audio',
    tags: ['Auxiliary', '3.5 mm', 'Audio', 'Custom lengths'],
    specs: [
      { label: 'Type', value: 'Auxiliary audio cable' },
      { label: 'Connectors', value: '3.5 mm TRS / TRRS plugs, straight or angled' },
      { label: 'Conductors', value: 'Copper' },
      { label: 'Jacket', value: 'Flexible PVC' },
      { label: 'Lengths', value: 'Standard & custom lengths on request' },
      { label: 'Applications', value: 'Phones, speakers, car audio & audio equipment' },
    ],
    highlights: [
      'Moulded 3.5 mm plugs in straight or angled styles',
      'Flexible cable built for everyday plugging and flexing',
      'Standard aux leads and custom lengths made to order',
    ],
    customisation: [
      'Connector type, plating & orientation',
      'Cable length & jacket colour',
      'Bulk packing & labelling',
    ],
    featured: false,
  },
  {
    id: 'c-mic',
    slug: 'microphone-cables',
    name: 'Microphone Cables',
    shortName: 'Microphone Cables',
    category: 'wires-cables',
    categoryLabel: 'Wires & Cables',
    eyebrow: 'WIRES & CABLES / 09',
    tagline: 'Shielded microphone cables with XLR or TRS connectors, made to length.',
    description:
      'Microphone cables for studios, PA systems, karaoke setups and public-address installations. Flexible shielded audio cable is terminated with XLR or TRS connectors and finished in the colour and length you specify.',
    seoDescription:
      'Microphone cable manufacturer in New Delhi. Shielded microphone cables with XLR or TRS connectors, made to length by Ragam Enterprises.',
    image: `${IMG}microphone-cables.webp`,
    imageSmall: `${IMG}microphone-cables-sm.webp`,
    studio: 'audio',
    tags: ['Microphone', 'XLR / TRS', 'Shielded', 'Made to order'],
    specs: [
      { label: 'Type', value: 'Microphone cable' },
      { label: 'Connectors', value: 'XLR or TRS connectors as required' },
      { label: 'Construction', value: 'Shielded audio cable' },
      { label: 'Colours', value: 'Black & custom colours on request' },
      { label: 'Lengths', value: 'Custom lengths on request' },
      { label: 'Applications', value: 'Studios, PA systems & audio installations' },
    ],
    highlights: [
      'Shielded construction for clean audio runs',
      'XLR and TRS connector combinations to your requirement',
      'Built in the length and colour your setup needs',
    ],
    customisation: [
      'Connector type (XLR / TRS) & gender',
      'Cable length & jacket colour',
      'Bulk packing & labelling',
    ],
    featured: false,
  },
  {
    id: 'c-esd',
    slug: 'esd-grounding-cords',
    name: 'ESD Grounding Cords',
    shortName: 'ESD Grounding Cords',
    category: 'wires-cables',
    categoryLabel: 'Wires & Cables',
    eyebrow: 'WIRES & CABLES / 10',
    tagline: 'Anti-static grounding cords and leads for ESD-safe workstations.',
    description:
      'ESD grounding cords and grounding leads for electronics assembly, repair and ESD-safe workstations. Coiled or straight leads with moulded connectors, alligator clips or ring terminals are built to your requirement.',
    seoDescription:
      'ESD grounding cord supplier in New Delhi. Anti-static grounding cords and wrist-strap leads for ESD-safe electronics workstations by Ragam Enterprises.',
    image: `${IMG}esd-grounding-cords.webp`,
    imageSmall: `${IMG}esd-grounding-cords-sm.webp`,
    studio: 'harness',
    tags: ['ESD', 'Grounding cord', 'Coiled lead', 'Electronics assembly'],
    specs: [
      { label: 'Type', value: 'ESD grounding cord / lead' },
      { label: 'Construction', value: 'Flexible lead with insulation' },
      { label: 'Terminations', value: 'Connectors, clips or terminals as per requirement' },
      { label: 'Lead style', value: 'Coiled or straight lead' },
      { label: 'Lengths', value: 'Custom lengths on request' },
      { label: 'Applications', value: 'ESD-safe workstations, electronics assembly & repair' },
    ],
    highlights: [
      'Coiled or straight leads built to your bench setup',
      'Connectors, clips and terminals matched to your requirement',
      'Grouped with our wire-bundling and harness assembly capabilities',
    ],
    customisation: [
      'Lead length & coiled / straight style',
      'Connector, clip or terminal selection',
      'Bulk packing & labelling',
    ],
    featured: false,
  },
]

export const HERO_VARIANTS = [
  {
    id: '3pin' as const,
    label: '3-Pin',
    productId: 'p-3pin',
    title: '3-Pin Power Cord',
    note: 'Moulded plug for appliances, electronics & computers.',
    spec: ['3 pins', 'Annealed copper', 'Flexible PVC'],
  },
  {
    id: '2pin' as const,
    label: '2-Pin',
    productId: 'p-2pin',
    title: '2-Pin Power Cord',
    note: 'Also known as Mixi Cord. Twin parallel or sheathed.',
    spec: ['2 pins', 'Crimp pin option', 'Custom grommets'],
  },
  {
    id: 'computer' as const,
    label: 'Computer',
    productId: 'p-computer',
    title: 'Computer Power Cord',
    note: 'Wall plug to IEC-style appliance connector.',
    spec: ['3-pin wall plug', 'IEC-style end', 'Vibration resistant'],
  },
]

export type FinishId = 'onyx' | 'ivory' | 'teal'

export const FINISHES: { id: FinishId; label: string; swatch: string; hex: string }[] = [
  { id: 'onyx', label: 'Onyx', swatch: '#191b22', hex: '#17181E' },
  { id: 'ivory', label: 'Ivory', swatch: '#ebe4d6', hex: '#EDE6D9' },
  { id: 'teal', label: 'Deep teal', swatch: '#0d716c', hex: '#0D6F6A' },
]

export const INDUSTRIES = [
  {
    name: 'Home appliances',
    icon: 'washing-machine',
    copy: 'Mixer, mixer-grinder, fan and small-appliance cords & harnesses.',
  },
  {
    name: 'Kitchen appliances',
    icon: 'cooking-pot',
    copy: 'Moulded power cords for mixer-grinders, kettles and food processors.',
  },
  {
    name: 'Consumer electronics',
    icon: 'tv',
    copy: 'A/V cords, patch cords and internal wire assemblies.',
  },
  {
    name: 'Computers & peripherals',
    icon: 'monitor',
    copy: 'Computer power cords and internal ribbon / multi-core cabling.',
  },
  {
    name: 'Lighting & electricals',
    icon: 'lightbulb',
    copy: 'PVC cables and wire assemblies for lighting products.',
  },
  {
    name: 'Pumps & motors',
    icon: 'fan',
    copy: 'Power leads and harnesses for motor-driven equipment.',
  },
  {
    name: 'Industrial equipment',
    icon: 'factory',
    copy: 'Custom control harnesses, multi-core cables and power leads.',
  },
  {
    name: 'OEM & assembly lines',
    icon: 'workflow',
    copy: 'Made-to-drawing assemblies with customised packaging.',
  },
] as const

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Conductor selection',
    copy: 'Bright electrolytic annealed copper conductors are chosen for each cord and harness specification, with incoming material checks before production.',
  },
  {
    step: '02',
    title: 'Moulding & termination',
    copy: 'Flexible PVC is moulded around the conductors. Pins, crimp terminals, grommets and connectors are added to suit the application.',
  },
  {
    step: '03',
    title: 'Harness assembly',
    copy: 'For custom harnesses, colour-coded wires are routed, bundled and terminated to drawing — from single-branch leads to multi-branch assemblies.',
  },
  {
    step: '04',
    title: 'Testing & packing',
    copy: 'In-house testing checks dimensions, continuity and finish. Orders are packed to your packaging requirement and dispatched by road across India.',
  },
]

export const FAQS = [
  {
    q: 'Where is Ragam Enterprises located?',
    a: 'Ragam Enterprises is based in Narela, New Delhi, Delhi 110040. We manufacture in New Delhi and dispatch orders across India by road. Call +91 8047 312 393 to plan a visit or discuss your requirement.',
  },
  {
    q: 'What products does Ragam Enterprises manufacture?',
    a: 'We manufacture 2 pin and 3 pin power cords, computer cords, audio & video cords, plastic power cords, power supply cords, extension cords, DC power cords, home appliance and custom wire harnesses, harness cords, connector cables, multi-core round PVC cables, ribbon cables, HDMI, VGA, SATA, USB, RCA, auxiliary, microphone and ESD grounding cables. Our IndiaMART catalogue lists 36 products across power cords, wiring harness, wires and cables.',
  },
  {
    q: 'Can Ragam Enterprises make custom power cords and wiring harnesses?',
    a: 'Yes. Customisation is one of our core strengths. We develop grommets to customer requirements, offer twin parallel or sheathed 2-pin constructions, build harnesses to drawing, and supply cords in the length, colour and connector combination you need. Customised packaging is also available.',
  },
  {
    q: 'Is Ragam Enterprises a GST-verified manufacturer?',
    a: 'Yes. Ragam Enterprises is a proprietorship manufacturer with GSTIN 07AAIPB7632D1Z2, registered under GST in 2017. The business was established in 1983 and has been an IndiaMART member since July 2011.',
  },
  {
    q: 'How do I request a quotation for power cords or wire harnesses?',
    a: 'Add the products you need to the enquiry list on this page, share your quantity, cable length and any drawing or sample details, then continue with our team on IndiaMART or call +91 8047 312 393. We will revert with pricing and availability.',
  },
  {
    q: 'What are the payment and shipment options?',
    a: 'As listed on our IndiaMART profile, payment is accepted by cash or cheque and orders are shipped by road from New Delhi. Bulk production capacity and customised packaging are available for OEM and repeat orders.',
  },
]

export const STATS = [
  { value: 1983, suffix: '', label: 'Manufacturing since', prefix: '' },
  { value: 40, suffix: '+', label: 'Years of cord-making', prefix: '' },
  { value: 36, suffix: '', label: 'Products listed on IndiaMART', prefix: '' },
  { value: 15, suffix: ' yrs', label: 'On IndiaMART since July 2011', prefix: '' },
]
