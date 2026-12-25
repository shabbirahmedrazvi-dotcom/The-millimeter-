export type SeoCityId = 'bengaluru' | 'kalaburagi';
export type SeoServiceId = 'modular-kitchens' | 'wardrobes' | 'home-interiors';

export interface VerifiedCentre {
  id: SeoCityId;
  schemaId: string;
  name: string;
  shortCity: string;
  cityWithAlt: string;
  streetAddress: string;
  locality: string;
  region: string;
  postalCode: string;
  country: string;
  fullAddress: string;
  hoursDisplay: string;
  mapsUrl: string;
  latitude: number;
  longitude: number;
  image: string;
}

export interface SeoSpecItem {
  label: string;
  value: string;
}

export interface SeoHighlightItem {
  title: string;
  detail: string;
}

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoPageData {
  slug: string;
  path: string;
  canonical: string;
  city: SeoCityId;
  cityDisplay: string;
  cityBadge: string;
  service: SeoServiceId;
  serviceLabel: string;
  title: string;
  metaDescription: string;
  h1: string;
  heroKicker: string;
  heroLead: string;
  heroImage: string;
  heroImageAlt: string;
  localContextHeading: string;
  localContextParagraphs: string[];
  highlightsHeading: string;
  highlights: SeoHighlightItem[];
  specsHeading: string;
  specifications: SeoSpecItem[];
  processSteps: SeoHighlightItem[];
  serviceAreasNote: string;
  faq: SeoFaqItem[];
  relatedSlugs: string[];
  presetInquirySubject: string;
  whatsappLabel: string;
}

export const SITE_URL = 'https://themillimeter.in';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/src/assets/images/hero_modular_kitchen_1797566557472.jpg`;
export const DEFAULT_LOGO_URL = `${SITE_URL}/assets/aistudio/interiors_logo_-_final_e389871b.png`;

export const VERIFIED_BUSINESS = {
  brandName: 'The Millimeter',
  alternateName: 'Razvi Interior × the Millimeter',
  legalName: 'Razvi Consumer Products Private Limited',
  cin: 'U51909KA2020PTC141310',
  tagline: 'Precision in Millimetre',
  phoneDisplay: '+91 84312 52002',
  phoneE164: '+918431252002',
  phoneDigits: '918431252002',
  email: 'info@themillimeter.in',
  hoursDisplay: 'Tue – Sun: 10:30 AM – 8:00 PM',
  centres: {
    bengaluru: {
      id: 'bengaluru',
      schemaId: `${SITE_URL}/#bengaluru-centre`,
      name: 'The Millimeter & Razvi Interior — Bengaluru Experience Centre',
      shortCity: 'Bengaluru',
      cityWithAlt: 'Bengaluru',
      streetAddress: '27, Cross 15 Main, ITI Layout, 7th Sector, HSR Layout',
      locality: 'Bengaluru',
      region: 'Karnataka',
      postalCode: '560068',
      country: 'IN',
      fullAddress:
        '27, Cross 15 Main, ITI Layout, 7th Sector, HSR Layout, Bengaluru, Karnataka 560068',
      hoursDisplay: 'Tue – Sun: 10:30 AM – 8:00 PM',
      mapsUrl: 'https://maps.app.goo.gl/n6bnL4BTWHZav3QK8',
      latitude: 12.9081,
      longitude: 77.6476,
      image: `${SITE_URL}/src/assets/images/hero_modular_kitchen_1797566557472.jpg`,
    } satisfies VerifiedCentre,
    kalaburagi: {
      id: 'kalaburagi',
      schemaId: `${SITE_URL}/#kalaburagi-centre`,
      name: 'The Millimeter & Razvi Interior — Kalaburagi Experience Centre',
      shortCity: 'Kalaburagi',
      cityWithAlt: 'Kalaburagi (Gulbarga)',
      streetAddress: 'Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur',
      locality: 'Kalaburagi',
      region: 'Karnataka',
      postalCode: '585104',
      country: 'IN',
      fullAddress:
        'Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur, Kalaburagi, Karnataka 585104',
      hoursDisplay: 'Tue – Sun: 10:30 AM – 8:00 PM',
      mapsUrl: 'https://maps.app.goo.gl/Dzpfc4cWywF85JLRA',
      latitude: 17.3297,
      longitude: 76.8343,
      image: `${SITE_URL}/src/assets/images/project_kalaburagi_villa_living_1797573543207.jpg`,
    } satisfies VerifiedCentre,
  },
} as const;

export const HOME_SEO = {
  path: '/',
  canonical: `${SITE_URL}/`,
  title: 'The Millimeter | Modular Kitchens, Wardrobes & Home Interiors',
  metaDescription:
    'Precision modular furniture manufacturing & showroom in Bengaluru and Kalaburagi. Factory-made modular kitchens, custom wardrobes & turnkey home interiors.',
  robots: 'index, follow, max-image-preview:large',
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: 'Factory-made modular island kitchen built with precision CNC joinery by The Millimeter',
};

