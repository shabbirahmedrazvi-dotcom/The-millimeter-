export const KITCHEN_CATALOGUE_PDF_URL =
  '/assets/aistudio/RAZVI_KITCHENS-converted_a0c154d2.pdf';

export const KITCHEN_CATALOGUE_PDF_FILENAME =
  'Razvi-Interior-Kitchens-Catalogue.pdf';

export interface KitchenSystemType {
  id: string;
  name: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  warranty: string;
  badgeTag: string;
}

export interface KitchenLayoutShape {
  id: 'parallel' | 'single-wall' | 'l-shape' | 'u-shape' | 'g-shape';
  name: string;
  bestFor: string;
  description: string;
  modulesHint: string;
}

export interface KitchenKitItem {
  id: string;
  name: string;
  group: 'Pull-Out & Storage Kits' | 'Corner & Sink Units' | 'Appliance & Wall Units';
  purpose: string;
}

export interface KitchenHardwareItem {
  id: string;
  name: string;
  group: 'Accessories' | 'Handles' | 'Hinges';
  detail: string;
}

export interface ShutterColorSwatch {
  name: string;
  hex: string;
  woodgrain?: boolean;
  glossy?: boolean;
}

export interface ShutterMaterialCollection {
  id: 'pu' | 'mdf' | 'marine-ply';
  title: string;
  subtitle: string;
  finishCount: number;
  swatches: ShutterColorSwatch[];
}

export const KITCHEN_SYSTEM_TYPES: KitchenSystemType[] = [
  {
    id: 'modern-modular',
    name: 'Modern Modular Kitchens',
    subtitle: 'Page 3 · Adaptable Factory Systems',
    badgeTag: '10-Yr Warranty · Below ₹1,200/sq.ft Base',
    summary:
      'Crafted to adapt to any apartment or villa floor plan. Thoughtfully engineered modules allow clean, rapid assembly and effortless future reconfiguration.',
    highlights: [
      'Custom-fitted to any room footprint',
      'Quick factory-modular assembly & disassembly',
      'Clean matte, glossy, and veneer shutter pairings',
    ],
    warranty: '10-year structural factory warranty',
  },
  {
    id: 'pre-fabricated',
    name: 'Pre-Fabricated Platform Kitchens',
    subtitle: 'Page 3 · Civil Platform Upgrade',
    badgeTag: 'Semi-Modular · Quick Upgrade',
    summary:
      'Intelligently woven around your existing in-built civil or granite platform—adding precision trolleys, wire baskets, and designer shutters inside and out.',
    highlights: [
      'Fits directly under existing stone/brick counters',
      'Smooth sliding SS trolleys & concealed frames',
      'Well-organized interior storage with sleek shutter fronts',
    ],
    warranty: '10-year shutter & hardware support',
  },
  {
    id: 'ss304-steel',
    name: 'SS 304 Stainless Steel Kitchens',
    subtitle: 'Page 4 · Commercial-Grade Hygiene',
    badgeTag: '15-Yr Warranty · Termite & Moisture Proof',
    summary:
      'Built on a corrosion-resistant SS 304 steel framework with epoxy polyester powder coating for zero pest breeding, zero termite risk, and decades of kitchen durability.',
    highlights: [
      'SS 304 steel framework with epoxy polyester powder coating',
      'Protected against heavy oil, steam, and wet exposure',
      'Includes SS 304 wire baskets, soft-closing drawers & lift-ups',
    ],
    warranty: '15-year structural anti-corrosion warranty',
  },
];

export const KITCHEN_LAYOUT_SHAPES: KitchenLayoutShape[] = [
  {
    id: 'parallel',
    name: 'Parallel Kitchen',
    bestFor: 'Compact Apartments & Galley Spaces',
    description:
      'Two facing parallel runs—one dedicated to washing and cooking, the opposite counter dedicated to prep work and tall utility storage.',
    modulesHint: 'Dual 600 mm counters · 1,050–1,200 mm walkway',
  },
  {
    id: 'single-wall',
    name: 'Single Wall Kitchen',
    bestFor: 'Studios & Open Dining Plans',
    description:
      'All base cabinets, appliances, hob, and overhead storage aligned cleanly along one wall so your dining area stays open and spacious.',
    modulesHint: 'Linear 2,400–3,600 mm run · Easy appliance reach',
  },
  {
    id: 'l-shape',
    name: 'L-Shaped Kitchen',
    bestFor: 'Open-Plan Homes & Family Living',
    description:
      'Continuous two-wall working triangle with corner carousel/D-tray hardware, creating an inviting open flow toward dining and conversations.',
    modulesHint: 'Corner magic/D-tray fit · Clear work triangle',
  },
  {
    id: 'u-shape',
    name: 'U-Shaped Kitchen',
    bestFor: 'Avid Cooks & Large Counters',
    description:
      'Three connected runs offering generous countertop area, abundant wall storage, and room to add a breakfast ledge at the open end.',
    modulesHint: '3-wall wrap · Maximum appliance & prep space',
  },
  {
    id: 'g-shape',
    name: 'G-Shape Kitchen',
    bestFor: 'Villas & High-Storage Residences',
    description:
      'Four-wall cabinetry configuration with a dedicated preparation peninsula that maximizes base cabinet volume while streamlining cooking.',
    modulesHint: '4-side cabinetry · Built-in peninsula counter',
  },
];

