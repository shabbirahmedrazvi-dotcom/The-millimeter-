import * as THREE from 'three';

export type ShowroomZoneId = 'overview' | 'kitchen' | 'wardrobe' | 'detail';
export type ShowroomThemeId = 'cashmere-walnut' | 'obsidian-bronze' | 'burma-teak';
export type ShowroomHotspotCategory = 'zone' | 'hinge' | 'slider' | 'acrylic';
export type MechanismKey =
  | 'kitchen-hinge'
  | 'kitchen-slider'
  | 'wardrobe-hinge'
  | 'wardrobe-slider';

export interface AcrylicSampleSpec {
  id: string;
  name: string;
  code: string;
  surface: string;
  thickness: string;
  edgeSeal: string;
  hex: string;
  colorNum: number;
  roughness: number;
  clearcoat: number;
  clearcoatRoughness: number;
}

export interface ShowroomHotspot {
  id: string;
  code: string;
  category: ShowroomHotspotCategory;
  categoryLabel: string;
  zone: 'Kitchen' | 'Wardrobe';
  title: string;
  subtitle: string;
  catalogItemId: string;
  indicativeRate: string;
  mechanismKey?: MechanismKey;
  metrics?: { label: string; value: string }[];
  specs: string[];
  worldPos: [number, number, number];
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
}

export interface CameraPreset {
  id: ShowroomZoneId;
  label: string;
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
}

export interface ThemePalette {
  id: ShowroomThemeId;
  label: string;
  cabinetPrimary: number;
  cabinetSecondary: number;
  woodAccent: number;
  stoneTop: number;
  swatchHex: string;
}

export const ACRYLIC_SAMPLES: AcrylicSampleSpec[] = [
  {
    id: 'cashmere-silk',
    name: 'Cashmere Silk Acrylic',
    code: 'ACR-01',
    surface: 'High-Gloss Optical Acrylic',
    thickness: '1.5 mm Senosan + 18 mm BWP',
    edgeSeal: '0.8 mm Zero-Joint German PUR',
    hex: '#E4DACB',
    colorNum: 0xe4dacb,
    roughness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  },
  {
    id: 'deep-teal-matte',
    name: 'Deep Teal Anti-Fingerprint',
    code: 'ACR-02',
    surface: 'Velvet Nano-Matte Acrylic',
    thickness: '1.5 mm Rehau + 18 mm HDHMR',
    edgeSeal: '1.0 mm Laser Seamless PUR',
    hex: '#105A54',
    colorNum: 0x105a54,
    roughness: 0.36,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
  },
  {
    id: 'obsidian-nano',
    name: 'Obsidian Nano-Matte',
    code: 'ACR-03',
    surface: 'Scratch-Heal Matte Acrylic',
    thickness: '1.5 mm Matte + 18 mm BWP',
    edgeSeal: '0.8 mm Charcoal PUR Seal',
    hex: '#282725',
    colorNum: 0x282725,
    roughness: 0.34,
    clearcoat: 0.4,
    clearcoatRoughness: 0.25,
  },
  {
    id: 'champagne-mirror',
    name: 'Champagne Mirror Gloss',
    code: 'ACR-04',
    surface: 'Metallic Mirror Acrylic',
    thickness: '1.8 mm Cast Acrylic + BWP',
    edgeSeal: '0.8 mm Matched Metallic PUR',
    hex: '#C4AD8E',
    colorNum: 0xc4ad8e,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
  },
  {
    id: 'venetia-crimson',
    name: 'Venetia Wine Gloss',
    code: 'ACR-05',
    surface: 'Mirror-Depth Lacquered Acrylic',
    thickness: '1.5 mm UV-Stable Acrylic',
    edgeSeal: '0.8 mm Matched Red PUR',
    hex: '#7C1F22',
    colorNum: 0x7c1f22,
    roughness: 0.09,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  },
];

export const SHOWROOM_THEMES: ThemePalette[] = [
  {
    id: 'cashmere-walnut',
    label: 'Cashmere & Walnut',
    cabinetPrimary: 0xd8cbb8,
    cabinetSecondary: 0x5c4331,
    woodAccent: 0x6f4f37,
    stoneTop: 0xede9e1,
    swatchHex: '#D8CBB8',
  },
  {
    id: 'obsidian-bronze',
    label: 'Obsidian & Smoked Oak',
    cabinetPrimary: 0x2b2a28,
    cabinetSecondary: 0x3b2e24,
    woodAccent: 0x4b3a2c,
    stoneTop: 0x363432,
    swatchHex: '#2B2A28',
  },
  {
    id: 'burma-teak',
    label: 'Warm Burma Teak',
    cabinetPrimary: 0xc9bca8,
    cabinetSecondary: 0x7c5333,
    woodAccent: 0x8c5f3b,
    stoneTop: 0xe6e0d4,
    swatchHex: '#7C5333',
  },
];

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'overview',
    label: '360° Overview',
    cameraPos: [0.0, 2.05, 0.35],
    targetPos: [0.0, 1.35, -1.2],
  },
  {
    id: 'kitchen',
    label: 'Modular Kitchen',
    cameraPos: [0.65, 1.85, -0.55],
    targetPos: [-2.85, 1.15, -1.15],
  },
  {
    id: 'wardrobe',
    label: 'Walk-In Wardrobe',
    cameraPos: [-0.65, 1.85, -0.55],
    targetPos: [2.85, 1.35, -1.1],
  },
  {
    id: 'detail',
    label: 'Island & Joinery',
    cameraPos: [-0.65, 1.38, 1.15],
    targetPos: [-2.35, 0.92, -0.35],
  },
];