export const SEO_PAGES: SeoPageData[] = [
  {
    slug: 'modular-kitchens-bengaluru',
    path: '/modular-kitchens-bengaluru/',
    canonical: `${SITE_URL}/modular-kitchens-bengaluru/`,
    city: 'bengaluru',
    cityDisplay: 'Bengaluru',
    cityBadge: 'HSR Layout Experience Centre',
    service: 'modular-kitchens',
    serviceLabel: 'Modular Kitchens',
    title: 'Modular Kitchen Designers in Bengaluru | Price & HSR Studio',
    metaDescription:
      'Check modular kitchen price in Bengaluru. Factory-made acrylic, laminate & BWP 710 plywood kitchens with Blum hardware by our HSR Layout designers. Book now.',
    h1: 'Modular Kitchen Designers in Bengaluru',
    heroKicker: 'HSR Layout Studio · Factory-Made Modular Kitchens',
    heroLead:
      'Work with modular kitchen designers in HSR Layout for straight, parallel, L-shaped, U-shaped, and luxury island kitchens built to ±0.1 mm CNC accuracy. Compare acrylic and laminate modular kitchens, IS 710 BWP plywood carcasses, and Blum hardware live at our Bengaluru showroom.',
    heroImage: '/src/assets/images/project_hsr_kitchen_sample_1797573543367.jpg',
    heroImageAlt: 'Factory-made modular kitchen installation with handleless shutters in HSR Layout, Bengaluru',
    localContextHeading: 'Factory-Made Modular Kitchens for Bengaluru Apartments & Luxury Homes',
    localContextParagraphs: [
      'Kitchen footprints in Bengaluru apartments demand thoughtful zoning between wet sinks, tall pantry storage, built-in ovens, and heavy-duty cookware drawers. Rather than relying on rough site carpentry, our precision modular furniture manufacturing line cuts, pre-bores, and PUR edge-bands ready-made modular kitchen cabinet modules for homes across Bengaluru and India.',
      'Visit our modular furniture showroom at 27, Cross 15 Main, ITI Layout, 7th Sector, HSR Layout to compare IS 710 BWP marine ply, HDHMR, and SS304 stainless steel kitchen bodies alongside acrylic, laminate, PU, and marine-ply shutter swatches plus Blum and Hettich hardware demos.',
    ],
    highlightsHeading: 'Modular Kitchen Systems & Finishes in Bengaluru',
    highlights: [
      {
        title: 'Acrylic & Laminate Modular Kitchens',
        detail:
          'Choose mirror-gloss acrylic modular kitchen shutters for bright contemporary spaces or scratch-resistant matte and woodgrain laminate modular kitchens in Bengaluru for easy daily maintenance.',
      },
      {
        title: 'L-Shaped, Parallel & Luxury Island Kitchens',
        detail:
          'Balanced work-triangle layouts for 2BHK and 3BHK apartments, plus expansive U-shaped, G-shaped, and luxury modular kitchen designs with island breakfast counters for villas.',
      },
      {
        title: 'BWP 710 Plywood & SS304 Steel Modular Kitchens',
        detail:
          'Build waterproof BWP 710 plywood or SS304 steel modular kitchens in Bangalore with powder-coated stainless steel carcasses and HDHMR options engineered for humid wet zones.',
      },
      {
        title: 'Blum Hardware & Modular Cabinet Modules',
        detail:
          'Equip ready-made kitchen cabinet modules with Blum and Hettich soft-close hinges, lift-ups, tandem drawers, bottle pull-outs, D-tray corner carousels, and tall pantry larders.',
      },
    ],
    specsHeading: 'Factory Specifications & Finish Options',
    specifications: [
      { label: 'Core Carcass Options', value: '18 mm IS 710 BWP Plywood, HDHMR, or SS304 Steel' },
      { label: 'Machining Tolerance', value: '±0.1 mm CNC cutting & pre-bored hardware alignment' },
      { label: 'Edge Sealing', value: '0.8 mm German PUR hot-melt edge banding' },
      { label: 'Shutter Finishes', value: 'Acrylic, laminate, PU matte/gloss, MDF & marine ply palettes' },
      { label: 'Hardware Systems', value: 'Blum / Hettich soft-close hinges, lift-ups & tandem drawer sliders' },
      { label: 'Indicative Pricing', value: 'Base modules starting below ₹1,200/sq.ft · Final quote after site measurement' },
    ],
    processSteps: [
      {
        title: 'Site Measurement & Utility Audit',
        detail: 'We verify wall plumbness, electrical points, chimney ducting, gas routing, and sink plumbing on site in Bengaluru.',
      },
      {
        title: 'Layout Planning & Material Selection',
        detail: 'Review 2D module zoning, drawer counts, and physical finish samples at our HSR Layout centre or via WhatsApp.',
      },
      {
        title: 'CNC Manufacturing & Clean Fitment',
        detail: 'Pre-drilled, factory-made modular kitchen panels arrive edge-sealed for quiet, dust-minimized installation and hardware calibration.',
      },
    ],
    serviceAreasNote:
      'Visit Razvi Interior × the Millimeter’s modular kitchen showroom in HSR Layout (7th Sector, ITI Layout), serving adjacent HSR Layout Sector 6, BTM Layout, JP Nagar, Sarjapur Road, and Whitefield, Bengaluru.',
    faq: [
      {
        question: 'How much does a modular kitchen cost in Bangalore (L-shaped, parallel & U-shaped)?',
        answer:
          'Indicative base rates for ready-made kitchen modules start below ₹1,200/sq.ft. Your L-shaped modular kitchen price, parallel modular kitchen design budget, or U-shaped modular kitchen cost in Bengaluru scales with total wall run, carcass material (IS 710 BWP plywood, HDHMR, or SS304), shutter finish, and Blum, Hettich, or Hafele hardware and internal baskets. A private itemized quote is shared after site measurement.',
      },
      {
        question: 'Acrylic vs laminate modular kitchen cost: which finish suits my home?',
        answer:
          'An acrylic modular kitchen delivers a mirror-gloss finish suited to bright contemporary or luxury spaces, while a laminate modular kitchen in Bengaluru keeps overall cost more practical with strong scratch resistance for heavy daily cooking. Comparing acrylic vs laminate modular kitchen cost side by side at our HSR Layout studio helps balance aesthetics and budget.',
      },
      {
        question: 'BWP marine plywood vs HDHMR kitchen carcass: which should I choose?',
        answer:
          'IS 710 BWP marine plywood excels in direct wet zones such as sink bases and dishwashers, while high-density HDHMR offers smooth flat surfaces ideal for PU, acrylic, and routed shutters with strong moisture resistance. Many factory-made kitchens combine BWP 710 plywood (or powder-coated SS304) in wet runs with HDHMR shutters.',
      },
      {
        question: 'Hettich vs Blum vs Hafele kitchen hardware: what is the difference?',
        answer:
          'We engineer pre-bored cabinets compatible with Blum and Hettich soft-close hinges, lift-up stays, and tandem drawer sliders alongside Hafele Minifix calibrated joinery and concealed mounting brackets. Selection comes down to drawer load rating, lift-up motion feel, and budget—you can test mechanisms live at our HSR Layout centre.',
      },
      {
        question: 'Do you serve BTM Layout and nearby Bengaluru neighbourhoods from HSR Layout?',
        answer:
          'Yes. Our modular kitchen designers support BTM Layout, JP Nagar, Sarjapur Road, and Whitefield directly from our HSR Layout experience centre (27, Cross 15 Main, ITI Layout, 7th Sector), covering site measurement, material selection, and factory-made modular kitchen installation.',
      },
    ],
    relatedSlugs: [
      'wardrobes-bengaluru',
      'home-interiors-bengaluru',
      'modular-kitchens-kalaburagi',
    ],
    presetInquirySubject: 'Modular Kitchen Enquiry — Bengaluru',
    whatsappLabel: 'Modular Kitchens in Bengaluru',
  },
  {
    slug: 'wardrobes-bengaluru',
    path: '/wardrobes-bengaluru/',
    canonical: `${SITE_URL}/wardrobes-bengaluru/`,
    city: 'bengaluru',
    cityDisplay: 'Bengaluru',
    cityBadge: 'HSR Layout Experience Centre',
    service: 'wardrobes',
    serviceLabel: 'Wardrobes',
    title: 'Custom Modular Wardrobe Manufacturer Bangalore | Millimeter',
    metaDescription:
      'Custom modular wardrobe manufacturer in Bangalore offering HDHMR & BWP 710 CNC sliding, hinged & walk-in wardrobe designs. Visit our HSR Layout showroom.',
    h1: 'Custom Modular Wardrobes in Bengaluru',
    heroKicker: 'CNC Modular Wardrobe Manufacturer · HSR Layout Studio',
    heroLead:
      'Work directly with a CNC modular wardrobe manufacturer in Bangalore for custom sliding, hinged, glass-profile, and walk-in wardrobes. Precision modular furniture manufacturing ensures every HDHMR and BWP 710 panel, shelf pin, and soft-close hinge cup aligns to ±0.1 mm.',
    heroImage: '/src/assets/images/wardrobe_walkin_system_1797566558834.jpg',
    heroImageAlt: 'Custom floor-to-ceiling modular wardrobe design with internal drawers and hanging zones in Bangalore',
    localContextHeading: 'HDHMR Modular Wardrobe Designs Tailored to Bengaluru Homes',
    localContextParagraphs: [
      'Modern bedrooms require generous hanging space, deep folded-linen shelves, loft storage, and clutter-free dressing nooks without blocking walkway clearances. Our HDHMR modular wardrobe designs and IS 710 BWP plywood carcasses deliver straight shutter reveals and durable screw-holding strength.',
      'Whether you need sleek sliding wardrobes for compact guest rooms or bronze-tinted glass walk-in closets for master suites, you can inspect core boards, sliding tracks, and shutter finishes firsthand at our HSR Layout modular furniture showroom.',
    ],
    highlightsHeading: 'Wardrobe Styles Built to Order',
    highlights: [
      {
        title: 'Sliding Door Wardrobes',
        detail:
          'Space-saving track shutters ideal when beds sit close to storage walls, supporting matte, acrylic, laminate, mirror, or aluminium-profile panels.',
      },
      {
        title: 'Hinged & Loft-Integrated Wardrobes',
        detail:
          'Full 100% interior visibility with soft-close concealed hinges and seamless ceiling lofts engineered for seasonal luggage and bedding.',
      },
      {
        title: 'Walk-In & Glass-Profile Closets',
        detail:
          'Open dressing bays and framed tinted-glass shutters paired with jewellery trays, pull-out trouser racks, and dedicated shoe tiers.',
      },
      {
        title: 'Custom Internal Organizers',
        detail:
          'Configurable hanging rods, lockable valuables drawers, adjustable shelving grids, and integrated dresser/study extensions.',
      },
    ],
    specsHeading: 'Wardrobe Engineering Specifications',
    specifications: [
      { label: 'Carcass Core', value: '18 mm IS 710 BWP Plywood or High-Density HDHMR' },
      { label: 'Door Formats', value: 'Sliding, hinged, floor-to-ceiling loft & walk-in configurations' },
      { label: 'Precision Drilling', value: '±0.1 mm CNC system-32 shelf & hinge pre-boring' },
      { label: 'Edge Protection', value: '0.8 mm PUR sealed edges for clean daily maintenance' },
      { label: 'Motion Hardware', value: 'Soft-close hinges, full-extension drawers & damped sliding tracks' },
      { label: 'Indicative Pricing', value: 'Starting below ₹1,200/sq.ft · Exact quote shared after site visit' },
    ],
    processSteps: [
      {
        title: 'Wall & Ceiling Measurement',
        detail: 'Accurate site checking accounts for skirting offsets, beams, switchboards, and mattress-to-shutter clearance.',
      },
      {
        title: 'Interior Zoning & Elevation Approval',
        detail: 'We balance double-hanging, long-coat, shelf, drawer, and loft sections around your household wardrobe needs.',
      },
      {
        title: 'Factory Production & Installation',
        detail: 'Pre-machined carcass modules and shutters are delivered ready for fast, clean assembly and reveal adjustment.',
      },
    ],
    serviceAreasNote:
      'Wardrobe design discussions and hardware demos are hosted at our HSR Layout, Bengaluru experience centre, serving BTM Layout, JP Nagar, Sarjapur Road, and Whitefield.',
    faq: [
      {
        question: 'What determines sliding wardrobe price per sq ft in Bangalore?',
        answer:
          'Indicative base modular wardrobe rates start below ₹1,200/sq.ft. Your final sliding wardrobe price per sq ft in Bangalore depends on carcass core (HDHMR vs IS 710 BWP plywood), damped sliding track hardware, shutter finish (laminate, acrylic, PU, mirror, or aluminium-profile glass), loft span, and internal organizers like trouser racks and lockable drawers.',
      },
      {
        question: 'Should I choose a sliding or hinged wardrobe for my Bengaluru bedroom?',
        answer:
          'Sliding wardrobes work well when walkway space between the bed and wall is tight because doors glide sideways rather than swinging open. Hinged wardrobes provide simultaneous access to the full interior and typically fit deeper loft transitions cleanly.',
      },
      {
        question: 'Can wardrobes include built-in dressing units or study desks?',
        answer:
          'Yes. Because modules are fabricated from exact room measurements, side niches can be seamlessly extended into vanity mirrors, floating dressing counters, or compact work-from-home desks matching the shutter finish.',
      },
      {
        question: 'Do you fabricate glass-shutter wardrobes?',
        answer:
          'Yes. We offer aluminium-framed glass wardrobe fronts alongside solid acrylic, PU, laminate, and veneer-style finishes, all supported by soft-close hardware options you can test at the HSR Layout studio.',
      },
      {
        question: 'Is HDHMR a good core material for modular wardrobe design?',
        answer:
          'Yes. High-density HDHMR modular wardrobe designs offer smooth flat surfaces ideal for PU, acrylic, and laminate shutters, strong moisture resistance, and crisp CNC edge profiling. We also offer IS 710 BWP marine plywood for high-humidity bedrooms.',
      },
      {
        question: 'How do I book a custom modular wardrobe measurement in Bangalore?',
        answer:
          'Click Book Site Visit, message our CNC modular wardrobe team via WhatsApp with your room dimensions, or call +91 84312 52002.',
      },
    ],
    relatedSlugs: [
      'modular-kitchens-bengaluru',
      'home-interiors-bengaluru',
      'wardrobes-kalaburagi',
    ],
    presetInquirySubject: 'Wardrobe Enquiry — Bengaluru',
    whatsappLabel: 'Wardrobes in Bengaluru',
  },
  {
    slug: 'home-interiors-bengaluru',
    path: '/home-interiors-bengaluru/',
    canonical: `${SITE_URL}/home-interiors-bengaluru/`,
    city: 'bengaluru',
    cityDisplay: 'Bengaluru',
    cityBadge: 'HSR Layout Experience Centre',
    service: 'home-interiors',
    serviceLabel: 'Complete Home Interiors',
    title: 'Turnkey Home Interior Designers Bengaluru | HSR Layout',
    metaDescription:
      'Turnkey home interior designers & residential contractor in Bengaluru & HSR Layout. Explore 2BHK & 3BHK interior design cost factors at our Bangalore studio.',
    h1: 'Turnkey Home Interior Designers in Bengaluru',
    heroKicker: 'HSR Layout Designers · Residential Interior Contractor & CNC Factory',
    heroLead:
      'Unify your modular kitchen, bedroom wardrobes, living TV media wall, crockery unit, foyer storage, and bathroom vanities with turnkey interior designers in Bengaluru. Razvi Interior × the Millimeter acts as your single residential interior contractor backed by our Bangalore modular furniture showroom.',
    heroImage: '/src/assets/images/living_tv_console_1797566557790.jpg',
    heroImageAlt: 'Turnkey living room interior with custom TV console wall panel designed in HSR Layout, Bengaluru',
    localContextHeading: 'Coordinated Whole-Home Execution for 2BHK, 3BHK & Villa Projects',
    localContextParagraphs: [
      'When multiple local contractors handle kitchens, wardrobes, TV panels, and false ceilings separately, finishes clash and timelines slip. Razvi Interior Bangalore pairs architectural space planning and 3D interior & exterior visualization with The Millimeter’s precision modular furniture manufacturing under one turnkey team.',
      'Meet our apartment and residence interior designers in HSR Layout (serving nearby HSR Layout Sector 6, BTM Layout, JP Nagar, Sarjapur Road, and Whitefield) to review 2BHK, 3BHK, villa, and commercial project scopes at our 7th Sector experience centre.',
    ],
    highlightsHeading: 'Scope Covered in Complete Home Interiors',
    highlights: [
      {
        title: 'Modular Kitchen & Utility Storage',
        detail:
          'Custom base, wall, tall, and sink cabinets paired with soft-close accessories and coordinated tall appliance towers.',
      },
      {
        title: 'Master, Guest & Kids Wardrobes',
        detail:
          'Matched bedroom storage with integrated lofts, bedside consoles, dressing mirrors, and study tables.',
      },
      {
        title: 'Custom TV Unit & Crockery Unit Designs',
        detail:
          'Fluted TV backings, floating consoles with concealed wire routing, foyer shoe benches, and glass-front dining crockery units in Bangalore.',
      },
      {
        title: 'Waterproof Bathroom Vanity Cabinets & False Ceilings',
        detail:
          'Moisture-sealed under-sink bathroom vanity cabinets paired with gypsum false ceiling lighting, unified hardware tones, and turnkey site scheduling.',
      },
    ],
    specsHeading: 'Whole-Home Quality Standards',
    specifications: [
      { label: 'Core Material Options', value: 'IS 710 BWP Marine Ply, HDHMR & SS304 (wet zones)' },
      { label: 'Factory Accuracy', value: '±0.1 mm CNC machining with pre-bored joinery' },
      { label: 'Edge Finish', value: '0.8 mm German PUR hot-melt sealing across all panels' },
      { label: 'Hardware Standards', value: 'Blum / Hettich soft-close hinges, lift-ups & drawer channels' },
      { label: 'Planning Tools', value: 'Interactive 2D floor plan layout planner & itemized BOQ workflow' },
      { label: 'Pricing Approach', value: 'Base modular rates below ₹1,200/sq.ft · Final quote finalized after site visit' },
    ],
    processSteps: [
      {
        title: 'Floor Plan Review & Discovery',
        detail: 'Share your builder PDF, image, or DWG plan so we can map storage volume room by room before site measurement.',
      },
      {
        title: 'On-Site Verification & Material Finalization',
        detail: 'Confirm site dimensions, plumbing/electrical alignments, core materials, and shutter palettes at our HSR Layout studio.',
      },
      {
        title: 'CNC Fabrication, Installation & Handover',
        detail: 'Factory-finished units are delivered room-wise for organized fitting, alignment checks, and final walkthrough.',
      },
    ],
    serviceAreasNote:
      'Turnkey home and commercial interior consultations are managed by Razvi Interior × the Millimeter from our 7th Sector, HSR Layout experience centre, serving HSR Layout Sector 6, BTM Layout, JP Nagar, Sarjapur Road, and Whitefield.',
    faq: [
      {
        question: 'Can I upload my builder floor plan before visiting the Bengaluru showroom?',
        answer:
          'Yes. You can upload a PDF, PNG, JPG, SVG, DWG, or DXF floor plan directly on this website or share it via WhatsApp at +91 84312 52002 so our team can prepare room discussions in advance.',
      },
      {
        question: 'What rooms are included in a complete home interior project?',
        answer:
          'Typical apartment and residence turnkey home interiors in Bangalore cover the modular kitchen, utility cabinets, bedroom wardrobes with lofts, study/dresser modules, custom TV unit and crockery unit, foyer storage, waterproof bathroom vanity cabinets, and gypsum false ceiling and profile lighting scope.',
      },
      {
        question: 'What determines false ceiling cost per sq ft in Bangalore?',
        answer:
          'False ceiling cost per sq ft in Bangalore varies with ceiling format (plain gypsum vs moisture-resistant cove ceilings), framing depth, concealed magnetic or LED profile tracks, electrical point routing, and paint finish. We share a clear itemized ceiling and turnkey quote after on-site level measurement.',
      },
      {
        question: 'How are 2BHK and 3BHK interior design costs calculated in Bangalore?',
        answer:
          'Your 2BHK or 3BHK interior design cost in Bangalore depends on room-by-room cabinet area, core board selection (IS 710 BWP plywood, HDHMR, or SS304 for wet zones), shutter finish (laminate, acrylic, or PU), Blum/Hettich/Hafele hardware, and turnkey site scope such as false ceilings, TV panels, crockery units, and vanities. Base modular rates start below ₹1,200/sq.ft, with an itemized BOQ finalized privately after site measurement.',
      },
      {
        question: 'Do you handle office renovations, retail shop fit-outs, restaurants, and 3D design in Bengaluru?',
        answer:
          'Yes. In addition to apartments and residences, Razvi Interior undertakes turnkey commercial interiors—including office interior and renovation design near HSR Layout, retail shop fit-outs, and restaurant styling—supported by architectural space planning and 3D interior/exterior visualization.',
      },
      {
        question: 'Do you serve HSR Layout Sector 6, JP Nagar, BTM Layout, Sarjapur Road, and Whitefield?',
        answer:
          'Yes. From our single Bengaluru experience centre in HSR Layout (27, Cross 15 Main, ITI Layout, 7th Sector), our turnkey interior team serves nearby HSR Layout Sector 6 as well as JP Nagar, BTM Layout, Sarjapur Road, and Whitefield. Open Tue – Sun: 10:30 AM – 8:00 PM.',
      },
    ],
    relatedSlugs: [
      'modular-kitchens-bengaluru',
      'wardrobes-bengaluru',
      'home-interiors-kalaburagi',
    ],
    presetInquirySubject: 'Complete Home Interiors Enquiry — Bengaluru',
    whatsappLabel: 'Complete Home Interiors in Bengaluru',
  },
  {
    slug: 'modular-kitchens-kalaburagi',
    path: '/modular-kitchens-kalaburagi/',
    canonical: `${SITE_URL}/modular-kitchens-kalaburagi/`,
    city: 'kalaburagi',
    cityDisplay: 'Kalaburagi',
    cityBadge: 'Ring Road, Gulbarga Experience Centre',
    service: 'modular-kitchens',
    serviceLabel: 'Modular Kitchens',
    title: 'Modular Kitchen Designers Kalaburagi (Gulbarga) | Millimeter',
    metaDescription:
      'Trusted modular kitchen designers in Kalaburagi (Gulbarga) for factory-made BWP 710, HDHMR & SS304 kitchens with PUR sealing. Visit our Ring Road studio.',
    h1: 'Modular Kitchen Designers in Kalaburagi (Gulbarga)',
    heroKicker: 'Ring Road, Nizampur Experience Centre',
    heroLead:
      'Work with modular kitchen designers in Kalaburagi (Gulbarga) to upgrade independent houses, duplex homes, and apartments with factory-made CNC kitchens built for heavy daily cooking, generous dry-storage pantries, and durable moisture protection around wet zones.',
    heroImage: '/src/assets/images/cnc_modular_factory_1797566557566.jpg',
    heroImageAlt: 'Precision CNC modular kitchen manufacturing line delivering pre-bored panels',
    localContextHeading: 'Factory-Made Modular Kitchens Built for Kalaburagi (Gulbarga) Homes',
    localContextParagraphs: [
      'Homes across Kalaburagi (Gulbarga) often prioritize L-shaped or parallel platforms, tall grocery pantries, stainless-steel thali and utensil baskets, and rugged shutters that withstand heat, oil, and routine wiping. Our factory-made modular kitchens combine IS 710 BWP plywood, HDHMR, and SS304 cores with clean PUR edge sealing.',
      'Visit our modular kitchen showroom in Gulbarga at Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur, Kalaburagi to inspect L-shaped kitchen layouts, acrylic and laminate shutter swatches, SS304 steel frameworks, and soft-close fittings in person.',
    ],
    highlightsHeading: 'Modular Kitchen Options for Kalaburagi Homes',
    highlights: [
      {
        title: 'L-Shaped, Pre-Fabricated & Full Modular Kitchens',
        detail:
          'Smart L-shaped modular kitchen layouts in Kalaburagi built either as full factory-made floor-standing carcasses or as pre-fabricated shutters and trolleys fitted under existing granite platforms.',
      },
      {
        title: 'BWP Plywood & SS304 Steel Body Kitchens',
        detail:
          'Choose waterproof IS 710 BWP plywood modular kitchen carcasses or powder-coated SS304 stainless steel frameworks engineered to resist water, oil exposure, dampness, and pests.',
      },
      {
        title: 'Dedicated Family Storage Kits',
        detail:
          'Thali kits, deep utensil drawers, grocery pull-outs, spice racks, corner organisers, D-tray carousels, and tall multipurpose pantries.',
      },
      {
        title: 'Acrylic, Laminate & PU Shutter Finishes',
        detail:
          'Compare high-gloss acrylic modular kitchens for bright modern interiors alongside durable laminate modular kitchens in Kalaburagi, PU matte/gloss, MDF woodgrain, and marine-ply palettes.',
      },
    ],
    specsHeading: 'Materials & Hardware Standards',
    specifications: [
      { label: 'Body Options', value: 'IS 710 BWP Marine Ply, HDHMR, or SS304 Powder-Coated Steel' },
      { label: 'Cut Precision', value: '±0.1 mm factory CNC panel sizing & hinge drilling' },
      { label: 'Edge Sealing', value: '0.8 mm German PUR hot-melt sealing against oil & steam' },
      { label: 'Basket Systems', value: 'SS304 wire baskets, thali kits, bottle pull-outs & corner units' },
      { label: 'Hinges & Sliders', value: 'Normal and soft-close concealed hinges & damped drawer channels' },
      { label: 'Indicative Pricing', value: 'Starting below ₹1,200/sq.ft · Final quote finalized after site visit' },
    ],
    processSteps: [
      {
        title: 'Kitchen Visit & Measurement',
        detail: 'Our Kalaburagi team checks granite platform heights, existing plumbing, electrical outlets, and chimney positions.',
      },
      {
        title: 'Catalogue & Finish Selection',
        detail: 'Explore 17-page kitchen layout options, handles, and PU/MDF/marine-ply colour swatches at our Ring Road studio.',
      },
      {
        title: 'Factory Dispatch & Installation',
        detail: 'Ready-to-assemble panels and hardware are fitted cleanly with aligned shutters and smooth drawer motion.',
      },
    ],
    serviceAreasNote:
      'Kitchen consultations, catalogue demos, and site visits are coordinated from our Ring Road, Nizampur, Kalaburagi (Gulbarga) centre.',
    faq: [
      {
        question: 'How is modular kitchen price in Gulbarga (Kalaburagi) calculated?',
        answer:
          'Indicative base modular kitchen pricing starts below ₹1,200/sq.ft. Your final modular kitchen price in Gulbarga depends on wall run (L-shaped, parallel, or U-shaped), carcass grade (IS 710 BWP plywood, HDHMR, or SS304), shutter finish (laminate, acrylic, or PU), and soft-close hardware and baskets. Share your kitchen dimensions on WhatsApp or call +91 84312 52002 for a site measurement quote.',
      },
      {
        question: 'Can you upgrade an existing granite-platform kitchen in Kalaburagi?',
        answer:
          'Yes. Alongside factory-made full carcass modular kitchens, we offer pre-fabricated shutter and trolley systems engineered to fit cleanly beneath your existing built-in kitchen platform.',
      },
      {
        question: 'Are BWP plywood, acrylic, laminate, and SS304 kitchens available in Gulbarga?',
        answer:
          'Yes. You can choose IS 710 BWP plywood carcasses, HDHMR, or powder-coated SS304 steel frameworks paired with high-gloss acrylic, scratch-resistant laminate, or PU matte/gloss shutters at our Ring Road showroom.',
      },
      {
        question: 'Where can I visit the modular kitchen showroom in Gulbarga (Kalaburagi)?',
        answer:
          'Explore live finishes, layouts, and hardware demos at Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur, Kalaburagi, Karnataka 585104. Hours are Tue – Sun: 10:30 AM – 8:00 PM.',
      },
    ],
    relatedSlugs: [
      'wardrobes-kalaburagi',
      'home-interiors-kalaburagi',
      'modular-kitchens-bengaluru',
    ],
    presetInquirySubject: 'Modular Kitchen Enquiry — Kalaburagi (Gulbarga)',
    whatsappLabel: 'Modular Kitchens in Kalaburagi',
  },
  {
    slug: 'wardrobes-kalaburagi',
    path: '/wardrobes-kalaburagi/',
    canonical: `${SITE_URL}/wardrobes-kalaburagi/`,
    city: 'kalaburagi',
    cityDisplay: 'Kalaburagi',
    cityBadge: 'Ring Road, Gulbarga Experience Centre',
    service: 'wardrobes',
    serviceLabel: 'Wardrobes',
    title: 'Modular Wardrobe Kalaburagi (Gulbarga) | The Millimeter',
    metaDescription:
      'Custom CNC modular wardrobe designs in Kalaburagi (Gulbarga) with HDHMR or BWP 710 plywood, sliding & loft options. Visit our Ring Road showroom today.',
    h1: 'Custom Modular Wardrobes in Kalaburagi (Gulbarga)',
    heroKicker: 'Ring Road Studio & Precision Bedroom Storage',
    heroLead:
      'Design spacious floor-to-ceiling modular wardrobes in Kalaburagi (Gulbarga) for bedrooms, duplexes, and villas. From sliding track shutters to classic hinged lofts and glass-door closets, every HDHMR and BWP 710 unit is factory-machined for tight alignment and smooth daily use.',
    heroImage: '/src/assets/images/project_glass_wardrobe_sample_1797573543404.jpg',
    heroImageAlt: 'Custom bedroom wardrobe with tinted glass shutters and organised internal shelving',
    localContextHeading: 'Durable High-Volume Wardrobes for Kalaburagi Homes',
    localContextParagraphs: [
      'Independent homes and multi-generation residences in Kalaburagi typically demand larger storage depths, overhead lofts for heavy seasonal items, and dedicated saree/long-garment hanging sections. Factory-cut panels prevent uneven shutter gaps and warping over dry-to-humid seasonal swings.',
      'Drop by Razvi Interior × the Millimeter’s custom wardrobe showroom on Ring Road, Nizampur, Gulbarga to test soft-close hinges, sliding channels, handle profiles, and laminate, acrylic, PU, or framed glass shutter finishes.',
    ],
    highlightsHeading: 'Wardrobe Solutions Available in Kalaburagi',
    highlights: [
      {
        title: 'Hinged Wardrobes with Full-Width Lofts',
        detail:
          'Classic full-opening shutters paired with matched overhead loft units to keep tall bedroom walls visually clean and dust-free.',
      },
      {
        title: 'Modern Sliding Wardrobes',
        detail:
          'Smooth, damped sliding doors ideal for contemporary master bedrooms and compact spaces with tighter bed clearances.',
      },
      {
        title: 'Framed Glass & Walk-In Closets',
        detail:
          'Display-ready tinted glass wardrobes and open dressing bays configured with partitioned drawers and dedicated hanging levels.',
      },
      {
        title: 'Integrated Study & Vanity Niches',
        detail:
          'Coordinate matching dresser mirrors, bedside drawers, and study tables along the same bedroom elevation.',
      },
    ],
    specsHeading: 'Build Quality & Hardware Details',
    specifications: [
      { label: 'Core Material Options', value: '18 mm IS 710 BWP Plywood or HDHMR' },
      { label: 'CNC Joinery', value: '±0.1 mm accuracy with pre-bored hinge & shelf positions' },
      { label: 'Edge Sealing', value: '0.8 mm PUR edge banding across exposed board edges' },
      { label: 'Handle & Profile Choices', value: 'Steel, aluminium, line, arch, Carolina & handleless profiles' },
      { label: 'Hardware Mechanism', value: 'Soft-close hinges, telescopic sliders & damped track systems' },
      { label: 'Indicative Pricing', value: 'Starting below ₹1,200/sq.ft · Final quote finalized after site visit' },
    ],
    processSteps: [
      {
        title: 'Bedroom Site Measurement',
        detail: 'Verify exact wall span, lintel beams, ceiling height, and electrical switch locations in your Kalaburagi residence.',
      },
      {
        title: 'Storage Layout & Finish Approval',
        detail: 'Customize shelf spacing, locker drawers, long-hanging rods, and exterior colours to match bedroom flooring and curtains.',
      },
      {
        title: 'Pre-Machined Delivery & Fitment',
        detail: 'Factory-finished wardrobe panels are assembled neatly on site with final hinge and gap calibration.',
      },
    ],
    serviceAreasNote:
      'Wardrobe enquiries and finish viewings are handled from our Ring Road, Nizampur experience centre in Kalaburagi (Gulbarga).',
    faq: [
      {
        question: 'What determines sliding wardrobe price in Gulbarga (Kalaburagi)?',
        answer:
          'Indicative base modular wardrobe rates start below ₹1,200/sq.ft. Your final sliding wardrobe price in Gulbarga depends on carcass choice (HDHMR vs IS 710 BWP plywood), damped sliding track hardware, shutter finish (laminate, acrylic, PU, mirror, or framed glass), loft area, and internal organizers. Final pricing is shared privately after site measurement.',
      },
      {
        question: 'Is HDHMR suitable for modular wardrobes in Kalaburagi homes?',
        answer:
          'Yes. High-density HDHMR modular wardrobe builds deliver smooth flat panels ideal for laminate, acrylic, and PU finishes with strong moisture resistance and crisp CNC edge banding. IS 710 BWP marine plywood is also available for high-humidity rooms.',
      },
      {
        question: 'Can you build full floor-to-ceiling wardrobes with separate overhead lofts?',
        answer:
          'Yes. Most Kalaburagi bedroom designs include coordinated ceiling lofts so seasonal clothing, luggage, and bedding stay enclosed in matching finishes.',
      },
      {
        question: 'Do you make custom lockers and saree hanging compartments inside?',
        answer:
          'Yes. Internal layouts are configured around your garments, including adjustable shelf grids, lockable drawers, deep folded-stack bays, and tall hanging zones. Call +91 84312 52002 or message on WhatsApp to book a visit.',
      },
    ],
    relatedSlugs: [
      'modular-kitchens-kalaburagi',
      'home-interiors-kalaburagi',
      'wardrobes-bengaluru',
    ],
    presetInquirySubject: 'Wardrobe Enquiry — Kalaburagi (Gulbarga)',
    whatsappLabel: 'Wardrobes in Kalaburagi',
  },
  {
    slug: 'home-interiors-kalaburagi',
    path: '/home-interiors-kalaburagi/',
    canonical: `${SITE_URL}/home-interiors-kalaburagi/`,
    city: 'kalaburagi',
    cityDisplay: 'Kalaburagi',
    cityBadge: 'Ring Road, Gulbarga Experience Centre',
    service: 'home-interiors',
    serviceLabel: 'Complete Home Interiors',
    title: 'Interior Designers in Gulbarga (Kalaburagi) | Turnkey Homes',
    metaDescription:
      'Turnkey interior contractor & designers in Gulbarga (Kalaburagi). Explore home interior cost factors for modular kitchens, wardrobes & full homes. Book visit.',
    h1: 'Interior Designers in Gulbarga (Kalaburagi)',
    heroKicker: 'Turnkey Interior Contractor · Registered in Kalaburagi',
    heroLead:
      'Partner with trusted interior designers in Gulbarga (Kalaburagi) to unify your modular kitchen, bedroom wardrobes, living room TV console, dining crockery unit, foyer cabinetry, and bathroom vanities under one turnkey interior contractor backed by precision CNC manufacturing.',
    heroImage: '/src/assets/images/project_kalaburagi_villa_living_1797573543207.jpg',
    heroImageAlt: 'Completed villa living room interior by turnkey interior designers in Gulbarga (Kalaburagi)',
    localContextHeading: 'Turnkey Home Interiors & Transparent Cost Planning in Kalaburagi',
    localContextParagraphs: [
      'Building or renovating a full home or commercial space in Kalaburagi (Gulbarga) is smoother when one turnkey interior contractor coordinates design, space planning, kitchens, wardrobes, living walls, crockery units, and vanities. Razvi Interior Kalaburagi (operating under Razvi Consumer Products Private Limited) is registered in Nizampur, serving both residential and commercial interior clients with precision CNC manufacturing.',
      'Visit our home interior showroom and design studio at Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur, Gulbarga to walk through material samples, understand home interior cost factors, and build a clear room-by-room space plan before work begins.',
    ],
    highlightsHeading: 'Whole-Home Spaces We Design & Build',
    highlights: [
      {
        title: 'TV Unit Designs, Pooja Units & Living Walls',
        detail:
          'Custom TV unit designs in Kalaburagi with fluted backings and concealed wiring, dedicated pooja unit designs in Gulbarga, foyer shoe cabinets, and decorative partition panelling.',
      },
      {
        title: 'Modular Kitchens & Dining Crockery Units',
        detail:
          'Factory-made BWP plywood, HDHMR, or SS304 kitchens seamlessly paired with glass-front crockery cabinets and breakfast counters.',
      },
      {
        title: 'All-Bedroom Wardrobes & Dressing Units',
        detail:
          'Matched master, parents, kids, and guest room HDHMR and BWP wardrobes complete with ceiling lofts, study tables, and vanity mirrors.',
      },
      {
        title: 'False Ceiling, Lighting & Bath Vanities',
        detail:
          'Coordinated gypsum false ceiling and profile lighting scope alongside waterproof under-sink bathroom vanities under one residential interior contractor in Kalaburagi.',
      },
    ],
    specsHeading: 'Core Standards Across Your Entire Home',
    specifications: [
      { label: 'Legal Entity', value: 'Razvi Consumer Products Private Limited (CIN: U51909KA2020PTC141310)' },
      { label: 'Carcass Boards', value: 'IS 710 BWP Marine Ply, HDHMR & SS304 (kitchen wet zones)' },
      { label: 'Machining Standard', value: '±0.1 mm CNC cutting & pre-bored hardware joinery' },
      { label: 'Edge Protection', value: '0.8 mm German PUR sealed edges' },
      { label: 'Hardware Selection', value: 'Blum / Hettich soft-close hinges, lift-ups & drawer sliders' },
      { label: 'Estimate Approach', value: 'Base modular rates below ₹1,200/sq.ft · Private final quote after site visit' },
    ],
    processSteps: [
      {
        title: 'Initial Consultation & Plan Sharing',
        detail: 'Bring your house blueprint or upload a PDF/image online to outline room priorities and storage needs.',
      },
      {
        title: 'On-Site Measurement & Sample Review',
        detail: 'Measure every room accurately and finalize core boards, shutter finishes, and hardware at our Ring Road centre.',
      },
      {
        title: 'Factory Production & Clean Handover',
        detail: 'Precision-cut modules are installed room by room for consistent reveals, clean finishes, and reliable daily function.',
      },
    ],
    serviceAreasNote:
      'Complete home interior consultations are hosted at Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur, Kalaburagi (Gulbarga).',
    faq: [
      {
        question: 'Can I hire one residential or commercial interior studio for my Kalaburagi project?',
        answer:
          'Yes. As a space planning company and interior design studio in Kalaburagi (Gulbarga), Razvi Interior × the Millimeter handles both residential homes and commercial interiors—including factory-made modular kitchens, HDHMR/BWP wardrobes, TV unit designs, pooja units, crockery storage, bathroom vanities, and false ceiling work.',
      },
      {
        question: 'How are 2BHK and 3BHK home interior design costs calculated in Gulbarga (Kalaburagi)?',
        answer:
          'Your 2BHK interior design cost in Kalaburagi or 3BHK home interior design cost in Gulbarga depends on total cabinet area, carcass material (IS 710 BWP plywood, HDHMR, or SS304 for kitchens), shutter finish (laminate, acrylic, or PU), hardware selection, and turnkey scope such as false ceilings, TV units, pooja units, crockery cabinets, and vanities. Base modular rates start below ₹1,200/sq.ft, with an itemized quote finalized privately after site measurement.',
      },
      {
        question: 'Do you handle false ceiling, TV unit, and pooja unit design in Gulbarga?',
        answer:
          'Yes. Turnkey projects include gypsum and moisture-resistant cove false ceilings with profile lighting, custom TV wall consoles with concealed wiring, and dedicated pooja unit designs tailored to your floor plan.',
      },
      {
        question: 'Do you serve homeowners across both Kalaburagi and Bengaluru?',
        answer:
          'Yes. With experience centres in both Kalaburagi (Ring Road, Nizampur) and Bengaluru (HSR Layout), our team can coordinate specifications, finishes, and site visits across both cities.',
      },
      {
        question: 'What are the showroom timings and contact details for Kalaburagi?',
        answer:
          'Open Tue – Sun: 10:30 AM – 8:00 PM at Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur, Kalaburagi, Karnataka 585104. Phone: +91 84312 52002 | Email: info@themillimeter.in.',
      },
    ],
    relatedSlugs: [
      'modular-kitchens-kalaburagi',
      'wardrobes-kalaburagi',
      'home-interiors-bengaluru',
    ],
    presetInquirySubject: 'Complete Home Interiors Enquiry — Kalaburagi (Gulbarga)',
    whatsappLabel: 'Complete Home Interiors in Kalaburagi',
  },
];