export const KITCHEN_KITS: KitchenKitItem[] = [
  {
    id: 'cooking-kit',
    name: 'Cooking Kit',
    group: 'Pull-Out & Storage Kits',
    purpose: 'Dedicated base basket for daily ladles, spice jars, and cooking oils next to the hob.',
  },
  {
    id: 'thali-kit',
    name: 'Thali Kit',
    group: 'Pull-Out & Storage Kits',
    purpose: 'Vertical slotted SS 304 wire basket sized for Indian thalis, large plates, and katoris.',
  },
  {
    id: 'dish-kit',
    name: 'Dish Kit',
    group: 'Pull-Out & Storage Kits',
    purpose: 'Cushioned full-extension drawer rack for everyday dinnerware, bowls, and mugs.',
  },
  {
    id: 'waste-kit',
    name: 'Waste Kit',
    group: 'Corner & Sink Units',
    purpose: 'Under-sink swing-lid or pull-out bin housing that keeps waste concealed and odor-free.',
  },
  {
    id: 'multi-utility-kit',
    name: 'Multi-Utility Kit',
    group: 'Pull-Out & Storage Kits',
    purpose: '3-tier pull-out organizer for jars, packets, condiments, and dry kitchen essentials.',
  },
  {
    id: 'bottle-pull-out',
    name: 'Bottle Pull Out',
    group: 'Pull-Out & Storage Kits',
    purpose: 'Slim 150–200 mm pull-out carrier for tall oil bottles, sauces, and vinegar flasks.',
  },
  {
    id: 'sink-unit',
    name: 'Sink Unit',
    group: 'Corner & Sink Units',
    purpose: 'Moisture-shielded under-sink cabinet with detergent trays and plumbing clearance.',
  },
  {
    id: 'utensil-kit',
    name: 'Utensil Kit',
    group: 'Pull-Out & Storage Kits',
    purpose: 'Heavy-duty deep drawer system built for pressure cookers, kadais, and large pots.',
  },
  {
    id: 'grocery-kit',
    name: 'Grocery Kit',
    group: 'Pull-Out & Storage Kits',
    purpose: 'Compartmentalized basket drawer for dry staples, onions, potatoes, and grain canisters.',
  },
  {
    id: 'cargoman',
    name: 'Cargoman Corner Unit',
    group: 'Corner & Sink Units',
    purpose: 'Articulated blind-corner pull-out shelves that swing completely out into daylight.',
  },
  {
    id: 'd-tray-kit',
    name: "'D' Tray Kit",
    group: 'Corner & Sink Units',
    purpose: '2-tier rotating D-shaped carousel maximizing hard-to-reach L-corner cabinet space.',
  },
  {
    id: 'corner-organiser',
    name: 'Corner Organiser',
    group: 'Corner & Sink Units',
    purpose: 'Dual-basket sliding magic corner mechanism for deep two-step corner access.',
  },
  {
    id: 'refrigerator-unit',
    name: 'Refrigerator Unit',
    group: 'Appliance & Wall Units',
    purpose: 'Full-height enclosure framing single or side-by-side refrigerators with top loft storage.',
  },
  {
    id: 'lift-up-wall-kit',
    name: 'Single Lift-Up Wall Unit Kit',
    group: 'Appliance & Wall Units',
    purpose: 'Soft pneumatic lift-up overhead shutter leaving counter workspace unobstructed.',
  },
  {
    id: 'chimney-top-unit',
    name: 'Chimney Top Unit',
    group: 'Appliance & Wall Units',
    purpose: 'Split wall cabinet concealing chimney ducting while preserving usable side shelves.',
  },
  {
    id: 'water-purifier-unit',
    name: 'Water Purifier Unit',
    group: 'Appliance & Wall Units',
    purpose: 'Ventilated wall cabinet housing RO water purifiers neatly above the wet zone.',
  },
  {
    id: 'full-appliance-unit',
    name: 'Full Appliance Unit',
    group: 'Appliance & Wall Units',
    purpose: 'Tall integrated tower housing built-in oven, microwave, and pantry pull-outs.',
  },
];

