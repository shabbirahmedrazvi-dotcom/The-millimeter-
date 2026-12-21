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
    'Explore custom modular kitchens, wardrobes and complete home interiors by The Millimeter. Visit our Bengaluru or Kalaburagi experience centres for a design consultation.',
  robots: 'index, follow, max-image-preview:large',
  ogImage: DEFAULT_OG_IMAGE,
  ogImageAlt: 'Modern modular island kitchen built with precision CNC joinery by The Millimeter',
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
    title: 'Modular Kitchens in Bengaluru | The Millimeter & Razvi Interior',
    metaDescription:
      'Custom CNC modular kitchens in Bengaluru built with IS 710 BWP plywood, HDHMR, SS304 hardware, and PUR edge banding. Visit our HSR Layout experience centre.',
    h1: 'Modular Kitchens in Bengaluru',
    heroKicker: 'HSR Layout Studio & Factory-Finished Cabinetry',
    heroLead:
      'Plan a straight, parallel, L-shaped, U-shaped, or island modular kitchen engineered to ±0.1 mm CNC accuracy for Bengaluru apartments and independent homes. Inspect live shutters, hinge motion, and finish samples at our HSR Layout experience centre.',
    heroImage: '/src/assets/images/project_hsr_kitchen_sample_1797573543367.jpg',
    heroImageAlt: 'Modular kitchen installation with handleless shutters and warm lighting in HSR Layout, Bengaluru',
    localContextHeading: 'Engineered for Everyday Bengaluru Cooking & Compact Utility Layouts',
    localContextParagraphs: [
      'Kitchen footprints in Bengaluru apartments demand thoughtful zoning between wet sinks, tall pantry storage, built-in ovens, and heavy-duty cookware drawers. Rather than relying on rough site carpentry, The Millimeter cuts, pre-bores, and PUR edge-bands every kitchen panel on CNC machinery so carcasses stay square and moisture-sealed around sinks and dishwashers.',
      'Visit our experience centre at 27, Cross 15 Main, ITI Layout, 7th Sector, HSR Layout to compare IS 710 BWP marine ply, HDHMR, and SS304 stainless steel kitchen bodies alongside PU, acrylic, MDF, and marine-ply shutter swatches.',
    ],
    highlightsHeading: 'Kitchen Configurations Available in Bengaluru',
    highlights: [
      {
        title: 'L-Shaped & Parallel Kitchens',
        detail:
          'Balanced work-triangle layouts designed for 2BHK and 3BHK apartments with separate prep, cooking, and wet sink zones plus dedicated utility access.',
      },
      {
        title: 'U-Shaped, G-Shaped & Island Kitchens',
        detail:
          'Expanded storage runs with peninsula breakfast counters, tall appliance towers, and deep pot-and-pan drawers for villas and open-plan living rooms.',
      },
      {
        title: 'SS304 Steel & Waterproof Sink Bases',
        detail:
          'Moisture-resistant carcass options including IS 710 BWP marine ply and powder-coated SS304 frameworks suited for humid kitchen environments.',
      },
      {
        title: 'Ergonomic Internal Accessories',
        detail:
          'Cooking kits, thali and dish baskets, bottle pull-outs, waste bins, D-tray corner carousels, cargoman larders, chimney top units, and water purifier cabinets.',
      },
    ],
    specsHeading: 'Factory Specifications & Finish Options',
    specifications: [
      { label: 'Core Carcass Options', value: '18 mm IS 710 BWP Marine Ply, HDHMR, or SS304 Steel' },
      { label: 'Machining Tolerance', value: '±0.1 mm CNC cutting & pre-bored hardware alignment' },
      { label: 'Edge Sealing', value: '0.8 mm German PUR hot-melt edge banding' },
      { label: 'Shutter Finishes', value: 'High-gloss acrylic, PU matte/gloss, MDF & marine ply palettes' },
      { label: 'Hardware Systems', value: 'Blum / Hettich soft-close hinges, lift-ups & tandem drawer sliders' },
      { label: 'Indicative Pricing', value: 'Starting below ₹1,200/sq.ft · Final quote shared after site measurement' },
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
        detail: 'Panels arrive pre-drilled and edge-sealed for quiet, dust-minimized installation and hardware calibration.',
      },
    ],
    serviceAreasNote:
      'Consultations and site measurements are coordinated from our HSR Layout, Bengaluru experience centre (7th Sector, ITI Layout).',
    faq: [
      {
        question: 'Can I compare plywood, HDHMR, and SS304 kitchen options in person in Bengaluru?',
        answer:
          'Yes. At our HSR Layout experience centre (27, Cross 15 Main, ITI Layout, 7th Sector), you can inspect carcass core sections, PU/acrylic/marine-ply shutter swatches, and soft-close hinge and drawer mechanisms before finalizing your layout.',
      },
      {
        question: 'Which modular kitchen layouts work best for Bengaluru apartments?',
        answer:
          'Compact apartments typically perform best with parallel or L-shaped kitchens because they maximize counter depth and preserve clear movement to the utility balcony. Larger open-plan homes often accommodate U-shaped or island configurations.',
      },
      {
        question: 'How is the final cost of a modular kitchen calculated?',
        answer:
          'Indicative base module pricing starts below ₹1,200/sq.ft. Your final itemized quote depends on exact wall measurements, carcass grade (BWP, HDHMR, or SS304), shutter finish, and internal basket or corner accessories, and is finalized privately after site measurement.',
      },
      {
        question: 'How can I request a modular kitchen estimate from The Millimeter?',
        answer:
          'Call +91 84312 52002, email info@themillimeter.in, share your floor plan on WhatsApp, or book a site measurement directly through the enquiry form on this page.',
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
    title: 'Custom Wardrobes in Bengaluru | The Millimeter & Razvi Interior',
    metaDescription:
      'Sliding, hinged, and walk-in wardrobes in Bengaluru crafted on CNC machines with pre-bored soft-close hardware and custom interiors. Visit HSR Layout studio.',
    h1: 'Custom Wardrobes in Bengaluru',
    heroKicker: 'Floor-to-Ceiling Storage with Precision Joinery',
    heroLead:
      'Maximize bedroom wall height with factory-built sliding, hinged, glass-profile, and walk-in wardrobes engineered by The Millimeter. Every shelf pin, hinge cup, and drawer slide is CNC pre-bored for crisp shutter gaps and long-term alignment.',
    heroImage: '/src/assets/images/wardrobe_walkin_system_1797566558834.jpg',
    heroImageAlt: 'Custom floor-to-ceiling walk-in wardrobe system with internal drawers and hanging zones',
    localContextHeading: 'Smart Bedroom Storage Tailored to Bengaluru Homes',
    localContextParagraphs: [
      'Modern bedrooms require generous hanging space, deep folded-linen shelves, loft storage, and clutter-free dressing nooks without blocking walkway clearances. Our CNC-fabricated wardrobe systems make full use of ceiling height with straight shutter reveals and smooth door travel.',
      'Whether you need sleek sliding wardrobes for compact guest rooms or bronze-tinted glass walk-in closets for master suites, you can inspect core boards, sliding tracks, and shutter finishes firsthand at our HSR Layout experience centre.',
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
      'Wardrobe design discussions and hardware demos are hosted at our HSR Layout, Bengaluru experience centre.',
    faq: [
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
        question: 'How do I book a wardrobe site measurement in Bengaluru?',
        answer:
          'Click Book Site Visit, message our team via WhatsApp with your room dimensions, or call +91 84312 52002.',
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
    title: 'Complete Home Interiors in Bengaluru | The Millimeter & Razvi Interior',
    metaDescription:
      'End-to-end home interiors in Bengaluru combining Razvi Interior turnkey execution with The Millimeter CNC kitchens, wardrobes, TV units, and vanities.',
    h1: 'Complete Home Interiors in Bengaluru',
    heroKicker: 'Turnkey Design + Precision CNC Manufacturing Under One Roof',
    heroLead:
      'Unify your modular kitchen, bedroom wardrobes, living TV media wall, crockery unit, foyer storage, and bathroom vanities with one coordinated design and factory team. Razvi Interior × the Millimeter pairs on-site project management with factory-finished joinery.',
    heroImage: '/src/assets/images/living_tv_console_1797566557790.jpg',
    heroImageAlt: 'Complete living room interior with custom TV console wall panel and warm ambient lighting',
    localContextHeading: 'Coordinated Whole-Home Execution for Bengaluru Apartments & Villas',
    localContextParagraphs: [
      'When multiple local contractors handle kitchens, wardrobes, TV panels, and false ceilings separately, finishes clash and timelines slip. Our dual-brand model keeps design intent, electrical coordination, material palettes, and CNC cabinet production connected from first sketch to handover.',
      'Meet our team at our HSR Layout experience centre to review full-home layouts, inspect physical material boards, compare waterproof core options, and plan room-by-room priorities around your budget and move-in schedule.',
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
        title: 'Living Room Media Walls & Crockery Units',
        detail:
          'Fluted TV backings, floating consoles with concealed wire routing, foyer shoe benches, and glass-front dining crockery units.',
      },
      {
        title: 'Waterproof Bath Vanities & Finish Coordination',
        detail:
          'Moisture-sealed under-sink vanities paired with unified hardware tones, colour schemes, and site-level installation scheduling.',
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
      'Complete home interior consultations are managed from our HSR Layout experience centre in Bengaluru.',
    faq: [
      {
        question: 'Can I upload my builder floor plan before visiting the Bengaluru showroom?',
        answer:
          'Yes. You can upload a PDF, PNG, JPG, SVG, DWG, or DXF floor plan directly on this website or share it via WhatsApp at +91 84312 52002 so our team can prepare room discussions in advance.',
      },
      {
        question: 'What rooms are included in a complete home interior project?',
        answer:
          'Typical whole-home packages cover the modular kitchen, utility cabinets, bedroom wardrobes with lofts, study/dresser modules, living TV console and wall panelling, foyer storage, dining crockery unit, and waterproof bathroom vanities.',
      },
      {
        question: 'Why combine Razvi Interior with The Millimeter CNC factory?',
        answer:
          'Razvi Interior handles turnkey design coordination, room layout planning, and site execution, while The Millimeter produces pre-bored, PUR edge-banded cabinetry to ±0.1 mm tolerances—avoiding inconsistent on-site manual cutting.',
      },
      {
        question: 'Where is the Bengaluru experience centre located?',
        answer:
          '27, Cross 15 Main, ITI Layout, 7th Sector, HSR Layout, Bengaluru, Karnataka 560068. Open Tue – Sun: 10:30 AM – 8:00 PM.',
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
    title: 'Modular Kitchens in Kalaburagi (Gulbarga) | The Millimeter',
    metaDescription:
      'Factory-finished modular kitchens in Kalaburagi (Gulbarga) with IS 710 BWP ply, SS304 options, PUR edge banding, and soft-close hardware. Visit Ring Road studio.',
    h1: 'Modular Kitchens in Kalaburagi (Gulbarga)',
    heroKicker: 'Ring Road, Nizampur Experience Centre',
    heroLead:
      'Upgrade independent houses, duplex homes, and new apartments in Kalaburagi (Gulbarga) with CNC-precision modular kitchens built for heavy daily cooking, generous dry-storage pantries, and durable moisture protection around wet zones.',
    heroImage: '/src/assets/images/cnc_modular_factory_1797566557566.jpg',
    heroImageAlt: 'Precision CNC modular kitchen manufacturing line delivering pre-bored panels',
    localContextHeading: 'Built for Heavy-Duty Family Kitchens in Kalaburagi (Gulbarga)',
    localContextParagraphs: [
      'Homes across Kalaburagi (Gulbarga) often prioritize spacious platforms, tall grocery pantries, stainless-steel thali and utensil baskets, and rugged shutters that withstand heat, oil, and routine wiping. Our factory-finished kitchens combine engineered moisture-resistant cores with clean PUR edge sealing.',
      'Visit our experience centre at Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur, Kalaburagi to inspect kitchen layouts, pre-fabricated shutter options, SS304 steel frameworks, and soft-close fittings in person.',
    ],
    highlightsHeading: 'Modular Kitchen Options for Kalaburagi Homes',
    highlights: [
      {
        title: 'Pre-Fabricated & Full Modular Kitchens',
        detail:
          'Smart storage fitted either around existing granite platforms with shutters and trolleys, or as complete floor-standing modular carcasses.',
      },
      {
        title: 'SS304 Steel Body Kitchens',
        detail:
          'Powder-coated SS304 stainless steel frameworks engineered to resist water, oil exposure, dampness, and pests in busy kitchens.',
      },
      {
        title: 'Dedicated Family Storage Kits',
        detail:
          'Thali kits, deep utensil drawers, grocery pull-outs, spice racks, corner organisers, D-tray carousels, and tall multipurpose pantries.',
      },
      {
        title: 'Multiple Shutter Colour Palettes',
        detail:
          'Choose across PU matte/gloss, MDF woodgrain, acrylic, and marine-ply shutter finishes from the Razvi Interior Kitchens catalogue.',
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
        question: 'Can you upgrade an existing granite-platform kitchen in Kalaburagi?',
        answer:
          'Yes. Alongside full carcass modular kitchens, we offer pre-fabricated shutter and trolley systems engineered to fit cleanly beneath your existing built-in kitchen platform.',
      },
      {
        question: 'Are SS304 stainless steel kitchens available in Gulbarga?',
        answer:
          'Yes. Our catalogue includes powder-coated SS304 steel frameworks designed for moisture protection, pest resistance, and durable long-term cooking use.',
      },
      {
        question: 'Where can I inspect kitchen samples in Kalaburagi?',
        answer:
          'Visit us at Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur, Kalaburagi, Karnataka 585104. Hours are Tue – Sun: 10:30 AM – 8:00 PM.',
      },
      {
        question: 'How can I get a price estimate for my kitchen size?',
        answer:
          'Base modular kitchen pricing starts below ₹1,200/sq.ft. Share your kitchen dimensions on WhatsApp, submit the enquiry form on this page, or call +91 84312 52002 for a site measurement.',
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
    title: 'Custom Wardrobes in Kalaburagi (Gulbarga) | The Millimeter',
    metaDescription:
      'Custom sliding, hinged, and loft wardrobes in Kalaburagi (Gulbarga) crafted with CNC precision, BWP ply or HDHMR cores, and soft-close fittings. Call today.',
    h1: 'Custom Wardrobes in Kalaburagi (Gulbarga)',
    heroKicker: 'Ring Road Studio & Precision Bedroom Storage',
    heroLead:
      'Design spacious floor-to-ceiling wardrobes engineered for Kalaburagi (Gulbarga) bedrooms, duplexes, and villas. From sliding track shutters to classic hinged lofts and glass-door closets, every unit is factory-machined for tight alignment and smooth daily use.',
    heroImage: '/src/assets/images/project_glass_wardrobe_sample_1797573543404.jpg',
    heroImageAlt: 'Custom bedroom wardrobe with tinted glass shutters and organised internal shelving',
    localContextHeading: 'Durable High-Volume Wardrobes for Kalaburagi Homes',
    localContextParagraphs: [
      'Independent homes and multi-generation residences in Kalaburagi typically demand larger storage depths, overhead lofts for heavy seasonal items, and dedicated saree/long-garment hanging sections. Factory-cut panels prevent uneven shutter gaps and warping over dry-to-humid seasonal swings.',
      'Drop by our Ring Road, Nizampur showroom to test soft-close hinges, sliding channels, handle profiles, and laminate, acrylic, PU, or framed glass shutter finishes.',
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
        question: 'Can you build full floor-to-ceiling wardrobes with separate overhead lofts?',
        answer:
          'Yes. Most Kalaburagi bedroom designs include coordinated ceiling lofts so seasonal clothing, luggage, and bedding stay enclosed in matching finishes.',
      },
      {
        question: 'What finishes are recommended for easy dust maintenance?',
        answer:
          'Smooth matte/gloss PU, laminate, acrylic, and aluminium-framed glass shutters wipe clean effortlessly with a soft dry or slightly damp cloth.',
      },
      {
        question: 'Do you make custom lockers and saree hanging compartments inside?',
        answer:
          'Yes. Internal layouts are configured around your garments, including adjustable shelf grids, lockable drawers, deep folded-stack bays, and tall hanging zones.',
      },
      {
        question: 'How do I schedule a measurement visit in Kalaburagi (Gulbarga)?',
        answer:
          'Submit the consultation form on this page, message us via WhatsApp, or call +91 84312 52002.',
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
    title: 'Complete Home Interiors in Kalaburagi (Gulbarga) | The Millimeter',
    metaDescription:
      'Turnkey home interiors in Kalaburagi (Gulbarga) covering modular kitchens, wardrobes, TV walls, crockery units, and bath vanities. Visit Ring Road centre.',
    h1: 'Complete Home Interiors in Kalaburagi (Gulbarga)',
    heroKicker: 'Razvi Interior × the Millimeter — Registered in Kalaburagi',
    heroLead:
      'Bring together your modular kitchen, bedroom wardrobes, living room TV console, dining crockery unit, foyer cabinetry, and bathroom vanities under one coordinated plan. Explore turnkey execution backed by precision CNC cabinetry from our Kalaburagi experience centre.',
    heroImage: '/src/assets/images/project_kalaburagi_villa_living_1797573543207.jpg',
    heroImageAlt: 'Completed villa living room interior with precision wood panelling and media unit in Kalaburagi',
    localContextHeading: 'Unified Design & Factory Craftsmanship Across Every Room',
    localContextParagraphs: [
      'Building or renovating a full home in Kalaburagi (Gulbarga) is smoother when one responsible team coordinates kitchens, wardrobes, living walls, crockery units, and vanities. Razvi Consumer Products Private Limited (operating Razvi Interior × the Millimeter) is registered in Nizampur, Kalaburagi, serving families with both design consultation and CNC-engineered modular units.',
      'Visit our experience centre at Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur to walk through material samples, view recent finished project photos and videos, and build a clear room-by-room plan before work begins.',
    ],
    highlightsHeading: 'Whole-Home Spaces We Design & Build',
    highlights: [
      {
        title: 'Living Room Media Walls & Foyer Units',
        detail:
          'Custom TV back panels, floating low consoles with concealed wiring, entry shoe cabinets, and decorative partition panelling.',
      },
      {
        title: 'Modular Kitchens & Dining Crockery Units',
        detail:
          'Heavy-duty BWP, HDHMR, or SS304 kitchens seamlessly paired with glass-front crockery cabinets and breakfast counters.',
      },
      {
        title: 'All-Bedroom Wardrobes & Dressing Units',
        detail:
          'Matched master, parents, kids, and guest room storage complete with ceiling lofts, study tables, and vanity mirrors.',
      },
      {
        title: 'Waterproof Bathroom Vanities',
        detail:
          'Compact fluted and moisture-sealed under-sink cabinets designed to maximize bathroom storage cleanly.',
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
        question: 'Can I book one team for my entire Kalaburagi house or duplex interior?',
        answer:
          'Yes. Razvi Interior × the Millimeter handles coordinated planning and factory-made modular cabinetry for kitchens, wardrobes, TV walls, crockery units, foyer storage, and bathroom vanities.',
      },
      {
        question: 'Can we view real project samples before deciding?',
        answer:
          'Yes. You can browse our recent project photos and video walkthroughs directly on the website and inspect live physical material swatches at our Ring Road, Nizampur experience centre.',
      },
      {
        question: 'Do you also serve customers with homes in both Kalaburagi and Bengaluru?',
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
        '@type': 'Organization',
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
        description:
          'Precision CNC modular kitchens, custom wardrobes, and complete home interiors serving Bengaluru and Kalaburagi (Gulbarga), Karnataka, India.',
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
