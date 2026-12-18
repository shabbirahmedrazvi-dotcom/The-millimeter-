import * as THREE from 'three';

export type ShowroomZoneId = 'overview' | 'kitchen' | 'wardrobe' | 'detail';
export type ShowroomThemeId = 'cashmere-walnut' | 'obsidian-bronze' | 'burma-teak';

export interface ShowroomHotspot {
  id: string;
  code: string;
  zone: 'Kitchen' | 'Wardrobe';
  title: string;
  subtitle: string;
  catalogItemId: string;
  indicativeRate: string;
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
  {
    id: 'hs-kitchen-island',
    code: 'K1',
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
    id: 'hs-kitchen-uppers',
    code: 'K3',
    zone: 'Kitchen',
    title: 'Anti-Fingerprint Matte Uppers',
    subtitle: '5-Axis CNC ±0.1 mm · Aventos Lift Prep',
    catalogItemId: 'mm-cnc-fluted-panel',
    indicativeRate: '₹950 / sq.ft',
    specs: [
      'HDHMR Pro 850 kg/m³ shutters sealed with zero-joint German PUR',
      'Concealed 3000K task light channel integrated beneath upper boxes',
      'Factory-bored 35 mm hinge cups for zero site dust installation',
    ],
    worldPos: [-2.65, 2.02, -3.45],
    cameraPos: [-2.1, 1.72, -1.1],
    targetPos: [-2.75, 1.78, -3.45],
  },
  {
    id: 'hs-wardrobe-doors',
    code: 'W1',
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
    worldPos: [3.85, 1.62, -1.4],
    cameraPos: [1.35, 1.68, -0.85],
    targetPos: [3.95, 1.48, -1.35],
  },
  {
    id: 'hs-wardrobe-island',
    code: 'W2',
    zone: 'Wardrobe',
    title: 'Glass-Top Watch & Dresser Island',
    subtitle: 'Smoked Veneer Flutes · Velvet Organizers',
    catalogItemId: 'ri-walkin-wardrobe',
    indicativeRate: '₹1,150 / sq.ft',
    specs: [
      'Tempered clear display glass over compartmentalized leather trays',
      'CNC-milled solid timber flutes with matte PU protective topcoat',
      '10-year structural and hardware alignment warranty',
    ],
    worldPos: [2.25, 0.96, 0.15],
    cameraPos: [0.75, 1.48, 1.45],
    targetPos: [2.25, 0.85, 0.05],
  },
  {
    id: 'hs-feature-flutes',
    code: 'W3',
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

  // Subtle sedimentary veins
  for (let i = 0; i < 48; i++) {
    const y = (i * 11) % 512;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(195, 186, 172, 0.25)' : 'rgba(255, 252, 246, 0.3)';
    ctx.fillRect(0, y, 512, 2 + (i % 4));
  }

  // Tile grout lines (2x2 large slabs)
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

function createWoodGrainTexture(baseHex: string, veinHex: string, maxAnisotropy: number): THREE.CanvasTexture {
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

export interface BuiltShowroomScene {
  root: THREE.Group;
  applyTheme: (themeId: ShowroomThemeId) => void;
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
  const walnutTex = trackTex(createWoodGrainTexture('#5C4331', 'rgba(34,22,14,0.38)', maxAnisotropy));
  const fluteTex = trackTex(createFlutedPanelTexture(maxAnisotropy));

  // Shared Architectural Materials (mutable on theme switch)
  const matCabinetPrimary = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd8cbb8,
      roughness: 0.42,
      metalness: 0.05,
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

  // Static Architectural Materials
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

  // -------------------------------------------------------
  // 1. SHOWROOM ARCHITECTURAL SHELL (11m x 8.4m x 3.25m)
  // -------------------------------------------------------
  const shellGroup = new THREE.Group();
  const roomW = 11.0;
  const roomD = 8.4;
  const roomH = 3.25;

  // Floor slab + recessed perimeter bronze trim
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(roomW, 0.08, roomD)),
    matFloor,
    [0, -0.04, -0.6],
    [0, 0, 0],
    false,
    true
  );

  // Subtle bronze center showroom inlay ring around camera area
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

  // Ceiling with recessed architectural cove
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
  // Warm cove LED frame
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

  // 4 Enclosing Walls (for full 360-degree panoramic view!)
  // Back wall (-Z)
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(roomW, roomH, 0.14)),
    matWallPlaster,
    [0, roomH / 2, -4.8],
    [0, 0, 0],
    false,
    true
  );
  // Front entrance wall (+Z) with architectural glazed gallery portal
  addMesh(
    shellGroup,
    trackGeo(new THREE.BoxGeometry(roomW, roomH, 0.14)),
    matWallPlaster,
    [0, roomH / 2, 3.6],
    [0, 0, 0],
    false,
    true
  );
  // Entrance glass portal & bronze frame on +Z wall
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

  // Left Wall (-X) & Right Wall (+X)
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

  // Center Back Feature Wall: Travertine & Fluted Oak Media Wall (composite multi-part)
  const featureGroup = new THREE.Group();
  addMesh(
    featureGroup,
    trackGeo(new THREE.BoxGeometry(2.8, 2.95, 0.08)),
    matFloor,
    [0, 1.48, -4.68]
  );
  addMesh(
    featureGroup,
    trackGeo(new THREE.BoxGeometry(1.15, 2.85, 0.06)),
    matWoodFlute,
    [-0.95, 1.44, -4.62]
  );
  addMesh(
    featureGroup,
    trackGeo(new THREE.BoxGeometry(1.15, 2.85, 0.06)),
    matWoodFlute,
    [0.95, 1.44, -4.62]
  );
  // Warm vertical accent LED strips
  addMesh(
    featureGroup,
    trackGeo(new THREE.BoxGeometry(0.02, 2.75, 0.03)),
    matWarmLed,
    [-0.36, 1.44, -4.61],
    [0, 0, 0],
    false,
    false
  );
  addMesh(
    featureGroup,
    trackGeo(new THREE.BoxGeometry(0.02, 2.75, 0.03)),
    matWarmLed,
    [0.36, 1.44, -4.61],
    [0, 0, 0],
    false,
    false
  );
  // Cantilevered floating console below feature wall
  addMesh(
    featureGroup,
    trackGeo(new THREE.BoxGeometry(2.5, 0.36, 0.44)),
    matWallDark,
    [0, 0.34, -4.44]
  );
  addMesh(
    featureGroup,
    trackGeo(new THREE.BoxGeometry(2.52, 0.03, 0.46)),
    matStoneTop,
    [0, 0.535, -4.44]
  );
  // Architectural Razvi × Millimeter showcase plinth on front wall (+Z)
  addMesh(
    featureGroup,
    trackGeo(new THREE.BoxGeometry(1.8, 0.92, 0.36)),
    matCabinetSecondary,
    [-2.8, 0.46, 3.25]
  );
  addMesh(
    featureGroup,
    trackGeo(new THREE.BoxGeometry(1.84, 0.04, 0.4)),
    matStoneTop,
    [-2.8, 0.94, 3.25]
  );
  shellGroup.add(featureGroup);

  root.add(shellGroup);

  // -------------------------------------------------------
  // 2. LUXURY MODULAR KITCHEN ZONE (-X / Back-Left Bay)
  // -------------------------------------------------------
  const kitchenGroup = new THREE.Group();

  // 2A. Rear Kitchen Wall Run (against Z = -3.75, X from -4.7 to -1.55)
  // Base cabinet row
  addMesh(
    kitchenGroup,
    trackGeo(new THREE.BoxGeometry(2.35, 0.1, 0.58)),
    matBlackMetal,
    [-2.65, 0.05, -3.72]
  );
  for (let i = 0; i < 3; i++) {
    const bx = -3.4 + i * 0.78;
    addMesh(
      kitchenGroup,
      trackGeo(new THREE.BoxGeometry(0.75, 0.76, 0.6)),
      matCabinetSecondary,
      [bx, 0.48, -3.7]
    );
    // Horizontal drawer seam & brushed bronze grip
    addMesh(
      kitchenGroup,
      trackGeo(new THREE.BoxGeometry(0.71, 0.014, 0.025)),
      matBronze,
      [bx, 0.72, -3.39]
    );
    addMesh(
      kitchenGroup,
      trackGeo(new THREE.BoxGeometry(0.71, 0.014, 0.025)),
      matBronze,
      [bx, 0.44, -3.39]
    );
  }

  // Quartz countertop + backsplash
  addMesh(
    kitchenGroup,
    trackGeo(new THREE.BoxGeometry(2.4, 0.045, 0.64)),
    matStoneTop,
    [-2.65, 0.885, -3.69]
  );
  addMesh(
    kitchenGroup,
    trackGeo(new THREE.BoxGeometry(2.4, 0.72, 0.03)),
    matStoneTop,
    [-2.65, 1.26, -3.99]
  );

  // Upper matte cashmere wall cabinets + under-cabinet LED task strip
  for (let i = 0; i < 3; i++) {
    const ux = -3.4 + i * 0.78;
    addMesh(
      kitchenGroup,
      trackGeo(new THREE.BoxGeometry(0.75, 0.92, 0.36)),
      matCabinetPrimary,
      [ux, 2.08, -3.82]
    );
  }
  addMesh(
    kitchenGroup,
    trackGeo(new THREE.BoxGeometry(2.3, 0.018, 0.025)),
    matWarmLed,
    [-2.65, 1.615, -3.72],
    [0, 0, 0],
    false,
    false
  );
  // Crown loft bulkhead above uppers
  addMesh(
    kitchenGroup,
    trackGeo(new THREE.BoxGeometry(2.4, 0.46, 0.38)),
    matCabinetSecondary,
    [-2.65, 2.8, -3.81]
  );

  // 2B. Tall Fluted Glass Pantry Tower (Left corner L-return, X = -4.35, Z from -3.6 to -1.7)
  addMesh(
    kitchenGroup,
    trackGeo(new THREE.BoxGeometry(0.68, 2.75, 2.2)),
    matCabinetSecondary,
    [-4.35, 1.38, -2.55]
  );
  // 2 Glass Display Doors + Bronze mullions + interior lit shelves
  for (let d = 0; d < 2; d++) {
    const dz = -3.05 + d * 0.95;
    // Recessed shelf bay glow
    for (let s = 0; s < 4; s++) {
      const sy = 0.72 + s * 0.52;
      addMesh(
        kitchenGroup,
        trackGeo(new THREE.BoxGeometry(0.54, 0.025, 0.86)),
        matCabinetSecondary,
        [-4.28, sy, dz]
      );
      addMesh(
        kitchenGroup,
        trackGeo(new THREE.BoxGeometry(0.02, 0.015, 0.82)),
        matWarmLed,
        [-4.04, sy - 0.02, dz],
        [0, 0, 0],
        false,
        false
      );
    }
    // Smoked glass door + bronze frame stiles
    addMesh(
      kitchenGroup,
      trackGeo(new THREE.BoxGeometry(0.025, 2.48, 0.88)),
      matSmokedGlass,
      [-3.98, 1.38, dz],
      [0, 0, 0],
      false,
      false
    );
    addMesh(
      kitchenGroup,
      trackGeo(new THREE.BoxGeometry(0.035, 2.52, 0.035)),
      matBronze,
      [-3.97, 1.38, dz - 0.43]
    );
    addMesh(
      kitchenGroup,
      trackGeo(new THREE.BoxGeometry(0.035, 2.52, 0.035)),
      matBronze,
      [-3.97, 1.38, dz + 0.43]
    );
  }

  // 2C. Central Monolith Waterfall Island (X = -2.45, Z = -0.35, rotated along Z)
  const islandGroup = new THREE.Group();
  islandGroup.position.set(-2.45, 0, -0.35);

  // Recessed shadow plinth
  addMesh(
    islandGroup,
    trackGeo(new THREE.BoxGeometry(1.02, 0.1, 2.42)),
    matBlackMetal,
    [0, 0.05, 0]
  );
  // Base fluted & matte cabinetry body
  addMesh(
    islandGroup,
    trackGeo(new THREE.BoxGeometry(0.96, 0.78, 2.44)),
    matCabinetSecondary,
    [-0.04, 0.49, 0]
  );
  // Front fluted architectural panel facing showroom center (+X)
  addMesh(
    islandGroup,
    trackGeo(new THREE.BoxGeometry(0.04, 0.76, 2.42)),
    matWoodFlute,
    [0.45, 0.49, 0]
  );
  // Mitered Waterfall Stone Top + Two Side Waterfall Slabs
  addMesh(
    islandGroup,
    trackGeo(new THREE.BoxGeometry(1.16, 0.055, 2.66)),
    matStoneTop,
    [0.04, 0.915, 0]
  );
  addMesh(
    islandGroup,
    trackGeo(new THREE.BoxGeometry(1.16, 0.91, 0.055)),
    matStoneTop,
    [0.04, 0.455, -1.305]
  );
  addMesh(
    islandGroup,
    trackGeo(new THREE.BoxGeometry(1.16, 0.91, 0.055)),
    matStoneTop,
    [0.04, 0.455, 1.305]
  );
  // Inset black glass induction hob & bronze trim
  addMesh(
    islandGroup,
    trackGeo(new THREE.BoxGeometry(0.56, 0.015, 0.78)),
    matBlackMetal,
    [0.04, 0.95, -0.55]
  );
  // Undermount sink basin + minimalist brushed bronze gooseneck faucet
  addMesh(
    islandGroup,
    trackGeo(new THREE.BoxGeometry(0.46, 0.02, 0.62)),
    matBlackMetal,
    [0.04, 0.946, 0.58]
  );
  addMesh(
    islandGroup,
    trackGeo(new THREE.CylinderGeometry(0.016, 0.018, 0.34, 14)),
    matBronze,
    [-0.22, 1.12, 0.58]
  );
  addMesh(
    islandGroup,
    trackGeo(new THREE.BoxGeometry(0.16, 0.024, 0.024)),
    matBronze,
    [-0.14, 1.28, 0.58]
  );

  // Two leather & blackened steel bar stools tucked neatly by island overhang
  for (let s = 0; s < 2; s++) {
    const sz = -0.52 + s * 0.98;
    const sx = 0.74;
    addMesh(
      islandGroup,
      trackGeo(new THREE.CylinderGeometry(0.18, 0.19, 0.06, 20)),
      matLeatherDark,
      [sx, 0.66, sz]
    );
    addMesh(
      islandGroup,
      trackGeo(new THREE.CylinderGeometry(0.02, 0.025, 0.64, 12)),
      matBlackMetal,
      [sx, 0.32, sz]
    );
    addMesh(
      islandGroup,
      trackGeo(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 20)),
      matBlackMetal,
      [sx, 0.01, sz]
    );
  }
  kitchenGroup.add(islandGroup);
  root.add(kitchenGroup);

  // -------------------------------------------------------
  // 3. LUXURY WALK-IN WARDROBE ZONE (+X / Right Bay)
  // -------------------------------------------------------
  const wardrobeGroup = new THREE.Group();

  // Raised oak/travertine dressing platform subtly framed with bronze
  addMesh(
    wardrobeGroup,
    trackGeo(new THREE.BoxGeometry(3.5, 0.02, 4.9)),
    matWallDark,
    [3.15, 0.01, -0.8],
    [0, 0, 0],
    false,
    true
  );

  // 3A. 4 Floor-to-Ceiling Architectural Glass Wardrobe Bays (along X = 4.25, Z from -3.1 to +1.3)
  const bayCount = 4;
  const bayWidth = 1.05;
  for (let b = 0; b < bayCount; b++) {
    const bz = -2.55 + b * (bayWidth + 0.04);
    const bay = new THREE.Group();
    bay.position.set(4.32, 0, bz);

    // Back panel & side partitions (smoked oak)
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.04, 2.75, bayWidth)),
      matCabinetSecondary,
      [0.32, 1.38, 0]
    );
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.68, 2.75, 0.03)),
      matCabinetSecondary,
      [0, 1.38, -bayWidth / 2 + 0.015]
    );
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.68, 2.75, 0.03)),
      matCabinetSecondary,
      [0, 1.38, bayWidth / 2 - 0.015]
    );
    // Top crown & plinth
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.7, 0.08, bayWidth)),
      matCabinetSecondary,
      [0, 2.72, 0]
    );
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.66, 0.08, bayWidth)),
      matBlackMetal,
      [0, 0.04, 0]
    );

    // Lower soft-close drawer bank (0.08 -> 0.72 height)
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.62, 0.62, bayWidth - 0.06)),
      matCabinetPrimary,
      [-0.02, 0.39, 0]
    );
    // Bronze drawer pull trims
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.02, 0.015, bayWidth - 0.14)),
      matBronze,
      [-0.335, 0.56, 0]
    );
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.02, 0.015, bayWidth - 0.14)),
      matBronze,
      [-0.335, 0.28, 0]
    );

    // Upper display shelves & illuminated hanging rail
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.6, 0.025, bayWidth - 0.06)),
      matCabinetSecondary,
      [0.0, 2.15, 0]
    );
    // Warm recessed vertical 3000K LED strip inside bay
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.025, 1.9, 0.025)),
      matWarmLed,
      [0.26, 1.72, -bayWidth / 2 + 0.05],
      [0, 0, 0],
      false,
      false
    );

    if (b % 2 === 0) {
      // Hanging rail + minimalist garment silhouettes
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
      // Folded linen shelves + bronze handbag display cubes
      for (let sh = 0; sh < 3; sh++) {
        const sy = 1.05 + sh * 0.36;
        addMesh(
          bay,
          trackGeo(new THREE.BoxGeometry(0.58, 0.024, bayWidth - 0.06)),
          matCabinetSecondary,
          [0, sy, 0]
        );
        addMesh(
          bay,
          trackGeo(new THREE.BoxGeometry(0.32, 0.14, 0.28)),
          matFabric,
          [0.04, sy + 0.08, -0.2]
        );
        addMesh(
          bay,
          trackGeo(new THREE.BoxGeometry(0.28, 0.18, 0.22)),
          matLeatherDark,
          [0.04, sy + 0.1, 0.22]
        );
      }
    }

    // Smoked Glass Front Door + Brushed Bronze Frame Stiles
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.022, 2.58, bayWidth - 0.08)),
      matSmokedGlass,
      [-0.35, 1.38, 0],
      [0, 0, 0],
      false,
      false
    );
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.032, 2.62, 0.032)),
      matBronze,
      [-0.355, 1.38, -bayWidth / 2 + 0.03]
    );
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.032, 2.62, 0.032)),
      matBronze,
      [-0.355, 1.38, bayWidth / 2 - 0.03]
    );
    // Sleek vertical bronze handle
    addMesh(
      bay,
      trackGeo(new THREE.BoxGeometry(0.025, 0.65, 0.018)),
      matBronze,
      [-0.38, 1.28, -bayWidth / 2 + 0.09]
    );

    wardrobeGroup.add(bay);
  }

  // 3B. Center Wardrobe Watch & Jewelry Display Island (X = 2.25, Z = -0.35)
  const dresserGroup = new THREE.Group();
  dresserGroup.position.set(2.25, 0, -0.35);

  addMesh(
    dresserGroup,
    trackGeo(new THREE.BoxGeometry(0.84, 0.08, 1.76)),
    matBlackMetal,
    [0, 0.04, 0]
  );
  addMesh(
    dresserGroup,
    trackGeo(new THREE.BoxGeometry(0.88, 0.68, 1.82)),
    matCabinetSecondary,
    [0, 0.42, 0]
  );
  // Fluted side panels
  addMesh(
    dresserGroup,
    trackGeo(new THREE.BoxGeometry(0.03, 0.66, 1.8)),
    matWoodFlute,
    [-0.45, 0.42, 0]
  );
  // Glass showcase drawer tray level + brushed bronze perimeter trim
  addMesh(
    dresserGroup,
    trackGeo(new THREE.BoxGeometry(0.88, 0.14, 1.82)),
    matBlackMetal,
    [0, 0.83, 0]
  );
  addMesh(
    dresserGroup,
    trackGeo(new THREE.BoxGeometry(0.9, 0.025, 1.84)),
    matBronze,
    [0, 0.9, 0]
  );
  addMesh(
    dresserGroup,
    trackGeo(new THREE.BoxGeometry(0.82, 0.02, 1.74)),
    matSmokedGlass,
    [0, 0.915, 0],
    [0, 0, 0],
    false,
    false
  );
  // Watch / accessory compartment grids inside showcase
  for (let w = 0; w < 4; w++) {
    addMesh(
      dresserGroup,
      trackGeo(new THREE.BoxGeometry(0.18, 0.05, 0.24)),
      matFabric,
      [-0.18, 0.86, -0.58 + w * 0.38]
    );
    addMesh(
      dresserGroup,
      trackGeo(new THREE.BoxGeometry(0.22, 0.06, 0.28)),
      matLeatherDark,
      [0.18, 0.86, -0.58 + w * 0.38]
    );
  }

  // Boucle Dressing Bench alongside island (Z = 1.15)
  addMesh(
    dresserGroup,
    trackGeo(new THREE.BoxGeometry(0.46, 0.16, 1.12)),
    matFabric,
    [0, 0.38, 1.62]
  );
  addMesh(
    dresserGroup,
    trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 12)),
    matBronze,
    [-0.16, 0.16, 1.22]
  );
  addMesh(
    dresserGroup,
    trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 12)),
    matBronze,
    [0.16, 0.16, 1.22]
  );
  addMesh(
    dresserGroup,
    trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 12)),
    matBronze,
    [-0.16, 0.16, 2.02]
  );
  addMesh(
    dresserGroup,
    trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.28, 12)),
    matBronze,
    [0.16, 0.16, 2.02]
  );

  wardrobeGroup.add(dresserGroup);
  root.add(wardrobeGroup);

  // Overhead Linear Architectural Track Lighting Bars
  for (const tx of [-2.45, 2.25]) {
    addMesh(
      root,
      trackGeo(new THREE.BoxGeometry(0.08, 0.06, 3.6)),
      matBlackMetal,
      [tx, 3.12, -0.9],
      [0, 0, 0],
      false,
      false
    );
    for (let l = 0; l < 3; l++) {
      addMesh(
        root,
        trackGeo(new THREE.CylinderGeometry(0.038, 0.042, 0.14, 12)),
        matBlackMetal,
        [tx, 3.04, -2.0 + l * 1.1],
        [0, 0, 0],
        false,
        false
      );
      addMesh(
        root,
        trackGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.02, 12)),
        matWarmLed,
        [tx, 2.97, -2.0 + l * 1.1],
        [0, 0, 0],
        false,
        false
      );
    }
  }

  const applyTheme = (themeId: ShowroomThemeId) => {
    const found = SHOWROOM_THEMES.find((t) => t.id === themeId) ?? SHOWROOM_THEMES[0];
    matCabinetPrimary.color.setHex(found.cabinetPrimary);
    matCabinetSecondary.color.setHex(found.cabinetSecondary);
    matWoodFlute.color.setHex(found.woodAccent);
    matStoneTop.color.setHex(found.stoneTop);
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return { root, applyTheme, dispose };
}