export const KITCHEN_HARDWARE: KitchenHardwareItem[] = [
  {
    id: 'single-corner-rack',
    name: 'Single Corner Rack',
    group: 'Accessories',
    detail: '2-tier wall-mounted SS wire corner caddy for oil bottles and scrubbers.',
  },
  {
    id: 'double-floor-corner-rack',
    name: 'Double Floor Corner Rack',
    group: 'Accessories',
    detail: 'Freestanding multi-shelf corner stand for fruits, jars, and extra cookware.',
  },
  {
    id: 'single-multipurpose-rack',
    name: 'Single Multipurpose Rack',
    group: 'Accessories',
    detail: 'Full-height tall pantry pull-out frame with adjustable stainless baskets.',
  },
  {
    id: 'double-multipurpose-rack',
    name: 'Double Multipurpose Rack',
    group: 'Accessories',
    detail: 'Twin-column door-and-carcass pantry rack doubling dry grocery capacity.',
  },
  {
    id: 'plate-rack',
    name: 'Plate Rack',
    group: 'Accessories',
    detail: 'Overhead dish-drainer insert with stainless drip tray above the sink.',
  },
  {
    id: 's-hooks',
    name: "'S' Hooks & Towel Rail",
    group: 'Accessories',
    detail: 'Wall rail with removable S-hooks for ladles, mugs, and kitchen linen.',
  },
  {
    id: 'handle-art',
    name: 'Handle Art (Curved)',
    group: 'Handles',
    detail: 'Sculpted arched pulls in chrome, antique brass, and brushed champagne finishes.',
  },
  {
    id: 'steel-handle',
    name: 'Steel Handle (Bar)',
    group: 'Handles',
    detail: 'Minimal square-post stainless steel handle suited for tall pantry shutters.',
  },
  {
    id: 'aluminium-handle',
    name: 'Aluminium Profile Handle',
    group: 'Handles',
    detail: 'Sleek chamfered edge profile in black, silver, and champagne gold.',
  },
  {
    id: 'carolina-handle',
    name: 'Carolina Handle',
    group: 'Handles',
    detail: 'Classic clean bridge pull offered in brass, brushed pewter, and champagne.',
  },
  {
    id: 'line-handle',
    name: 'Line Handle (96–224 mm)',
    group: 'Handles',
    detail: 'Two-tone brushed bar handle sized for 128 mm, 160 mm, and 224 mm drawers.',
  },
  {
    id: 'arch-handle',
    name: 'Arch Handle',
    group: 'Handles',
    detail: 'Ergonomic contoured satin chrome grip for heavy base drawers.',
  },
  {
    id: 'normal-hinges',
    name: 'Normal Hinges (Cup 35 mm)',
    group: 'Hinges',
    detail: 'Heavy-duty nickel-plated concealed cup hinges for utility & loft shutters.',
  },
  {
    id: 'soft-hinges',
    name: 'Soft-Close Hinges (Hydraulic)',
    group: 'Hinges',
    detail: 'Integrated hydraulic damper hinges ensuring silent, slam-free shutter closure.',
  },
];

