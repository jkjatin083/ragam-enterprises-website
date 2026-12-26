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
  { id: 'power-cords', label: 'Power cords', blurb: 'Moulded plugs, appliance & computer cords' },
  { id: 'wiring-harness', label: 'Wiring harness', blurb: 'Custom assemblies for appliances & electronics' },
  { id: 'wires-cables', label: 'Wires & cables', blurb: 'PVC, ribbon & multi-core constructions' },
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
    a: 'We manufacture 2 pin and 3 pin power cords, computer cords, audio & video cords, plastic power cords, home appliance and custom wire harnesses, multi-core round PVC cables and ribbon cables. Our IndiaMART catalogue lists 36 products across power cords, wiring harness, wires and cables.',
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
