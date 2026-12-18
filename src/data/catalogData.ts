export type LanguageCode = 'en' | 'kn' | 'hi';
export type BrandFilter = 'all' | 'Razvi Interior' | 'the Millimeter';
export type CategoryId =
  | 'all'
  | 'Kitchens'
  | 'Wardrobes'
  | 'Living & Media'
  | 'Vanities'
  | 'CNC Panels & Hardware';

export interface FinishSwatch {
  name: string;
  hex: string;
  surface: string;
}

export interface UploadedFloorPlan {
  name: string;
  sizeLabel: string;
  mimeType: string;
  isImage: boolean;
  previewUrl: string | null;
  thumbDataUrl?: string;
}

export interface CatalogItem {
  id: string;
  brand: 'Razvi Interior' | 'the Millimeter';
  category: Exclude<CategoryId, 'all'>;
  name: string;
  coreMaterial: string;
  hardware: string;
  tolerance: string;
  edgeBanding: string;
  leadTimeDays: number;
  ratePerSqFt: number;
  defaultAreaSqFt: number;
  image?: string;
  diagramType?: 'cnc-fluted' | 'bwp-carcass';
  summary: string;
  specs: {
    carcass: string;
    shutter: string;
    fitting: string;
    warranty: string;
  };
  finishes: FinishSwatch[];
}