export const SHUTTER_COLLECTIONS: ShutterMaterialCollection[] = [
  {
    id: 'pu',
    title: 'PU Shutters',
    subtitle: 'Page 14 · Automotive-Grade Polyurethane Lacquer Palette',
    finishCount: 15,
    swatches: [
      { name: 'Venetia Red', hex: '#B32424' },
      { name: 'Plain Orange', hex: '#FF4500' },
      { name: 'Fresh Green Matte', hex: '#C6D86B' },
      { name: 'Deep Teal Matte', hex: '#00615B' },
      { name: 'Charcoal Black', hex: '#444645' },
      { name: 'Midnight Blue', hex: '#002F5F' },
      { name: 'Navy Blue Matte', hex: '#003262' },
      { name: 'Banda Blue', hex: '#007B7B' },
      { name: 'Shangri-La', hex: '#5D0417' },
      { name: 'Tangerine', hex: '#F38744' },
      { name: 'Lemon Yellow', hex: '#F8F200' },
      { name: 'Dark Red Matte', hex: '#AE2323' },
      { name: 'Grey', hex: '#7A756D' },
      { name: 'Purple Pride', hex: '#9B6BAE' },
      { name: 'Matte White', hex: '#ECECE6' },
    ],
  },
  {
    id: 'mdf',
    title: 'MDF Shutters',
    subtitle: 'Page 15 · Calibrated Solids & Architectural Woodgrain Finishes',
    finishCount: 23,
    swatches: [
      { name: 'Grey', hex: '#7B766F' },
      { name: 'Plain Orange', hex: '#FF4500' },
      { name: 'Fresh Green Matte', hex: '#C7D96D' },
      { name: 'Deep Teal Matte', hex: '#00625B' },
      { name: 'Charcoal Black', hex: '#444746' },
      { name: 'Navy Blue Matte', hex: '#003363' },
      { name: 'Venetia Red', hex: '#B52424' },
      { name: 'C-Oak', hex: '#683E1E', woodgrain: true },
      { name: 'Ebony Sepia', hex: '#281A10', woodgrain: true },
      { name: 'L Orange', hex: '#F58A4A' },
      { name: 'Tobacco Ash', hex: '#5E2A14', woodgrain: true },
      { name: 'L Pink', hex: '#DEC4AE' },
      { name: 'Lemon Yellow', hex: '#F8F200' },
      { name: 'Purple Pride', hex: '#9C6DAF' },
      { name: 'Matte White', hex: '#ECECE6' },
      { name: 'Tiepolo PC', hex: '#A96B08', woodgrain: true },
      { name: 'Ferrara Oak', hex: '#CFC5BC', woodgrain: true },
      { name: 'Tangerine', hex: '#F7931E' },
      { name: 'Black Glossy', hex: '#1F140E', glossy: true },
      { name: 'Wave Viking Teak', hex: '#9B7C67', woodgrain: true },
      { name: 'Maldau Acacia', hex: '#CCA17C', woodgrain: true },
      { name: 'Walnut', hex: '#734B2E', woodgrain: true },
      { name: 'Tigress Teak', hex: '#6E3E1E', woodgrain: true },
    ],
  },
  {
    id: 'marine-ply',
    title: 'Marine Ply Shutters',
    subtitle: 'Page 16 · Moisture-Resistant Boiling Waterproof Core Finishes',
    finishCount: 20,
    swatches: [
      { name: 'Grey', hex: '#7A756E' },
      { name: 'Plain Orange', hex: '#FF4600' },
      { name: 'Tigress Teak', hex: '#542D16', woodgrain: true },
      { name: 'Deep Teal Matte', hex: '#00615B' },
      { name: 'Charcoal Black', hex: '#434645' },
      { name: 'Tangerine', hex: '#F6921E' },
      { name: 'Venetia Red', hex: '#B42525' },
      { name: 'C-Oak', hex: '#6A401F', woodgrain: true },
      { name: 'Fresh Green Matte', hex: '#281A10', woodgrain: true },
      { name: 'L Orange', hex: '#F48A4A' },
      { name: 'Tobacco Ash', hex: '#583217', woodgrain: true },
      { name: 'Lemon Yellow', hex: '#F8F200' },
      { name: 'Navy Blue Matte', hex: '#003262' },
      { name: 'Purple Pride', hex: '#9B6BAE' },
      { name: 'L-Pink', hex: '#D8BD99', woodgrain: true },
      { name: 'Tiepolo PC', hex: '#A96B08', woodgrain: true },
      { name: 'Ferrara Oak', hex: '#CEC5BC', woodgrain: true },
      { name: 'Walnut', hex: '#5C2C14', woodgrain: true },
      { name: 'Maldau Acacia', hex: '#9B7558', woodgrain: true },
      { name: 'Matte White', hex: '#ECECE6' },
    ],
  },
];

export const CORPORATE_REGISTRATION = {
  companyName: 'Razvi Consumer Products Private Limited',
  regdOffice:
    'H No. 232, Opp. Mahboob Subani Darga, Nizampur, Kalaburgi (Gulbarga), Karnataka - 585104, India',
  phone: '+91 84312 52002',
  corporateEmail: 'Razviconsumerproducts@gmail.com',
  studioEmail: 'info@themillimeter.in',
  cin: 'U51909KA2020PTC141310',
};