export const SEO_PAGES_BY_SLUG: Record<string, SeoPageData> = Object.fromEntries(
  SEO_PAGES.map((page) => [page.slug, page])
);

export function normalizePathname(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : `${cleaned}/`;
}

export function getSeoPageByPath(pathname: string): SeoPageData | null {
  const norm = normalizePathname(pathname);
  if (norm === '/') return null;
  return SEO_PAGES.find((page) => page.path === norm) ?? null;
}

export function buildHomeJsonLd(): Record<string, unknown> {
  const blr = VERIFIED_BUSINESS.centres.bengaluru;
  const klb = VERIFIED_BUSINESS.centres.kalaburagi;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'HomeAndConstructionBusiness'],
        '@id': `${SITE_URL}/#organization`,
        name: VERIFIED_BUSINESS.brandName,
        alternateName: VERIFIED_BUSINESS.alternateName,
        legalName: VERIFIED_BUSINESS.legalName,
        slogan: VERIFIED_BUSINESS.tagline,
        url: `${SITE_URL}/`,
        telephone: VERIFIED_BUSINESS.phoneE164,
        email: VERIFIED_BUSINESS.email,
        logo: DEFAULT_LOGO_URL,
        image: DEFAULT_OG_IMAGE,
        priceRange: '₹₹',
        description:
          'Razvi Interior × the Millimeter: factory-made modular kitchens, custom wardrobes, and turnkey residential & commercial interiors in Bengaluru (HSR Layout) and Kalaburagi (Gulbarga), crafted with IS 710 BWP plywood, HDHMR, SS304 steel, and Blum/Hettich/Hafele hardware.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: blr.streetAddress,
          addressLocality: blr.locality,
          addressRegion: blr.region,
          postalCode: blr.postalCode,
          addressCountry: blr.country,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '10:30',
            closes: '20:00',
          },
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: VERIFIED_BUSINESS.phoneE164,
            email: VERIFIED_BUSINESS.email,
            contactType: 'customer service',
            areaServed: ['IN'],
            availableLanguage: ['en', 'kn', 'hi'],
          },
        ],
        areaServed: [
          {
            '@type': 'City',
            name: 'Bengaluru',
            containedInPlace: { '@type': 'State', name: 'Karnataka' },
          },
          {
            '@type': 'City',
            name: 'Kalaburagi',
            alternateName: 'Gulbarga',
            containedInPlace: { '@type': 'State', name: 'Karnataka' },
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Karnataka',
          },
        ],
        department: [{ '@id': blr.schemaId }, { '@id': klb.schemaId }],
      },
      {
        '@type': 'HomeGoodsStore',
        '@id': blr.schemaId,
        name: blr.name,
        url: `${SITE_URL}/`,
        telephone: VERIFIED_BUSINESS.phoneE164,
        email: VERIFIED_BUSINESS.email,
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
        image: blr.image,
        hasMap: blr.mapsUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: blr.streetAddress,
          addressLocality: blr.locality,
          addressRegion: blr.region,
          postalCode: blr.postalCode,
          addressCountry: blr.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: blr.latitude,
          longitude: blr.longitude,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '10:30',
            closes: '20:00',
          },
        ],
      },
      {
        '@type': 'HomeGoodsStore',
        '@id': klb.schemaId,
        name: klb.name,
        url: `${SITE_URL}/`,
        telephone: VERIFIED_BUSINESS.phoneE164,
        email: VERIFIED_BUSINESS.email,
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
        image: klb.image,
        hasMap: klb.mapsUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: klb.streetAddress,
          addressLocality: klb.locality,
          addressRegion: klb.region,
          postalCode: klb.postalCode,
          addressCountry: klb.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: klb.latitude,
          longitude: klb.longitude,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '10:30',
            closes: '20:00',
          },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: VERIFIED_BUSINESS.brandName,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-IN',
      },
    ],
  };
}