export const SHOWROOM_HOTSPOTS: ShowroomHotspot[] = [
  // Interactive Hardware & Acrylic Inspection Hotspots
  {
    id: 'hs-kitchen-hinge',
    code: 'H1',
    category: 'hinge',
    categoryLabel: 'Soft-Close Hinge',
    zone: 'Kitchen',
    title: '110° Hydraulic Soft-Close Cup Hinge',
    subtitle: 'Blum Clip-Top Blumotion · 35 mm Bored Pocket',
    catalogItemId: 'mm-atelier-kitchen',
    indicativeRate: '₹1,180 / sq.ft',
    mechanismKey: 'kitchen-hinge',
    metrics: [
      { label: 'Opening Angle', value: '110°' },
      { label: 'Cup Boring', value: '35 mm CNC' },
      { label: 'Cycle Rating', value: '80,000x' },
      { label: 'Damper', value: 'Integrated Oil' },
    ],
    specs: [
      'Tool-free clip-on mounting plate precision bored on 5-axis CNC (±0.05 mm)',
      'Integrated silicone-fluid damper brakes shutter swing cleanly in final 25°',
      '3-way cam adjustment (height, depth, overlay) keeps reveal gaps dead even',
    ],
    worldPos: [-2.18, 2.04, -3.55],
    cameraPos: [-1.1, 1.98, -2.25],
    targetPos: [-2.02, 2.02, -3.62],
  },
  {
    id: 'hs-kitchen-slider',
    code: 'S1',
    category: 'slider',
    categoryLabel: 'Soft-Close Slider',
    zone: 'Kitchen',
    title: '70 kg Concealed Undermount Drawer Runner',
    subtitle: 'Blum Legrabox · Full-Extension Synchronized Track',
    catalogItemId: 'mm-atelier-kitchen',
    indicativeRate: '₹1,180 / sq.ft',
    mechanismKey: 'kitchen-slider',
    metrics: [
      { label: 'Dynamic Load', value: '70 kg' },
      { label: 'Extension', value: '100% Full' },
      { label: 'Rail Material', value: 'Zinc Steel' },
      { label: 'Pull Force', value: '22 N Feather' },
    ],
    specs: [
      'Synchronized rack-and-pinion rails prevent wide utensil drawers from racking',
      'Concealed underside mounting keeps stainless steel sides clean and slim (12.8 mm)',
      'Air-cushioned adaptive soft-close pulls heavy cast-iron loads shut silently',
    ],
    worldPos: [-3.02, 0.72, -0.35],
    cameraPos: [-4.05, 1.18, 0.72],
    targetPos: [-2.95, 0.68, -0.35],
  },
  {
    id: 'hs-kitchen-acrylic',
    code: 'A1',
    category: 'acrylic',
    categoryLabel: 'Acrylic Sample',
    zone: 'Kitchen',
    title: 'Senosan High-Gloss & Nano-Matte Acrylic Board',
    subtitle: '1.5 mm Mirror Acrylic · 0.8 mm Zero-Joint PUR',
    catalogItemId: 'mm-atelier-kitchen',
    indicativeRate: '₹1,180 / sq.ft',
    metrics: [
      { label: 'Top Layer', value: '1.5 mm Cast' },
      { label: 'Core Board', value: 'IS 710 BWP' },
      { label: 'Edge Bond', value: '0.8 mm PUR' },
      { label: 'UV Fade', value: '10-Yr Zero' },
    ],
    specs: [
      'Co-extruded PMMA/ABS acrylic sheet pressed onto calibrated IS 710 marine core',
      'Anti-fingerprint nano coat resists kitchen oil smudges and steam delamination',
      'Tap any swatch below to preview live acrylic finishes directly on the 3D cabinets',
    ],
    worldPos: [-2.05, 1.16, -3.72],
    cameraPos: [-2.02, 1.26, -2.55],
    targetPos: [-2.05, 1.1, -3.76],
  },
  {
    id: 'hs-wardrobe-hinge',
    code: 'H2',
    category: 'hinge',
    categoryLabel: 'Soft-Close Hinge',
    zone: 'Wardrobe',
    title: 'Tall Glass Frame Hydraulic Soft-Close Hinge',
    subtitle: 'Hettich Sensys · Anodized Aluminum Stile Bracket',
    catalogItemId: 'ri-walkin-wardrobe',
    indicativeRate: '₹1,150 / sq.ft',
    mechanismKey: 'wardrobe-hinge',
    metrics: [
      { label: 'Door Height', value: 'Up to 2.6 m' },
      { label: 'Pull-In Angle', value: '35° Auto' },
      { label: 'Finish', value: 'Obsidian Nickel' },
      { label: 'Frame Fit', value: '22 mm Stile' },
    ],
    specs: [
      'Wide 35° self-closing angle engineered for heavy 2.58 m floor-to-ceiling glass shutters',
      'Concealed dark-bronze frame adapter locks rigidly into anodized aluminum stiles',
      '5 hinges evenly spaced per tall door prevent sag over 10+ years of daily use',
    ],
    worldPos: [3.95, 1.54, -1.94],
    cameraPos: [2.65, 1.54, -2.22],
    targetPos: [3.98, 1.48, -1.68],
  },
  {
    id: 'hs-wardrobe-slider',
    code: 'S2',
    category: 'slider',
    categoryLabel: 'Soft-Close Slider',
    zone: 'Wardrobe',
    title: 'Quadro Velvet Organizer Drawer Channel',
    subtitle: 'Hettich Quadro V6 · Silent Ball-Bearing Rail',
    catalogItemId: 'ri-walkin-wardrobe',
    indicativeRate: '₹1,150 / sq.ft',
    mechanismKey: 'wardrobe-slider',
    metrics: [
      { label: 'Dynamic Load', value: '45 kg' },
      { label: 'Noise Floor', value: '< 32 dB' },
      { label: 'Organizer', value: 'Watch & Leather' },
      { label: 'Release', value: 'Front Locking' },
    ],
    specs: [
      'Precision steel ball-race channels glide effortlessly under tempered glass display tops',
      'Sub-32 dB acoustic damper closes watch and jewelry trays without rattling',
      'Front quick-release catches let you remove velvet trays for cleaning in seconds',
    ],
    worldPos: [1.78, 0.82, -0.35],
    cameraPos: [0.82, 1.24, 0.62],
    targetPos: [1.96, 0.82, -0.35],
  },
  {
    id: 'hs-wardrobe-acrylic',
    code: 'A2',
    category: 'acrylic',
    categoryLabel: 'Acrylic Sample',
    zone: 'Wardrobe',
    title: 'Architectural Acrylic & Metallic Edge Swatch Rack',
    subtitle: '18 mm HDHMR Pro · Mirror Gloss & Satin Finish',
    catalogItemId: 'ri-walkin-wardrobe',
    indicativeRate: '₹1,150 / sq.ft',
    metrics: [
      { label: 'Core Density', value: '850 kg/m³' },
      { label: 'Acrylic Spec', value: 'Mirror / Matte' },
      { label: 'PUR Joint', value: 'Zero Water Gap' },
      { label: 'Warranty', value: '10 Years' },
    ],
    specs: [
      'Compare mirror gloss and anti-fingerprint matte acrylic plaques under 3000K lighting',
      'Pairs cleanly with smoked bronze glass profiles and brushed brass channel pulls',
      'Select any finish swatch below to repaint the 3D wardrobe drawer fronts instantly',
    ],
    worldPos: [3.42, 1.42, -3.48],
    cameraPos: [2.25, 1.45, -2.1],
    targetPos: [3.42, 1.4, -3.48],
  },

  // Architectural Zone Overview Hotspots
  {
    id: 'hs-kitchen-island',
    code: 'K1',
    category: 'zone',
    categoryLabel: 'Kitchen System',
    zone: 'Kitchen',
    title: 'Monolith Waterfall Quartz Island',
    subtitle: 'IS 710 BWP Marine Core · 0.8 mm PUR Seal',
    catalogItemId: 'mm-atelier-kitchen',
    indicativeRate: '₹1,180 / sq.ft',
    specs: [
      '45° mitered waterfall quartz slab with concealed bronze shadow plinth',
      'Blum Legrabox 70 kg dynamic soft-close drawers with recessed profiles',
      'Final quotation customized privately after site measurement',
    ],
    worldPos: [-2.2, 0.98, 0.05],
    cameraPos: [-0.55, 1.48, 1.35],
    targetPos: [-2.25, 0.88, -0.15],
  },
  {
    id: 'hs-kitchen-pantry',
    code: 'K2',
    category: 'zone',
    categoryLabel: 'Kitchen System',
    zone: 'Kitchen',
    title: 'Fluted Bronze Glass Pantry Tower',
    subtitle: '22 mm Anodized Aluminum Frame · 3000K LED',
    catalogItemId: 'mm-bwp-carcass',
    indicativeRate: '₹1,050 / sq.ft',
    specs: [
      'Full-height smoked glass tall unit with warm recessed shelf strips',
      'Pre-bored 32 mm system holes with Hafele Minifix calibrated joinery',
      '18 mm boiling waterproof IS 710 marine-grade internal carcass',
    ],
    worldPos: [-3.95, 1.68, -2.55],
    cameraPos: [-1.55, 1.65, -0.75],
    targetPos: [-3.9, 1.5, -2.55],
  },
  {
    id: 'hs-wardrobe-doors',
    code: 'W1',
    category: 'zone',
    categoryLabel: 'Wardrobe System',
    zone: 'Wardrobe',
    title: 'Architectural Smoked Glass Wardrobe',
    subtitle: 'Razvi Turnkey Suite · Hettich Sensys',
    catalogItemId: 'ri-walkin-wardrobe',
    indicativeRate: '₹1,150 / sq.ft',
    specs: [
      '5 mm toughened tinted glass framed in brushed bronze aluminum',
      'Motion-triggered 3000K recessed vertical strips inside every bay',
      'Dust-proof brush seals and soft-close concealed hinges',
    ],
    worldPos: [3.85, 1.85, -0.4],
    cameraPos: [1.35, 1.68, -0.4],
    targetPos: [3.95, 1.48, -0.4],
  },
  {
    id: 'hs-feature-flutes',
    code: 'W3',
    category: 'zone',
    categoryLabel: 'Media Wall',
    zone: 'Wardrobe',
    title: 'Travertine & Fluted Oak Feature Bay',
    subtitle: 'Acoustic CNC Slats · Honed Stone Backdrop',
    catalogItemId: 'ri-travertine-media',
    indicativeRate: '₹1,100 / sq.ft',
    specs: [
      'Precision 5-axis vertical wood ribs mounted on matte acoustic backing',
      'Honed travertine stone panels with concealed LED cove wash',
      'Full site MEP & lighting coordination by Razvi Interior',
    ],
    worldPos: [0.0, 1.65, -3.72],
    cameraPos: [0.0, 1.68, -1.15],
    targetPos: [0.0, 1.45, -3.75],
  },
];

function createTravertineTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#E8E3DA';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 48; i++) {
    const y = (i * 11) % 512;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(195, 186, 172, 0.25)' : 'rgba(255, 252, 246, 0.3)';
    ctx.fillRect(0, y, 512, 2 + (i % 4));
  }

  ctx.strokeStyle = 'rgba(145, 136, 122, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(256, 0);
  ctx.lineTo(256, 512);
  ctx.moveTo(0, 256);
  ctx.lineTo(512, 256);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 4);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createWoodGrainTexture(
  baseHex: string,
  veinHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = veinHex;
  for (let x = 0; x < 256; x += 6) {
    ctx.lineWidth = x % 18 === 0 ? 1.5 : 0.8;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 3, 85, x - 3, 170, x, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createFlutedPanelTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const slatW = 16;
  for (let x = 0; x < 256; x += slatW) {
    const grad = ctx.createLinearGradient(x, 0, x + slatW, 0);
    grad.addColorStop(0, '#3C2D22');
    grad.addColorStop(0.25, '#76563D');
    grad.addColorStop(0.65, '#8A664A');
    grad.addColorStop(0.92, '#4A382B');
    grad.addColorStop(1, '#261C15');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, slatW, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export interface MechanismStates {
  'kitchen-hinge': boolean;
  'kitchen-slider': boolean;
  'wardrobe-hinge': boolean;
  'wardrobe-slider': boolean;
}

export interface BuiltShowroomScene {
  root: THREE.Group;
  hitProxies: THREE.Object3D[];
  applyTheme: (themeId: ShowroomThemeId) => void;
  applyAcrylicSample: (sampleId: string) => void;
  setMechanismOpen: (key: MechanismKey, open: boolean) => void;
  setSelectedHotspotId: (hotspotId: string | null) => void;
  updateAnimations: (dt: number, instant?: boolean) => boolean;
  dispose: () => void;
}

export function buildShowroomScene(
  isSoftwareGl: boolean,
  maxAnisotropy: number
): BuiltShowroomScene {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];
  const hitProxies: THREE.Object3D[] = [];
  const hotspotBeaconRings: Record<string, THREE.Mesh> = {};

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = <T extends THREE.Texture>(t: T): T => {
    textures.push(t);
    return t;
  };

  // Procedural Textures
  const floorTex = trackTex(createTravertineTexture(maxAnisotropy));
  const walnutTex = trackTex(
    createWoodGrainTexture('#5C4331', 'rgba(34,22,14,0.38)', maxAnisotropy)
  );
  const fluteTex = trackTex(createFlutedPanelTexture(maxAnisotropy));

  // Shared Architectural Materials (mutable on theme / acrylic finish switch)
  const matCabinetPrimary = trackMat(
    isSoftwareGl
      ? new THREE.MeshStandardMaterial({
          color: 0xd8cbb8,
          roughness: 0.24,
          metalness: 0.06,
        })
      : new THREE.MeshPhysicalMaterial({
          color: 0xd8cbb8,
          roughness: 0.14,
          metalness: 0.04,
          clearcoat: 0.85,
          clearcoatRoughness: 0.1,
        })
  );
  const matCabinetSecondary = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x5c4331,
      map: walnutTex,
      roughness: 0.52,
      metalness: 0.04,
    })
  );
  const matStoneTop = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xede9e1,
      roughness: 0.24,
      metalness: 0.05,
    })
  );
  const matWoodFlute = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb68d65,
      map: fluteTex,
      roughness: 0.55,
      metalness: 0.05,
    })
  );

  // Static Architectural & Precision Hardware Materials
  const matFloor = trackMat(
    new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.45,
      metalness: 0.04,
    })
  );
  const matWallPlaster = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6e1d8,
      roughness: 0.85,
      metalness: 0.0,
    })
  );
  const matWallDark = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e1d1b,
      roughness: 0.72,
      metalness: 0.1,
    })
  );
  const matBronze = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb58c52,
      roughness: 0.28,
      metalness: 0.88,
    })
  );
  const matNickel = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd0d4d8,
      roughness: 0.18,
      metalness: 0.92,
    })
  );
  const matChromeSteel = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb6bcc2,
      roughness: 0.22,
      metalness: 0.94,
    })
  );
  const matBlackMetal = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x181715,
      roughness: 0.35,
      metalness: 0.8,
    })
  );
  const matWarmLed = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffe4b8,
      emissive: 0xffc978,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    })
  );
  const matSmokedGlass = trackMat(
    isSoftwareGl
      ? new THREE.MeshStandardMaterial({
          color: 0x262420,
          transparent: true,
          opacity: 0.34,
          roughness: 0.15,
          metalness: 0.2,
        })
      : new THREE.MeshPhysicalMaterial({
          color: 0x3b352d,
          transparent: true,
          opacity: 0.48,
          transmission: 0.55,
          roughness: 0.08,
          metalness: 0.05,
          ior: 1.5,
          thickness: 0.02,
        })
  );
  const matFabric = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xcfc7ba,
      roughness: 0.9,
      metalness: 0.0,
    })
  );
  const matLeatherDark = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x332922,
      roughness: 0.65,
      metalness: 0.05,
    })
  );
  const matInteriorFrost = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf0ede6,
      roughness: 0.65,
      metalness: 0.02,
    })
  );
  const matProxyHidden = trackMat(
    new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    })
  );

  const addMesh = (
    parent: THREE.Object3D,
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos: [number, number, number],
    rot: [number, number, number] = [0, 0, 0],
    castShadow = !isSoftwareGl,
    receiveShadow = !isSoftwareGl
  ) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(pos[0], pos[1], pos[2]);
    m.rotation.set(rot[0], rot[1], rot[2]);
    m.castShadow = castShadow;
    m.receiveShadow = receiveShadow;
    parent.add(m);
    return m;
  };

  // Helper: Register clickable 3D proxy mesh + physical anchor beacon ring
  const registerHotspotProxy = (
    parent: THREE.Object3D,
    hotspotId: string,
    size: [number, number, number],
    localPos: [number, number, number],
    ringPos?: [number, number, number],
    ringRot: [number, number, number] = [0, 0, 0]
  ) => {
    const proxy = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(...size)), matProxyHidden);
    proxy.position.set(...localPos);
    proxy.userData.hotspotId = hotspotId;
    proxy.layers.enable(1);
    parent.add(proxy);
    hitProxies.push(proxy);

    if (ringPos) {
      const ringMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xb58c52,
          transparent: true,
          opacity: 0.85,
          side: THREE.DoubleSide,
        })
      );
      const ring = new THREE.Mesh(trackGeo(new THREE.RingGeometry(0.024, 0.038, 24)), ringMat);
      ring.position.set(...ringPos);
      ring.rotation.set(...ringRot);
      parent.add(ring);
      hotspotBeaconRings[hotspotId] = ring;
    }
  };

  // Helper: 5-part 35mm Concealed Soft-Close Hinge Assembly
  const buildSoftCloseHingeGroup = (
    finishMat: THREE.Material
  ): THREE.Group => {
    const hg = new THREE.Group();
    // 1. Cruciform mounting plate
    addMesh(hg, trackGeo(new THREE.BoxGeometry(0.014, 0.048, 0.036)), matChromeSteel, [0, 0, 0]);
    // 2. Articulated arm bridge
    addMesh(hg, trackGeo(new THREE.BoxGeometry(0.044, 0.022, 0.016)), finishMat, [0.022, 0, 0.018]);
    // 3. Hydraulic soft-close damper piston cylinder
    addMesh(
      hg,
      trackGeo(new THREE.CylinderGeometry(0.0055, 0.0055, 0.036, 10)),
      matBronze,
      [0.022, 0, 0.02],
      [0, 0, Math.PI / 2]
    );
    // 4. 35 mm Bored Circular Cup Pocket
    addMesh(
      hg,
      trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.014, 16)),
      finishMat,
      [0.042, 0, 0.028],
      [Math.PI / 2, 0, 0]
    );
    // 5. Dual fixing screws
    addMesh(
      hg,
      trackGeo(new THREE.CylinderGeometry(0.003, 0.003, 0.018, 8)),
      matBronze,
      [0.0, 0.016, 0.0],
      [0, 0, Math.PI / 2]
    );
    addMesh(
      hg,
      trackGeo(new THREE.CylinderGeometry(0.003, 0.003, 0.018, 8)),
      matBronze,
      [0.0, -0.016, 0.0],
      [0, 0, Math.PI / 2]
    );
    return hg;
  };

  // Helper: Acrylic Sample Tile Stand (used for Kitchen A1 & Wardrobe A2)
  const buildAcrylicSampleRack = (
    parent: THREE.Object3D,
    rackPos: [number, number, number],
    rackRotY: number,
    hotspotId: string
  ): THREE.Mesh[] => {
    const rack = new THREE.Group();
    rack.position.set(...rackPos);
    rack.rotation.set(0, rackRotY, 0);

    // Charcoal exhibition display backing board + bronze frame rail
    addMesh(rack, trackGeo(new THREE.BoxGeometry(0.56, 0.24, 0.022)), matWallDark, [0, 0, 0]);
    addMesh(rack, trackGeo(new THREE.BoxGeometry(0.57, 0.016, 0.04)), matBronze, [0, -0.11, 0.01]);
    addMesh(rack, trackGeo(new THREE.BoxGeometry(0.57, 0.014, 0.032)), matBronze, [0, 0.115, 0.006]);

    const tileMeshes: THREE.Mesh[] = [];
    ACRYLIC_SAMPLES.forEach((sample, idx) => {
      const tx = -0.21 + idx * 0.105;
      const tileMat = trackMat(
        isSoftwareGl
          ? new THREE.MeshStandardMaterial({
              color: sample.colorNum,
              roughness: sample.roughness,
              metalness: 0.05,
            })
          : new THREE.MeshPhysicalMaterial({
              color: sample.colorNum,
              roughness: sample.roughness,
              metalness: 0.04,
              clearcoat: sample.clearcoat,
              clearcoatRoughness: sample.clearcoatRoughness,
            })
      );
      const tile = addMesh(
        rack,
        trackGeo(new THREE.BoxGeometry(0.086, 0.175, 0.016)),
        tileMat,
        [tx, 0.004, 0.02]
      );
      tile.userData.acrylicSampleId = sample.id;
      tile.userData.hotspotId = hotspotId;
      tile.layers.enable(1);
      hitProxies.push(tile);
      tileMeshes.push(tile);

      // Visible 0.8 mm PUR bottom edge strip highlight
      addMesh(
        rack,
        trackGeo(new THREE.BoxGeometry(0.086, 0.008, 0.018)),
        matBronze,
        [tx, -0.084, 0.021]
      );
    });

    registerHotspotProxy(rack, hotspotId, [0.58, 0.28, 0.12], [0, 0, 0.03], [0, 0.135, 0.035]);
    parent.add(rack);
    return tileMeshes;
  };

  // -------------------------------------------------------
  // 1. SHOWROOM ARCHITECTURAL SHELL (11m x 8.4m x 3.25m)
  // -------------------------------------------------------
  const shellGroup = new THREE.Group();
  const roomW = 11.0;
  const roomD = 8.4;
  const roomH = 3.25;

  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(roomW, 0.08, roomD)),
    matFloor,
    [0, -0.04, -0.6],
    [0, 0, 0],
    false,
    true
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(roomW - 0.8, 0.006, 0.025)),
    matBronze,
    [0, 0.003, -4.1],
    [0, 0, 0],
    false,
    true
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(roomW - 0.8, 0.006, 0.025)),
    matBronze,
    [0, 0.003, 2.9],
    [0, 0, 0],
    false,
    true
  );

  // Ceiling + dark recessed cove + LED perimeter
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(roomW, 0.12, roomD)),
    matWallPlaster,
    [0, roomH + 0.06, -0.6],
    [0, 0, 0],
    false,
    false
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(7.2, 0.08, 5.2)),
    matWallDark,
    [0, roomH - 0.03, -0.6],
    [0, 0, 0],
    false,
    false
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(7.0, 0.02, 0.04)),
    matWarmLed,
    [0, roomH - 0.075, -3.15],
    [0, 0, 0],
    false,
    false
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(7.0, 0.02, 0.04)),
    matWarmLed,
    [0, roomH - 0.075, 1.95],
    [0, 0, 0],
    false,
    false
  );

  // 4 Enclosing Walls
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(roomW, roomH, 0.14)),
    matWallPlaster,
    [0, roomH / 2, -4.8],
    [0, 0, 0],
    false,
    true
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(roomW, roomH, 0.14)),
    matWallPlaster,
    [0, roomH / 2, 3.6],
    [0, 0, 0],
    false,
    true
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(2.6, 2.55, 0.06)),
    matWallDark,
    [0, 1.28, 3.51],
    [0, 0, 0],
    false,
    true
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(2.2, 2.4, 0.03)),
    matSmokedGlass,
    [0, 1.22, 3.48],
    [0, 0, 0],
    false,
    false
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(0.04, 2.5, 0.08)),
    matBronze,
    [-1.15, 1.25, 3.49],
    [0, 0, 0],
    false,
    false
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(0.04, 2.5, 0.08)),
    matBronze,
    [1.15, 1.25, 3.49],
    [0, 0, 0],
    false,
    false
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(0.14, roomH, roomD)),
    matWallPlaster,
    [-5.5, roomH / 2, -0.6],
    [0, 0, 0],
    false,
    true
  );
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(0.14, roomH, roomD)),
    matWallPlaster,
    [5.5, roomH / 2, -0.6],
    [0, 0, 0],
    false,
    true
  );

  // Center Back Feature Wall
  const featureGroup = new THREE.Group();
  addMesh(featureGroup, trackGeo(new THREE.BoxGeometry(2.8, 2.95, 0.08)), matFloor, [0, 1.48, -4.68]);
  addMesh(featureGroup, trackGeo(new THREE.BoxGeometry(1.15, 2.85, 0.06)), matWoodFlute, [-0.95, 1.44, -4.62]);
  addMesh(featureGroup, trackGeo(new THREE.BoxGeometry(1.15, 2.85, 0.06)), matWoodFlute, [0.95, 1.44, -4.62]);
  addMesh(featureGroup, trackGeo(new THREE.BoxGeometry(0.02, 2.75, 0.03)), matWarmLed, [-0.36, 1.44, -4.61], [0, 0, 0], false, false);
  addMesh(featureGroup, trackGeo(new THREE.BoxGeometry(0.02, 2.75, 0.03)), matWarmLed, [0.36, 1.44, -4.61], [0, 0, 0], false, false);
  addMesh(featureGroup, trackGeo(new THREE.BoxGeometry(2.5, 0.36, 0.44)), matWallDark, [0, 0.34, -4.44]);
  addMesh(featureGroup, trackGeo(new THREE.BoxGeometry(2.52, 0.03, 0.46)), matStoneTop, [0, 0.535, -4.44]);
  registerHotspotProxy(featureGroup, 'hs-feature-flutes', [2.6, 2.6, 0.5], [0, 1.5, -4.5]);
  addMesh(featureGroup, trackGeo(new THREE.BoxGeometry(1.8, 0.92, 0.36)), matCabinetSecondary, [-2.8, 0.46, 3.25]);
  addMesh(featureGroup, trackGeo(new THREE.BoxGeometry(1.84, 0.04, 0.4)), matStoneTop, [-2.8, 0.94, 3.25]);
  shellGroup.add(featureGroup);
  root.add(shellGroup);

  // -------------------------------------------------------
  // 2. LUXURY MODULAR KITCHEN ZONE (-X / Back-Left Bay)
  // -------------------------------------------------------
  const kitchenGroup = new THREE.Group();

  // Rear Kitchen Base Row
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(2.35, 0.1, 0.58)), matBlackMetal, [-2.65, 0.05, -3.72]);
  for (let i = 0; i < 3; i++) {
    const bx = -3.4 + i * 0.78;
    addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.75, 0.76, 0.6)), matCabinetSecondary, [bx, 0.48, -3.7]);
    addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.71, 0.014, 0.025)), matBronze, [bx, 0.72, -3.39]);
    addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.71, 0.014, 0.025)), matBronze, [bx, 0.44, -3.39]);
  }

  // Quartz Countertop & Backsplash
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(2.4, 0.045, 0.64)), matStoneTop, [-2.65, 0.885, -3.69]);
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(2.4, 0.72, 0.03)), matStoneTop, [-2.65, 1.26, -3.99]);

  // Kitchen Acrylic Sample Rack mounted cleanly on rear backsplash (Hotspot A1)
  buildAcrylicSampleRack(kitchenGroup, [-2.05, 1.15, -3.95], 0, 'hs-kitchen-acrylic');

  // Upper Wall Cabinets: Left 2 fixed + Rightmost bay articulated with 2 visible Blum Hinges (Hotspot H1)
  for (let i = 0; i < 2; i++) {
    const ux = -3.4 + i * 0.78;
    addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.75, 0.92, 0.36)), matCabinetPrimary, [ux, 2.08, -3.82]);
  }

  // Articulated Upper Kitchen Cabinet Box (ux = -1.84) with hollow front revealing internal shelves + 2 soft-close hinges
  const upperBoxCenterX = -1.84;
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.75, 0.92, 0.02)), matInteriorFrost, [upperBoxCenterX, 2.08, -3.99]);
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.025, 0.92, 0.34)), matInteriorFrost, [upperBoxCenterX - 0.362, 2.08, -3.82]);
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.025, 0.92, 0.34)), matInteriorFrost, [upperBoxCenterX + 0.362, 2.08, -3.82]);
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.75, 0.025, 0.34)), matInteriorFrost, [upperBoxCenterX, 2.525, -3.82]);
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.75, 0.025, 0.34)), matInteriorFrost, [upperBoxCenterX, 1.635, -3.82]);
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.7, 0.02, 0.3)), matInteriorFrost, [upperBoxCenterX, 2.08, -3.83]);

  // 2 Multi-Part Concealed Soft-Close Hinges on inner left stile
  for (const hy of [1.82, 2.34]) {
    const hinge = buildSoftCloseHingeGroup(matNickel);
    hinge.position.set(upperBoxCenterX - 0.345, hy, -3.68);
    kitchenGroup.add(hinge);
  }

  // Articulated Upper Shutter Door Pivot (hinged on left stile)
  const kitchenUpperDoorPivot = new THREE.Group();
  kitchenUpperDoorPivot.position.set(upperBoxCenterX - 0.365, 2.08, -3.635);
  const kitchenUpperShutter = addMesh(
    kitchenUpperDoorPivot,
    trackGeo(new THREE.BoxGeometry(0.74, 0.91, 0.022)),
    matCabinetPrimary,
    [0.37, 0, 0]
  );
  // Subtle bronze recessed handle along lower shutter rail
  addMesh(kitchenUpperDoorPivot, trackGeo(new THREE.BoxGeometry(0.72, 0.016, 0.026)), matBronze, [0.37, -0.43, 0.005]);
  kitchenUpperShutter.userData.hotspotId = 'hs-kitchen-hinge';
  kitchenUpperShutter.layers.enable(1);
  hitProxies.push(kitchenUpperShutter);
  registerHotspotProxy(
    kitchenGroup,
    'hs-kitchen-hinge',
    [0.32, 0.85, 0.35],
    [upperBoxCenterX - 0.25, 2.08, -3.62],
    [upperBoxCenterX - 0.32, 2.05, -3.62]
  );
  kitchenGroup.add(kitchenUpperDoorPivot);

  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(2.3, 0.018, 0.025)), matWarmLed, [-2.65, 1.615, -3.72], [0, 0, 0], false, false);
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(2.4, 0.46, 0.38)), matCabinetSecondary, [-2.65, 2.8, -3.81]);

  // Tall Fluted Glass Pantry Tower (Hotspot K2)
  addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.68, 2.75, 2.2)), matCabinetSecondary, [-4.35, 1.38, -2.55]);
  for (let d = 0; d < 2; d++) {
    const dz = -3.05 + d * 0.95;
    for (let s = 0; s < 4; s++) {
      const sy = 0.72 + s * 0.52;
      addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.54, 0.025, 0.86)), matCabinetSecondary, [-4.28, sy, dz]);
      addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.02, 0.015, 0.82)), matWarmLed, [-4.04, sy - 0.02, dz], [0, 0, 0], false, false);
    }
    addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.025, 2.48, 0.88)), matSmokedGlass, [-3.98, 1.38, dz], [0, 0, 0], false, false);
    addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.035, 2.52, 0.035)), matBronze, [-3.97, 1.38, dz - 0.43]);
    addMesh(kitchenGroup, trackGeo(new THREE.BoxGeometry(0.035, 2.52, 0.035)), matBronze, [-3.97, 1.38, dz + 0.43]);
  }
  registerHotspotProxy(kitchenGroup, 'hs-kitchen-pantry', [0.7, 2.4, 1.9], [-4.0, 1.45, -2.55]);

  // Central Monolith Waterfall Island (X = -2.45, Z = -0.35)
  const islandGroup = new THREE.Group();
  islandGroup.position.set(-2.45, 0, -0.35);

  addMesh(islandGroup, trackGeo(new THREE.BoxGeometry(1.02, 0.1, 2.42)), matBlackMetal, [0, 0.05, 0]);
  addMesh(islandGroup, trackGeo(new THREE.BoxGeometry(0.96, 0.78, 2.44)), matCabinetSecondary, [-0.04, 0.49, 0]);
  addMesh(islandGroup, trackGeo(new THREE.BoxGeometry(0.04, 0.76, 2.42)), matWoodFlute, [0.45, 0.49, 0]);

  // Articulated Legrabox Soft-Close Drawer (sliding smoothly toward -X aisle, Hotspot S1)
  const kitchenDrawerGroup = new THREE.Group();
  kitchenDrawerGroup.position.set(0, 0, 0);
  // Twin left & right concealed undermount brushed chrome rails + oil damper tubes
  for (const rZ of [-0.34, 0.34]) {
    addMesh(
      kitchenDrawerGroup,
      trackGeo(new THREE.BoxGeometry(0.56, 0.024, 0.022)),
      matChromeSteel,
      [-0.36, 0.62, rZ]
    );
    addMesh(
      kitchenDrawerGroup,
      trackGeo(new THREE.CylinderGeometry(0.008, 0.008, 0.28, 10)),
      matBronze,
      [-0.3, 0.62, rZ + (rZ > 0 ? -0.022 : 0.022)],
      [0, 0, Math.PI / 2]
    );
  }
  // Slim 12.8 mm anthracite Legrabox metal drawer box sides & front acrylic face
  addMesh(kitchenDrawerGroup, trackGeo(new THREE.BoxGeometry(0.54, 0.13, 0.016)), matWallDark, [-0.28, 0.7, -0.35]);
  addMesh(kitchenDrawerGroup, trackGeo(new THREE.BoxGeometry(0.54, 0.13, 0.016)), matWallDark, [-0.28, 0.7, 0.35]);
  addMesh(kitchenDrawerGroup, trackGeo(new THREE.BoxGeometry(0.52, 0.02, 0.7)), matInteriorFrost, [-0.28, 0.64, 0]);
  const kitchenDrawerFront = addMesh(
    kitchenDrawerGroup,
    trackGeo(new THREE.BoxGeometry(0.024, 0.21, 0.76)),
    matCabinetPrimary,
    [-0.55, 0.72, 0]
  );
  addMesh(kitchenDrawerGroup, trackGeo(new THREE.BoxGeometry(0.028, 0.016, 0.74)), matBronze, [-0.56, 0.815, 0]);
  // Internal organized crockery cylinders inside drawer
  for (let p = 0; p < 3; p++) {
    addMesh(
      kitchenDrawerGroup,
      trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.06, 18)),
      matStoneTop,
      [-0.28, 0.68, -0.2 + p * 0.2]
    );
  }
  kitchenDrawerFront.userData.hotspotId = 'hs-kitchen-slider';
  kitchenDrawerFront.layers.enable(1);
  hitProxies.push(kitchenDrawerFront);
  registerHotspotProxy(
    kitchenDrawerGroup,
    'hs-kitchen-slider',
    [0.62, 0.28, 0.8],
    [-0.36, 0.72, 0],
    [-0.57, 0.72, 0],
    [0, Math.PI / 2, 0]
  );
  islandGroup.add(kitchenDrawerGroup);

  // Island Top + Waterfall Slabs + Hob + Sink + Faucet
  const islandTop = addMesh(
    islandGroup,
    trackGeo(new THREE.BoxGeometry(1.16, 0.055, 2.66)),
    matStoneTop,
    [0.04, 0.915, 0]
  );
  islandTop.userData.hotspotId = 'hs-kitchen-island';
  islandTop.layers.enable(1);
  hitProxies.push(islandTop);
  addMesh(islandGroup, trackGeo(new THREE.BoxGeometry(1.16, 0.91, 0.055)), matStoneTop, [0.04, 0.455, -1.305]);
  addMesh(islandGroup, trackGeo(new THREE.BoxGeometry(1.16, 0.91, 0.055)), matStoneTop, [0.04, 0.455, 1.305]);
  addMesh(islandGroup, trackGeo(new THREE.BoxGeometry(0.56, 0.015, 0.78)), matBlackMetal, [0.04, 0.95, -0.55]);
  addMesh(islandGroup, trackGeo(new THREE.BoxGeometry(0.46, 0.02, 0.62)), matBlackMetal, [0.04, 0.946, 0.58]);
  addMesh(islandGroup, trackGeo(new THREE.CylinderGeometry(0.016, 0.018, 0.34, 14)), matBronze, [-0.22, 1.12, 0.58]);
  addMesh(islandGroup, trackGeo(new THREE.BoxGeometry(0.16, 0.024, 0.024)), matBronze, [-0.14, 1.28, 0.58]);

  for (let s = 0; s < 2; s++) {
    const sz = -0.52 + s * 0.98;
    const sx = 0.74;
    addMesh(islandGroup, trackGeo(new THREE.CylinderGeometry(0.18, 0.19, 0.06, 20)), matLeatherDark, [sx, 0.66, sz]);
    addMesh(islandGroup, trackGeo(new THREE.CylinderGeometry(0.02, 0.025, 0.64, 12)), matBlackMetal, [sx, 0.32, sz]);
    addMesh(islandGroup, trackGeo(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 20)), matBlackMetal, [sx, 0.01, sz]);
  }
  kitchenGroup.add(islandGroup);
  root.add(kitchenGroup);

  // -------------------------------------------------------
  // 3. LUXURY WALK-IN WARDROBE ZONE (+X / Right Bay)
  // -------------------------------------------------------
  const wardrobeGroup = new THREE.Group();

  addMesh(
    wardrobeGroup,
    trackGeo(new THREE.BoxGeometry(3.5, 0.02, 4.9)),
    matWallDark,
    [3.15, 0.01, -0.8],
    [0, 0, 0],
    false,
    true
  );

  // Wardrobe Acrylic & Metallic Edge Swatch Rack (Hotspot A2)
  buildAcrylicSampleRack(wardrobeGroup, [3.42, 1.42, -3.52], -0.35, 'hs-wardrobe-acrylic');

  // 4 Floor-to-Ceiling Architectural Glass Wardrobe Bays (Bay 1 at idx=1 gets articulated hinge door)
  const bayCount = 4;
  const bayWidth = 1.05;
  let wardrobeDoorPivot = new THREE.Group();

  for (let b = 0; b < bayCount; b++) {
    const bz = -2.55 + b * (bayWidth + 0.04);
    const bay = new THREE.Group();
    bay.position.set(4.32, 0, bz);

    addMesh(bay, trackGeo(new THREE.BoxGeometry(0.04, 2.75, bayWidth)), matCabinetSecondary, [0.32, 1.38, 0]);
    addMesh(bay, trackGeo(new THREE.BoxGeometry(0.68, 2.75, 0.03)), matCabinetSecondary, [0, 1.38, -bayWidth / 2 + 0.015]);
    addMesh(bay, trackGeo(new THREE.BoxGeometry(0.68, 2.75, 0.03)), matCabinetSecondary, [0, 1.38, bayWidth / 2 - 0.015]);
    addMesh(bay, trackGeo(new THREE.BoxGeometry(0.7, 0.08, bayWidth)), matCabinetSecondary, [0, 2.72, 0]);
    addMesh(bay, trackGeo(new THREE.BoxGeometry(0.66, 0.08, bayWidth)), matBlackMetal, [0, 0.04, 0]);

    // Lower soft-close drawer bank
    addMesh(bay, trackGeo(new THREE.BoxGeometry(0.62, 0.62, bayWidth - 0.06)), matCabinetPrimary, [-0.02, 0.39, 0]);
    addMesh(bay, trackGeo(new THREE.BoxGeometry(0.02, 0.015, bayWidth - 0.14)), matBronze, [-0.335, 0.56, 0]);
    addMesh(bay, trackGeo(new THREE.BoxGeometry(0.02, 0.015, bayWidth - 0.14)), matBronze, [-0.335, 0.28, 0]);

    // Upper display shelves & warm 3000K recessed vertical LED
    addMesh(bay, trackGeo(new THREE.BoxGeometry(0.6, 0.025, bayWidth - 0.06)), matCabinetSecondary, [0.0, 2.15, 0]);
    addMesh(bay, trackGeo(new THREE.BoxGeometry(0.025, 1.9, 0.025)), matWarmLed, [0.26, 1.72, -bayWidth / 2 + 0.05], [0, 0, 0], false, false);

    if (b % 2 === 0) {
      addMesh(
        bay,
        trackGeo(new THREE.CylinderGeometry(0.014, 0.014, bayWidth - 0.12, 10)),
        matBronze,
        [0, 1.98, 0],
        [Math.PI / 2, 0, 0]
      );
      for (let g = 0; g < 5; g++) {
        const gz = -0.34 + g * 0.17;
        addMesh(
          bay,
          trackGeo(new THREE.BoxGeometry(0.42, 0.78, 0.045)),
          g % 2 === 0 ? matFabric : matWallDark,
          [0.02, 1.54, gz]
        );
      }
    } else {
      for (let sh = 0; sh < 3; sh++) {
        const sy = 1.05 + sh * 0.36;
        addMesh(bay, trackGeo(new THREE.BoxGeometry(0.58, 0.024, bayWidth - 0.06)), matCabinetSecondary, [0, sy, 0]);
        addMesh(bay, trackGeo(new THREE.BoxGeometry(0.32, 0.14, 0.28)), matFabric, [0.04, sy + 0.08, -0.2]);
        addMesh(bay, trackGeo(new THREE.BoxGeometry(0.28, 0.18, 0.22)), matLeatherDark, [0.04, sy + 0.1, 0.22]);
      }
    }

    if (b === 1) {
      // Bay 2: Articulated Hinged Door + 2 visible Hettich Tall-Door Soft-Close Hinges (Hotspot H2)
      for (const hy of [0.95, 1.95]) {
        const wh = buildSoftCloseHingeGroup(matBlackMetal);
        wh.rotation.set(0, -Math.PI / 2, 0);
        wh.position.set(-0.31, hy, -bayWidth / 2 + 0.035);
        bay.add(wh);
      }

      const pivot = new THREE.Group();
      pivot.position.set(-0.35, 1.38, -bayWidth / 2 + 0.03);
      const halfDoorZ = (bayWidth - 0.08) / 2;
      const doorPane = addMesh(
        pivot,
        trackGeo(new THREE.BoxGeometry(0.022, 2.58, bayWidth - 0.08)),
        matSmokedGlass,
        [0, 0, halfDoorZ],
        [0, 0, 0],
        false,
        false
      );
      addMesh(pivot, trackGeo(new THREE.BoxGeometry(0.032, 2.62, 0.032)), matBronze, [-0.005, 0, 0]);
      addMesh(pivot, trackGeo(new THREE.BoxGeometry(0.032, 2.62, 0.032)), matBronze, [-0.005, 0, halfDoorZ * 2]);
      addMesh(pivot, trackGeo(new THREE.BoxGeometry(0.025, 0.65, 0.018)), matBronze, [-0.03, -0.1, halfDoorZ * 2 - 0.06]);
      doorPane.userData.hotspotId = 'hs-wardrobe-hinge';
      doorPane.layers.enable(1);
      hitProxies.push(doorPane);
      bay.add(pivot);
      wardrobeDoorPivot = pivot;

      registerHotspotProxy(
        bay,
        'hs-wardrobe-hinge',
        [0.25, 1.4, 0.32],
        [-0.35, 1.52, -bayWidth / 2 + 0.06],
        [-0.38, 1.54, -bayWidth / 2 + 0.035],
        [0, Math.PI / 2, 0]
      );
    } else {
      const staticDoor = addMesh(
        bay,
        trackGeo(new THREE.BoxGeometry(0.022, 2.58, bayWidth - 0.08)),
        matSmokedGlass,
        [-0.35, 1.38, 0],
        [0, 0, 0],
        false,
        false
      );
      addMesh(bay, trackGeo(new THREE.BoxGeometry(0.032, 2.62, 0.032)), matBronze, [-0.355, 1.38, -bayWidth / 2 + 0.03]);
      addMesh(bay, trackGeo(new THREE.BoxGeometry(0.032, 2.62, 0.032)), matBronze, [-0.355, 1.38, bayWidth / 2 - 0.03]);
      addMesh(bay, trackGeo(new THREE.BoxGeometry(0.025, 0.65, 0.018)), matBronze, [-0.38, 1.28, -bayWidth / 2 + 0.09]);
      if (b === 2) {
        staticDoor.userData.hotspotId = 'hs-wardrobe-doors';
        staticDoor.layers.enable(1);
        hitProxies.push(staticDoor);
      }
    }

    wardrobeGroup.add(bay);
  }

  // Center Wardrobe Watch & Jewelry Display Island (X = 2.25, Z = -0.35)
  const dresserGroup = new THREE.Group();
  dresserGroup.position.set(2.25, 0, -0.35);

  addMesh(dresserGroup, trackGeo(new THREE.BoxGeometry(0.84, 0.08, 1.76)), matBlackMetal, [0, 0.04, 0]);
  addMesh(dresserGroup, trackGeo(new THREE.BoxGeometry(0.88, 0.68, 1.82)), matCabinetSecondary, [0, 0.42, 0]);
  addMesh(dresserGroup, trackGeo(new THREE.BoxGeometry(0.03, 0.66, 1.8)), matWoodFlute, [-0.45, 0.42, 0]);

  // Top Watch Organizer Showcase with Articulated Quadro Soft-Close Drawer (Hotspot S2)
  addMesh(dresserGroup, trackGeo(new THREE.BoxGeometry(0.88, 0.04, 1.82)), matBlackMetal, [0, 0.74, 0]);
  addMesh(dresserGroup, trackGeo(new THREE.BoxGeometry(0.9, 0.025, 1.84)), matBronze, [0, 0.9, 0]);
  addMesh(dresserGroup, trackGeo(new THREE.BoxGeometry(0.82, 0.02, 1.74)), matSmokedGlass, [0, 0.915, 0], [0, 0, 0], false, false);

  const wardrobeDrawerGroup = new THREE.Group();
  wardrobeDrawerGroup.position.set(0, 0, 0);
  // Twin concealed Quadro V6 steel runner rails + soft-close cylinders
  for (const rZ of [-0.62, 0.62]) {
    addMesh(wardrobeDrawerGroup, trackGeo(new THREE.BoxGeometry(0.56, 0.022, 0.02)), matChromeSteel, [-0.26, 0.76, rZ]);
    addMesh(
      wardrobeDrawerGroup,
      trackGeo(new THREE.CylinderGeometry(0.007, 0.007, 0.24, 10)),
      matBronze,
      [-0.22, 0.76, rZ + (rZ > 0 ? -0.022 : 0.022)],
      [0, 0, Math.PI / 2]
    );
  }
  // Acrylic-fronted drawer tray & leather watch cushions
  addMesh(wardrobeDrawerGroup, trackGeo(new THREE.BoxGeometry(0.68, 0.018, 1.44)), matWallDark, [-0.14, 0.77, 0]);
  const wDrawerFront = addMesh(
    wardrobeDrawerGroup,
    trackGeo(new THREE.BoxGeometry(0.026, 0.14, 1.5)),
    matCabinetPrimary,
    [-0.47, 0.82, 0]
  );
  addMesh(wardrobeDrawerGroup, trackGeo(new THREE.BoxGeometry(0.03, 0.016, 1.44)), matBronze, [-0.485, 0.875, 0]);
  for (let w = 0; w < 4; w++) {
    addMesh(wardrobeDrawerGroup, trackGeo(new THREE.BoxGeometry(0.18, 0.05, 0.24)), matFabric, [-0.24, 0.81, -0.52 + w * 0.34]);
    addMesh(wardrobeDrawerGroup, trackGeo(new THREE.BoxGeometry(0.2, 0.055, 0.26)), matLeatherDark, [-0.02, 0.81, -0.52 + w * 0.34]);
  }
  wDrawerFront.userData.hotspotId = 'hs-wardrobe-slider';
  wDrawerFront.layers.enable(1);
  hitProxies.push(wDrawerFront);
  registerHotspotProxy(
    wardrobeDrawerGroup,
    'hs-wardrobe-slider',
    [0.52, 0.22, 1.54],
    [-0.36, 0.82, 0],
    [-0.495, 0.82, 0],
    [0, Math.PI / 2, 0]
  );
  dresserGroup.add(wardrobeDrawerGroup);

  // Boucle Dressing Bench alongside island
  addMesh(dresserGroup, trackGeo(new THREE.BoxGeometry(0.46, 0.16, 1.12)), matFabric, [0, 0.38, 1.62]);
  addMesh(dresserGroup, trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 12)), matBronze, [-0.16, 0.16, 1.22]);
  addMesh(dresserGroup, trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 12)), matBronze, [0.16, 0.16, 1.22]);
  addMesh(dresserGroup, trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 12)), matBronze, [-0.16, 0.16, 2.02]);
  addMesh(dresserGroup, trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 12)), matBronze, [0.16, 0.16, 2.02]);

  wardrobeGroup.add(dresserGroup);
  root.add(wardrobeGroup);

  // Overhead Linear Track Lighting
  for (const tx of [-2.45, 2.25]) {
    addMesh(root, trackGeo(new THREE.BoxGeometry(0.08, 0.06, 3.6)), matBlackMetal, [tx, 3.12, -0.9], [0, 0, 0], false, false);
    for (let l = 0; l < 3; l++) {
      addMesh(root, trackGeo(new THREE.CylinderGeometry(0.038, 0.042, 0.14, 12)), matBlackMetal, [tx, 3.04, -2.0 + l * 1.1], [0, 0, 0], false, false);
      addMesh(root, trackGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.02, 12)), matWarmLed, [tx, 2.97, -2.0 + l * 1.1], [0, 0, 0], false, false);
    }
  }

  // Kinematics State & Controls
  const mechanismTargets: MechanismStates = {
    'kitchen-hinge': false,
    'kitchen-slider': false,
    'wardrobe-hinge': false,
    'wardrobe-slider': false,
  };

  let activeSelectedHotspotId: string | null = null;

  const setMechanismOpen = (key: MechanismKey, open: boolean) => {
    mechanismTargets[key] = open;
  };

  const setSelectedHotspotId = (hotspotId: string | null) => {
    activeSelectedHotspotId = hotspotId;
    Object.entries(hotspotBeaconRings).forEach(([id, ring]) => {
      const m = ring.material as THREE.MeshBasicMaterial;
      if (id === hotspotId) {
        m.color.setHex(0xffffff);
        m.opacity = 1.0;
        ring.scale.setScalar(1.35);
      } else {
        m.color.setHex(0xb58c52);
        m.opacity = 0.85;
        ring.scale.setScalar(1.0);
      }
    });
  };

  const applyTheme = (themeId: ShowroomThemeId) => {
    const found = SHOWROOM_THEMES.find((t) => t.id === themeId) ?? SHOWROOM_THEMES[0];
    matCabinetPrimary.color.setHex(found.cabinetPrimary);
    matCabinetSecondary.color.setHex(found.cabinetSecondary);
    matWoodFlute.color.setHex(found.woodAccent);
    matStoneTop.color.setHex(found.stoneTop);
  };

  const applyAcrylicSample = (sampleId: string) => {
    const found = ACRYLIC_SAMPLES.find((s) => s.id === sampleId);
    if (!found) return;
    matCabinetPrimary.color.setHex(found.colorNum);
    matCabinetPrimary.roughness = found.roughness;
    if (!isSoftwareGl && matCabinetPrimary instanceof THREE.MeshPhysicalMaterial) {
      matCabinetPrimary.clearcoat = found.clearcoat;
      matCabinetPrimary.clearcoatRoughness = found.clearcoatRoughness;
    }
    matCabinetPrimary.needsUpdate = true;
  };

  const updateAnimations = (dt: number, instant = false): boolean => {
    const targetKitchenDoorY = mechanismTargets['kitchen-hinge'] ? -1.12 : 0;
    const targetKitchenDrawerX = mechanismTargets['kitchen-slider'] ? -0.38 : 0;
    const targetWardrobeDoorY = mechanismTargets['wardrobe-hinge'] ? -1.06 : 0;
    const targetWardrobeDrawerX = mechanismTargets['wardrobe-slider'] ? -0.36 : 0;

    if (instant) {
      kitchenUpperDoorPivot.rotation.y = targetKitchenDoorY;
      kitchenDrawerGroup.position.x = targetKitchenDrawerX;
      wardrobeDoorPivot.rotation.y = targetWardrobeDoorY;
      wardrobeDrawerGroup.position.x = targetWardrobeDrawerX;
      return false;
    }

    const lambda = 7.2;
    kitchenUpperDoorPivot.rotation.y = THREE.MathUtils.damp(
      kitchenUpperDoorPivot.rotation.y,
      targetKitchenDoorY,
      lambda,
      dt
    );
    kitchenDrawerGroup.position.x = THREE.MathUtils.damp(
      kitchenDrawerGroup.position.x,
      targetKitchenDrawerX,
      lambda,
      dt
    );
    wardrobeDoorPivot.rotation.y = THREE.MathUtils.damp(
      wardrobeDoorPivot.rotation.y,
      targetWardrobeDoorY,
      lambda,
      dt
    );
    wardrobeDrawerGroup.position.x = THREE.MathUtils.damp(
      wardrobeDrawerGroup.position.x,
      targetWardrobeDrawerX,
      lambda,
      dt
    );

    const moving =
      Math.abs(kitchenUpperDoorPivot.rotation.y - targetKitchenDoorY) > 0.004 ||
      Math.abs(kitchenDrawerGroup.position.x - targetKitchenDrawerX) > 0.002 ||
      Math.abs(wardrobeDoorPivot.rotation.y - targetWardrobeDoorY) > 0.004 ||
      Math.abs(wardrobeDrawerGroup.position.x - targetWardrobeDrawerX) > 0.002;

    if (activeSelectedHotspotId && hotspotBeaconRings[activeSelectedHotspotId]) {
      hotspotBeaconRings[activeSelectedHotspotId].rotation.z += dt * 0.6;
    }

    return moving;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return {
    root,
    hitProxies,
    applyTheme,
    applyAcrylicSample,
    setMechanismOpen,
    setSelectedHotspotId,
    updateAnimations,
    dispose,
  };
}