export interface DrawerSection {
  id: string;
  title: string;
  links: {
    label: string;
    desc: string;
    category?: CategoryId;
    targetId?: string;
    action?: 'compare-materials' | 'vr-tour' | 'estimate-drawer' | 'site-visit';
  }[];
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'Kitchens', label: 'Kitchens' },
  { id: 'Wardrobes', label: 'Wardrobes' },
  { id: 'Living & Media', label: 'Living & Media' },
  { id: 'Vanities', label: 'Vanities' },
  { id: 'CNC Panels & Hardware', label: 'CNC Panels & Core' },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'mm-atelier-kitchen',
    brand: 'the Millimeter',
    category: 'Kitchens',
    name: 'Monolith Island Modular Kitchen',
    coreMaterial: 'IS 710 BWP Marine Ply',
    hardware: 'Blum Legrabox & Aventos HK',
    tolerance: '±0.1 mm',
    edgeBanding: '0.8 mm German PUR',
    leadTimeDays: 42,
    ratePerSqFt: 1180,
    defaultAreaSqFt: 165,
    image: '/src/assets/images/hero_modular_kitchen_1797566557472.jpg',
    summary:
      'CNC-nested carcass built with boiling waterproof IS 710 marine ply, zero-joint PUR edge sealing, and fluted bronze-tinted tall pantry modules.',
    specs: {
      carcass: '18 mm Century / Greenply IS 710 BWP Marine Plywood',
      shutter: 'Anti-fingerprint Matte Cashmere Acrylic & Smoked Walnut Veneer',
      fitting: 'Blum Legrabox Pure Matte drawers with 70 kg dynamic load runners',
      warranty: '10-year structural factory warranty + 5-year hardware support',
    },
    finishes: [
      { name: 'Cashmere & Walnut', hex: '#D8CBB8', surface: 'Matte Acrylic' },
      { name: 'Obsidian Slate', hex: '#2B2A28', surface: 'Nano-Matte PET' },
      { name: 'Warm Clay', hex: '#A9927D', surface: 'PU Lacquer' },
    ],
  },
  {
    id: 'ri-walkin-wardrobe',
    brand: 'Razvi Interior',
    category: 'Wardrobes',
    name: 'Architectural Glass Walk-In Suite',
    coreMaterial: '18 mm HDHMR Pro',
    hardware: 'Hettich Sensys Soft-Close',
    tolerance: '±0.15 mm',
    edgeBanding: '1.0 mm Laser PUR',
    leadTimeDays: 38,
    ratePerSqFt: 1150,
    defaultAreaSqFt: 140,
    image: '/src/assets/images/wardrobe_walkin_system_1797566558834.jpg',
    summary:
      'Floor-to-ceiling anodized bronze aluminum glass doors enclosing warm oak organizers, leather watch trays, and 3000K recessed shelf lighting.',
    specs: {
      carcass: '18 mm High-Density Moisture Resistant (HDHMR) engineered board',
      shutter: '22 mm Brushed Bronze anodized profile with 5 mm toughened smoked glass',
      fitting: 'Hettich Sensys concealed hinges with integrated motion LED profiles',
      warranty: '10-year structural warranty & anodized frame stability guarantee',
    },
    finishes: [
      { name: 'Smoked Oak & Bronze', hex: '#4B3A2C', surface: 'Natural Veneer' },
      { name: 'Ash Linen', hex: '#C7BFB3', surface: 'Textured Melamine' },
      { name: 'Graphite Glass', hex: '#343638', surface: 'Tinted Glass' },
    ],
  },
  {
    id: 'ri-travertine-media',
    brand: 'Razvi Interior',
    category: 'Living & Media',
    name: 'Travertine & Fluted Oak Media Wall',
    coreMaterial: 'BWP Ply + Solid Flutes',
    hardware: 'Hafele Concealed Wall Brackets',
    tolerance: '±0.2 mm',
    edgeBanding: 'Seamless Mitered Joint',
    leadTimeDays: 30,
    ratePerSqFt: 1100,
    defaultAreaSqFt: 110,
    image: '/src/assets/images/living_tv_console_1797566557790.jpg',
    summary:
      'Cantilevered charcoal lacquer console anchored against honed travertine cladding and CNC-milled vertical oak acoustic slats.',
    specs: {
      carcass: '18 mm IS 710 Marine Ply suspended structural chassis',
      shutter: '45-degree mitered matte charcoal PU lacquer with push-to-open latches',
      fitting: 'Hafele heavy-duty concealed wall-mount brackets rated to 140 kg',
      warranty: '10-year craftsmanship & finish durability coverage',
    },
    finishes: [
      { name: 'Charcoal & White Oak', hex: '#232220', surface: 'Matte PU + Veneer' },
      { name: 'Sandstone & Teak', hex: '#B9A68E', surface: 'Satin Lacquer' },
      { name: 'Espresso Slate', hex: '#3A312B', surface: 'Open-Grain Veneer' },
    ],
  },
  {
    id: 'ri-fluted-vanity',
    brand: 'Razvi Interior',
    category: 'Vanities',
    name: 'Floating Fluted Teak Bath Vanity',
    coreMaterial: 'IS 710 Waterproof Ply',
    hardware: 'Blum Tip-On Blumotion',
    tolerance: '±0.1 mm',
    edgeBanding: 'Moisture-Sealed PUR',
    leadTimeDays: 25,
    ratePerSqFt: 1190,
    defaultAreaSqFt: 36,
    image: '/src/assets/images/vanity_fluted_bath_1797566558374.jpg',
    summary:
      'Humidity-proof bathroom suite crafted with CNC-fluted teak fronts, concealed siphon cutouts, and monolithic stone countertop readiness.',
    specs: {
      carcass: '18 mm IS 710 BWP Marine Ply with dual-coat marine polyurethane seal',
      shutter: 'CNC-routed 14 mm vertical fluted Burma teak veneer fronts',
      fitting: 'Blum Tip-On Blumotion moisture-resistant stainless drawer slides',
      warranty: '10-year wet-zone delamination & swelling protection',
    },
    finishes: [
      { name: 'Natural Burma Teak', hex: '#7C5333', surface: 'Matte Marine Seal' },
      { name: 'Bleached Ash', hex: '#D3C7B6', surface: 'Waterproof PU' },
      { name: 'Deep Umber', hex: '#3E2C22', surface: 'Satin Seal' },
    ],
  },
  {
    id: 'mm-cnc-fluted-panel',
    brand: 'the Millimeter',
    category: 'CNC Panels & Hardware',
    name: '5-Axis CNC Fluted & Parametric Shutters',
    coreMaterial: '18 mm / 25 mm HDHMR',
    hardware: 'Zero-Gap Hinge Boring (35 mm)',
    tolerance: '±0.05 mm',
    edgeBanding: '2.0 mm ABS / PUR Sealed',
    leadTimeDays: 18,
    ratePerSqFt: 950,
    defaultAreaSqFt: 120,
    diagramType: 'cnc-fluted',
    summary:
      'Factory-machined custom architectural wall panels and cabinet fronts with continuous grain matching and pre-bored Blum/Hettich cup pockets.',
    specs: {
      carcass: 'High-density green-core HDHMR (850 kg/m³) calibrated to 18.0 mm',
      shutter: 'Custom CNC parametric waves, micro-flutes, or recessed J-profile pulls',
      fitting: 'Factory-bored 35 mm cup hinge pockets and 32 mm system line holes',
      warranty: 'Precision dimensional guarantee on every panel batch',
    },
    finishes: [
      { name: 'Raw Paint-Grade HDHMR', hex: '#C8C5BD', surface: 'CNC Calibrated' },
      { name: 'Satin Cashmere PU', hex: '#E4DCD1', surface: 'Factory Sprayed' },
      { name: 'Charcoal Anthracite', hex: '#2D2C2A', surface: 'Matte Lacquer' },
    ],
  },
  {
    id: 'mm-bwp-carcass',
    brand: 'the Millimeter',
    category: 'CNC Panels & Hardware',
    name: 'BWP 710 Precision Carcass & Blum Kit',
    coreMaterial: 'IS 710 Boiling Waterproof Ply',
    hardware: 'Blum / Hettich Pre-Installed',
    tolerance: '±0.1 mm',
    edgeBanding: 'All-4-Side PUR Sealed',
    leadTimeDays: 21,
    ratePerSqFt: 1050,
    defaultAreaSqFt: 150,
    diagramType: 'bwp-carcass',
    summary:
      'Trade-ready modular kitchen and wardrobe boxes built on German CNC lines with minifix dowel joints and 4-edge hot-melt PUR waterproofing.',
    specs: {
      carcass: '18 mm IS 710 BWP calibrated core with 1.0 mm interior frost-white laminate',
      shutter: 'Compatible with Acrylic, PU, Laminate, Veneer, or Aluminum Glass doors',
      fitting: 'Pre-fitted Hafele Minifix cam locks & 8 mm fluted hardwood dowels',
      warranty: '10-year factory structural bond and edge-seal warranty',
    },
    finishes: [
      { name: 'Frost White Interior', hex: '#F3F2EE', surface: '1.0 mm Laminate' },
      { name: 'Warm Linen Weave', hex: '#DDD7CC', surface: 'Textured HPL' },
      { name: 'Anthracite Linen', hex: '#43413E', surface: 'Matte HPL' },
    ],
  },
];