export function buildPageJsonLd(page: SeoPageData): Record<string, unknown> {
  const centre = VERIFIED_BUSINESS.centres[page.city];
  const absoluteHeroImage = page.heroImage.startsWith('http')
    ? page.heroImage
    : `${SITE_URL}${page.heroImage}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${page.canonical}#service`,
        name: page.h1,
        serviceType: page.serviceLabel,
        description: page.metaDescription,
        url: page.canonical,
        image: absoluteHeroImage,
        provider: {
          '@type': 'HomeGoodsStore',
          '@id': centre.schemaId,
          name: centre.name,
          url: `${SITE_URL}/`,
          telephone: VERIFIED_BUSINESS.phoneE164,
          email: VERIFIED_BUSINESS.email,
          hasMap: centre.mapsUrl,
          address: {
            '@type': 'PostalAddress',
            streetAddress: centre.streetAddress,
            addressLocality: centre.locality,
            addressRegion: centre.region,
            postalCode: centre.postalCode,
            addressCountry: centre.country,
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: centre.latitude,
            longitude: centre.longitude,
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: [
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
                'Sunday',
              ],
              opens: '10:30',
              closes: '20:00',
            },
          ],
        },
        areaServed: {
          '@type': 'City',
          name: centre.shortCity,
          ...(centre.id === 'kalaburagi' ? { alternateName: 'Gulbarga' } : {}),
          containedInPlace: { '@type': 'State', name: 'Karnataka' },
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${page.canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: page.h1,
            item: page.canonical,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${page.canonical}#faq`,
        mainEntity: page.faq.map((entry) => ({
          '@type': 'Question',
          name: entry.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: entry.answer,
          },
        })),
      },
    ],
  };
}