export const DRAWER_SECTIONS: DrawerSection[] = [
  {
    id: 'whole-house',
    title: 'Rooms & Custom Furniture',
    links: [
      {
        label: 'Modular Kitchens',
        desc: 'Waterproof marine ply kitchens & islands (below ₹1,200/sq.ft)',
        category: 'Kitchens',
      },
      {
        label: 'Kitchens Catalogue (17 Pages)',
        desc: 'Layouts, SS 304 steel, kits, handles & 58 shutter shades',
        targetId: 'kitchen-catalogue',
      },
      {
        label: 'Wardrobes & Dressers',
        desc: 'Sliding & walk-in cupboards with soft-close hinges',
        category: 'Wardrobes',
      },
      {
        label: 'TV Units & Living Walls',
        desc: 'Wall consoles, fluted wood slats & display shelves',
        category: 'Living & Media',
      },
      {
        label: 'Bathroom Vanities',
        desc: 'Moisture-sealed sink cabinets built for wet zones',
        category: 'Vanities',
      },
    ],
  },
  {
    id: 'cnc-factory',
    title: 'Factory Quality & Materials',
    links: [
      {
        label: 'Factory Cabinets & Grooved Shutters',
        desc: 'Machine-cut boxes & fluted panels with zero-gap edges',
        category: 'CNC Panels & Hardware',
      },
      {
        label: 'Compare Plywood vs. HDHMR vs. Particle Board',
        desc: 'See water resistance, screw grip & 10-year warranty side by side',
        action: 'compare-materials',
      },
      {
        label: 'How We Make & Install in 45 Days',
        desc: 'Laser room measurement, factory cutting & clean home fitting',
        targetId: 'factory-standards',
      },
      {
        label: '2026 Price & Material Guide',
        desc: 'Download full specs & starting rates below ₹1,200/sq.ft',
        targetId: 'catalog-brochure',
      },
    ],
  },
  {
    id: 'samples-reviews',
    title: 'Recent Project Samples & Reviews',
    links: [
      {
        label: 'Recent Project Videos & Photos',
        desc: 'Watch completed kitchen, wardrobe & living room walkthroughs',
        targetId: 'project-samples',
      },
      {
        label: 'Google Map Reviews (Bangalore & Gulbarga)',
        desc: 'Read verified client ratings & Google Business Profile feedback',
        targetId: 'google-reviews',
      },
      {
        label: 'Completed Homes & 45-Day Timeline',
        desc: 'See finished residences and week-by-week delivery milestones',
        targetId: 'case-studies',
      },
    ],
  },
  {
    id: 'catalog-guides',
    title: 'Design Tools & Showrooms',
    links: [
      {
        label: 'Draw Your Room Plan (2D & 3D)',
        desc: 'Upload your floor plan, drag cabinets & preview in 3D',
        targetId: 'room-planner',
      },
      {
        label: '360° Virtual Showroom Tour',
        desc: 'Walk around realistic kitchens & wardrobes in 3D',
        action: 'vr-tour',
      },
      {
        label: 'Visit Bangalore or Gulbarga Showroom',
        desc: 'See live boards & finishes Tue–Sun, 10:30 AM – 8:00 PM',
        targetId: 'location-card',
      },
      {
        label: 'Get a Free Home Visit & Quote',
        desc: 'Final pricing is discussed privately after we measure your home',
        targetId: 'contact-us',
      },
    ],
  },
];

export const COPY_BY_LANG: Record<
  LanguageCode,
  {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    primaryCta: string;
    secondaryCta: string;
    catalogHeading: string;
    catalogSubheading: string;
    factoryHeading: string;
    brochureHeading: string;
    showroomHeading: string;
    contactHeading: string;
  }
> = {
  en: {
    heroKicker: 'Bespoke Design Studio · German CNC Modular Factory',
    heroTitle: 'Whole-House Customization Built to 0.1 mm Tolerance',
    heroSubtitle:
      'Razvi Interior brings architectural spatial design together with the Millimeter automated CNC manufacturing floor—delivering IS 710 BWP marine-ply kitchens, walk-in wardrobes, and turnkey interiors in 45 days.',
    primaryCta: 'Schedule Site Measurement',
    secondaryCta: 'Explore Modular Systems',
    catalogHeading: 'Modular Systems & Architectural Millwork',
    catalogSubheading:
      'Indicative starting rates below ₹1,200/sq.ft. Select a system to review specs and finishes — final project pricing is finalized privately after our site visit and discussion.',
    factoryHeading: 'Precision CNC Manufacturing Workflow',
    brochureHeading: '2026 Whole-House & CNC Specification Catalog',
    showroomHeading: 'Experience Center & CNC Factory Floor',
    contactHeading: 'Request a Factory BOQ or Site Visit',
  },
  kn: {
    heroKicker: 'ಬೆಸ್ಪೋಕ್ ಡಿಸೈನ್ ಸ್ಟುಡಿಯೋ · ಜರ್ಮನ್ CNC ಮಾಡ್ಯುಲರ್ ಫ್ಯಾಕ್ಟರಿ',
    heroTitle: '0.1 ಮಿಮೀ ನಿಖರತೆಯಲ್ಲಿ ಸಂಪೂರ್ಣ ಮನೆ ಕಸ್ಟಮೈಸೇಶನ್',
    heroSubtitle:
      'ರಜ್ವಿ ಇಂಟೀರಿಯರ್ ಮತ್ತು ದಿ ಮಿಲಿಮೀಟರ್ CNC ಕಾರ್ಖಾನೆಯು IS 710 BWP ಮೆರೈನ್ ಪ್ಲೈ ಕಿಚನ್, ವಾರ್ಡ್‌ರೋಬ್ ಮತ್ತು ಟರ್ನ್‌ಕೀ ಒಳಾಂಗಣವನ್ನು 45 ದಿನಗಳಲ್ಲಿ ತಲುಪಿಸುತ್ತದೆ.',
    primaryCta: 'ಸೈಟ್ ಮಾಪನ ಬುಕ್ ಮಾಡಿ',
    secondaryCta: 'ಮಾಡ್ಯುಲರ್ ಸಿಸ್ಟಮ್‌ಗಳನ್ನು ನೋಡಿ',
    catalogHeading: 'ಮಾಡ್ಯುಲರ್ ಸಿಸ್ಟಮ್‌ಗಳು ಮತ್ತು ಮಿಲ್‌ವರ್ಕ್',
    catalogSubheading:
      'ಸಾಮಗ್ರಿ ವಿವರಗಳು, ಫಿನಿಶ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಲು ಮತ್ತು ತಕ್ಷಣದ ಫ್ಯಾಕ್ಟರಿ ಅಂದಾಜನ್ನು ಪಡೆಯಲು ಸಿಸ್ಟಮ್ ಆಯ್ಕೆಮಾಡಿ.',
    factoryHeading: 'ನಿಖರ CNC ಉತ್ಪಾದನಾ ಹಂತಗಳು',
    brochureHeading: '2026 ಹೋಲ್-ಹೌಸ್ & CNC ಸ್ಪೆಸಿಫಿಕೇಶನ್ ಕ್ಯಾಟಲಾಗ್',
    showroomHeading: 'ಎಕ್ಸ್‌ಪೀರಿಯನ್ಸ್ ಸೆಂಟರ್ ಮತ್ತು CNC ಕಾರ್ಖಾನೆ',
    contactHeading: 'ಫ್ಯಾಕ್ಟರಿ BOQ ಅಥವಾ ಸೈಟ್ ಭೇಟಿಗೆ ವಿನಂತಿಸಿ',
  },
  hi: {
    heroKicker: 'बेस्पोक डिज़ाइन स्टूडियो · जर्मन CNC मॉड्यूलर फैक्ट्री',
    heroTitle: '0.1 मिमी सटीकता के साथ संपूर्ण होम कस्टमाइज़ेशन',
    heroSubtitle:
      'रज़वी इंटीरियर और द मिलीमीटर CNC फैक्ट्री मिलकर IS 710 BWP मरीन प्लाई किचन, वॉर्डरोब और टर्नकी इंटीरियर 45 दिनों में तैयार करते हैं।',
    primaryCta: 'साइट माप बुक करें',
    secondaryCta: 'मॉड्यूलर सिस्टम देखें',
    catalogHeading: 'मॉड्यूलर सिस्टम और आर्किटेक्चरल मिलवर्क',
    catalogSubheading:
      'कोर स्पेसिफिकेशन देखने, फिनिश बदलने या तुरंत फैक्ट्री एस्टीमेट की गणना करने के लिए कोई भी सिस्टम चुनें।',
    factoryHeading: 'सटीक CNC मैन्युफैक्चरिंग प्रक्रिया',
    brochureHeading: '2026 होल-हाउस और CNC स्पेसिफिकेशन कैटलॉग',
    showroomHeading: 'एक्सपीरियंस सेंटर और CNC फैक्ट्री फ्लोर',
    contactHeading: 'फैक्ट्री BOQ या साइट विज़िट का अनुरोध करें',
  },
};
