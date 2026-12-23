import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Copy,
  Crosshair,
  Download,
  FileSpreadsheet,
  FileText,
  Grid,
  MessageCircle,
  Move,
  Plus,
  RotateCw,
  Ruler,
  Send,
  Share2,
  ShoppingBag,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { LanguageCode, UploadedFloorPlan } from '../data/catalogData';
import { APP_STRINGS } from '../data/i18n';
import {
  saveSharedLayoutToFirestore,
  SharedLayoutRecord,
} from '../services/studioDb';
import {
  buildWhatsAppQuoteUrl,
  computeCutListStats,
  downloadCutListCsv,
  downloadPdfBoq,
} from '../utils/boqGenerator';
const Layout3DPreviewModal = lazy(() =>
  import('./Layout3DPreviewModal').then((m) => ({
    default: m.Layout3DPreviewModal,
  }))
);

export interface CabinetTemplate {
  typeId: string;
  label: string;
  shortLabel: string;
  brand: 'Razvi Interior' | 'the Millimeter';
  widthMm: number;
  depthMm: number;
  heightMm: number;
  ratePerSqFt: number;
  defaultColor: string;
  category: string;
}

export interface PlacedModule {
  uid: string;
  typeId: string;
  label: string;
  shortLabel: string;
  xMm: number;
  yMm: number;
  widthMm: number;
  depthMm: number;
  heightMm: number;
  rotation: 0 | 90 | 180 | 270;
  color: string;
  ratePerSqFt: number;
}

export interface RoomZoneAnnotation {
  name: string;
  xMm: number;
  yMm: number;
  wMm: number;
  hMm: number;
}

export interface RoomPreset {
  id: 'whole-house' | 'l-kitchen' | 'walkin-wardrobe' | 'living-media';
  name: string;
  subtitle: string;
  widthMm: number;
  depthMm: number;
  zones?: RoomZoneAnnotation[];
  doors?: { xMm: number; yMm: number; widthMm: number; wall: 'top' | 'bottom' | 'left' | 'right' }[];
  windows?: { xMm: number; yMm: number; lengthMm: number; wall: 'top' | 'bottom' | 'left' | 'right' }[];
  initialModules: Omit<PlacedModule, 'uid'>[];
}

const FINISH_OPTIONS = [
  { name: 'Cashmere Matte', hex: '#D8CBB8' },
  { name: 'Smoked Walnut', hex: '#6D4C37' },
  { name: 'Charcoal Slate', hex: '#2D2C2A' },
  { name: 'Warm Clay', hex: '#A9927D' },
  { name: 'Burma Teak', hex: '#8A5A36' },
];

export const CABINET_PALETTE: CabinetTemplate[] = [
  {
    typeId: 'base-600',
    label: 'Base Kitchen Box',
    shortLabel: 'Base 600',
    brand: 'the Millimeter',
    widthMm: 600,
    depthMm: 600,
    heightMm: 850,
    ratePerSqFt: 1040,
    defaultColor: '#D8CBB8',
    category: 'Kitchen',
  },
  {
    typeId: 'drawer-900',
    label: 'Wide Drawer Unit',
    shortLabel: 'Drawers 900',
    brand: 'the Millimeter',
    widthMm: 900,
    depthMm: 600,
    heightMm: 850,
    ratePerSqFt: 1080,
    defaultColor: '#A9927D',
    category: 'Kitchen',
  },
  {
    typeId: 'tall-pantry',
    label: 'Tall Pantry Tower',
    shortLabel: 'Pantry',
    brand: 'the Millimeter',
    widthMm: 600,
    depthMm: 600,
    heightMm: 2100,
    ratePerSqFt: 1080,
    defaultColor: '#6D4C37',
    category: 'Kitchen',
  },
  {
    typeId: 'island-1800',
    label: 'Waterfall Island',
    shortLabel: 'Island',
    brand: 'the Millimeter',
    widthMm: 1800,
    depthMm: 900,
    heightMm: 900,
    ratePerSqFt: 1180,
    defaultColor: '#D8CBB8',
    category: 'Kitchen',
  },
  {
    typeId: 'corner-900',
    label: 'L-Corner Carousel',
    shortLabel: 'Corner',
    brand: 'the Millimeter',
    widthMm: 900,
    depthMm: 900,
    heightMm: 850,
    ratePerSqFt: 1060,
    defaultColor: '#A9927D',
    category: 'Kitchen',
  },
  {
    typeId: 'wardrobe-1200',
    label: 'Wardrobe Carcass',
    shortLabel: 'Wardrobe',
    brand: 'Razvi Interior',
    widthMm: 1200,
    depthMm: 600,
    heightMm: 2400,
    ratePerSqFt: 990,
    defaultColor: '#6D4C37',
    category: 'Bedroom',
  },
  {
    typeId: 'media-1800',
    label: 'Media TV Console',
    shortLabel: 'TV Unit',
    brand: 'Razvi Interior',
    widthMm: 1800,
    depthMm: 450,
    heightMm: 500,
    ratePerSqFt: 1100,
    defaultColor: '#2D2C2A',
    category: 'Living',
  },
  {
    typeId: 'vanity-1050',
    label: 'Floating Bath Vanity',
    shortLabel: 'Vanity',
    brand: 'Razvi Interior',
    widthMm: 1050,
    depthMm: 500,
    heightMm: 550,
    ratePerSqFt: 1190,
    defaultColor: '#8A5A36',
    category: 'Bath',
  },
];

const ROOM_PRESETS: RoomPreset[] = [
  {
    id: 'whole-house',
    name: 'Whole-House 3 BHK Plan',
    subtitle: '12,000 × 8,400 mm · Living, Kitchen, Master & Guest Suite',
    widthMm: 12000,
    depthMm: 8400,
    zones: [
      { name: 'Living & Media Hall', xMm: 0, yMm: 0, wMm: 6200, hMm: 4800 },
      { name: 'Modular Kitchen & Utility', xMm: 6200, yMm: 0, wMm: 5800, hMm: 4200 },
      { name: 'Master Suite & Walk-In', xMm: 0, yMm: 4800, wMm: 6200, hMm: 3600 },
      { name: 'Guest Bedroom & Bath', xMm: 6200, yMm: 4200, wMm: 5800, hMm: 4200 },
    ],
    doors: [{ xMm: 2400, yMm: 0, widthMm: 1000, wall: 'top' }],
    windows: [
      { xMm: 8000, yMm: 0, lengthMm: 2000, wall: 'top' },
      { xMm: 1600, yMm: 8400, lengthMm: 2200, wall: 'bottom' },
    ],
    initialModules: [
      {
        typeId: 'media-1800',
        label: 'Media TV Console',
        shortLabel: 'TV Unit',
        xMm: 200,
        yMm: 1500,
        widthMm: 2400,
        depthMm: 450,
        heightMm: 500,
        rotation: 90,
        color: '#2D2C2A',
        ratePerSqFt: 1100,
      },
      {
        typeId: 'corner-900',
        label: 'L-Corner Carousel',
        shortLabel: 'Corner',
        xMm: 10900,
        yMm: 200,
        widthMm: 900,
        depthMm: 900,
        heightMm: 850,
        rotation: 0,
        color: '#A9927D',
        ratePerSqFt: 1060,
      },
      {
        typeId: 'drawer-900',
        label: 'Wide Drawer Unit',
        shortLabel: 'Drawers 900',
        xMm: 9900,
        yMm: 200,
        widthMm: 950,
        depthMm: 600,
        heightMm: 850,
        rotation: 0,
        color: '#D8CBB8',
        ratePerSqFt: 1080,
      },
      {
        typeId: 'tall-pantry',
        label: 'Tall Pantry Tower',
        shortLabel: 'Pantry',
        xMm: 11200,
        yMm: 1200,
        widthMm: 600,
        depthMm: 600,
        heightMm: 2100,
        rotation: 0,
        color: '#6D4C37',
        ratePerSqFt: 1080,
      },
      {
        typeId: 'island-1800',
        label: 'Waterfall Island',
        shortLabel: 'Island',
        xMm: 7400,
        yMm: 2000,
        widthMm: 1800,
        depthMm: 900,
        heightMm: 900,
        rotation: 0,
        color: '#D8CBB8',
        ratePerSqFt: 1180,
      },
      {
        typeId: 'wardrobe-1200',
        label: 'Wardrobe Carcass',
        shortLabel: 'Wardrobe',
        xMm: 200,
        yMm: 5000,
        widthMm: 2400,
        depthMm: 600,
        heightMm: 2400,
        rotation: 0,
        color: '#6D4C37',
        ratePerSqFt: 990,
      },
      {
        typeId: 'wardrobe-1200',
        label: 'Wardrobe Carcass',
        shortLabel: 'Wardrobe',
        xMm: 9400,
        yMm: 4400,
        widthMm: 2200,
        depthMm: 600,
        heightMm: 2400,
        rotation: 0,
        color: '#A9927D',
        ratePerSqFt: 990,
      },
      {
        typeId: 'vanity-1050',
        label: 'Floating Bath Vanity',
        shortLabel: 'Vanity',
        xMm: 10700,
        yMm: 7600,
        widthMm: 1050,
        depthMm: 500,
        heightMm: 550,
        rotation: 0,
        color: '#8A5A36',
        ratePerSqFt: 1190,
      },
    ],
  },
  {
    id: 'l-kitchen',
    name: 'Modular L-Kitchen + Island',
    subtitle: '4,600 × 3,600 mm · Precision Kitchen Layout',
    widthMm: 4600,
    depthMm: 3600,
    doors: [{ xMm: 200, yMm: 3600, widthMm: 900, wall: 'bottom' }],
    windows: [{ xMm: 1500, yMm: 0, lengthMm: 1600, wall: 'top' }],
    initialModules: [
      {
        typeId: 'corner-900',
        label: 'L-Corner Carousel',
        shortLabel: 'Corner',
        xMm: 50,
        yMm: 50,
        widthMm: 900,
        depthMm: 900,
        heightMm: 850,
        rotation: 0,
        color: '#A9927D',
        ratePerSqFt: 1060,
      },
      {
        typeId: 'drawer-900',
        label: 'Wide Drawer Unit',
        shortLabel: 'Drawers 900',
        xMm: 950,
        yMm: 50,
        widthMm: 1000,
        depthMm: 600,
        heightMm: 850,
        rotation: 0,
        color: '#D8CBB8',
        ratePerSqFt: 1080,
      },
      {
        typeId: 'base-600',
        label: 'Base Kitchen Box',
        shortLabel: 'Base 600',
        xMm: 1950,
        yMm: 50,
        widthMm: 800,
        depthMm: 600,
        heightMm: 850,
        rotation: 0,
        color: '#D8CBB8',
        ratePerSqFt: 1040,
      },
      {
        typeId: 'tall-pantry',
        label: 'Tall Pantry Tower',
        shortLabel: 'Pantry',
        xMm: 2750,
        yMm: 50,
        widthMm: 650,
        depthMm: 600,
        heightMm: 2100,
        rotation: 0,
        color: '#6D4C37',
        ratePerSqFt: 1080,
      },
      {
        typeId: 'base-600',
        label: 'Base Kitchen Box',
        shortLabel: 'Base 600',
        xMm: 50,
        yMm: 950,
        widthMm: 600,
        depthMm: 900,
        heightMm: 850,
        rotation: 0,
        color: '#D8CBB8',
        ratePerSqFt: 1040,
      },
      {
        typeId: 'island-1800',
        label: 'Waterfall Island',
        shortLabel: 'Island',
        xMm: 1550,
        yMm: 1750,
        widthMm: 1850,
        depthMm: 900,
        heightMm: 900,
        rotation: 0,
        color: '#D8CBB8',
        ratePerSqFt: 1180,
      },
    ],
  },
  {
    id: 'walkin-wardrobe',
    name: 'Master Walk-In Wardrobe',
    subtitle: '3,800 × 2,800 mm · Dual-Wall Dressing Suite',
    widthMm: 3800,
    depthMm: 2800,
    doors: [{ xMm: 1450, yMm: 2800, widthMm: 900, wall: 'bottom' }],
    windows: [{ xMm: 1300, yMm: 0, lengthMm: 1200, wall: 'top' }],
    initialModules: [
      {
        typeId: 'wardrobe-1200',
        label: 'Wardrobe Carcass',
        shortLabel: 'Wardrobe',
        xMm: 50,
        yMm: 50,
        widthMm: 600,
        depthMm: 1800,
        heightMm: 2400,
        rotation: 0,
        color: '#6D4C37',
        ratePerSqFt: 990,
      },
      {
        typeId: 'wardrobe-1200',
        label: 'Wardrobe Carcass',
        shortLabel: 'Wardrobe',
        xMm: 3150,
        yMm: 50,
        widthMm: 600,
        depthMm: 1800,
        heightMm: 2400,
        rotation: 0,
        color: '#6D4C37',
        ratePerSqFt: 990,
      },
      {
        typeId: 'drawer-900',
        label: 'Center Watch Island',
        shortLabel: 'Island Unit',
        xMm: 1300,
        yMm: 1050,
        widthMm: 1200,
        depthMm: 650,
        heightMm: 900,
        rotation: 0,
        color: '#A9927D',
        ratePerSqFt: 1080,
      },
    ],
  },
  {
    id: 'living-media',
    name: 'Living Room & Media Wall',
    subtitle: '5,400 × 4,200 mm · Console & Lounge Layout',
    widthMm: 5400,
    depthMm: 4200,
    doors: [{ xMm: 4200, yMm: 4200, widthMm: 950, wall: 'bottom' }],
    windows: [{ xMm: 5400, yMm: 1000, lengthMm: 2000, wall: 'right' }],
    initialModules: [
      {
        typeId: 'media-1800',
        label: 'Media TV Console',
        shortLabel: 'TV Console',
        xMm: 1200,
        yMm: 50,
        widthMm: 2800,
        depthMm: 450,
        heightMm: 500,
        rotation: 0,
        color: '#2D2C2A',
        ratePerSqFt: 1100,
      },
      {
        typeId: 'tall-pantry',
        label: 'Display Crockery Unit',
        shortLabel: 'Display',
        xMm: 550,
        yMm: 50,
        widthMm: 600,
        depthMm: 450,
        heightMm: 2100,
        rotation: 0,
        color: '#6D4C37',
        ratePerSqFt: 1080,
      },
    ],
  },
];

interface RoomLayoutVisualizerProps {
  language: LanguageCode;
  uploadedFloorPlan: UploadedFloorPlan | null;
  externalLayout: SharedLayoutRecord | null;
  onUploadFloorPlan: (file: File) => void;
  onClearFloorPlan: () => void;
  onSharedLayoutCreated: (layoutId: string | null) => void;
  onShowToast: (msg: string) => void;
  onSendLayoutToEstimate: (summary: {
    roomName: string;
    totalSqFt: number;
    indicativeAmount: number;
    moduleCount: number;
  }) => void;
  onRequestCncQuote: (subject: string) => void;
}

const SNAP_MM = 50;

const snap = (value: number) => Math.round(value / SNAP_MM) * SNAP_MM;

const createUid = () =>
  `mod-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

const formatDimension = (mm: number, unit: 'mm' | 'ft') => {
  if (unit === 'mm') return `${mm.toLocaleString('en-IN')} mm`;
  const totalInches = mm / 25.4;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  return `${feet}' ${inches}"`;
};

const moduleAreaSqFt = (mod: PlacedModule) => {
  const effectiveW = mod.rotation === 90 || mod.rotation === 270 ? mod.depthMm : mod.widthMm;
  const elevationSqMm = effectiveW * mod.heightMm;
  return Math.max(4, Math.round(elevationSqMm / 92903));
};

export const RoomLayoutVisualizer: React.FC<RoomLayoutVisualizerProps> = ({
  language,
  uploadedFloorPlan,
  externalLayout,
  onUploadFloorPlan,
  onClearFloorPlan,
  onSharedLayoutCreated,
  onShowToast,
  onSendLayoutToEstimate,
  onRequestCncQuote,
}) => {
  const s = APP_STRINGS[language];
  const [presetId, setPresetId] = useState<RoomPreset['id']>('whole-house');
  const activePreset = useMemo(
    () => ROOM_PRESETS.find((p) => p.id === presetId) || ROOM_PRESETS[0],
    [presetId]
  );

  const [roomWidthMm, setRoomWidthMm] = useState(activePreset.widthMm);
  const [roomDepthMm, setRoomDepthMm] = useState(activePreset.depthMm);
  const [modules, setModules] = useState<PlacedModule[]>(() =>
    activePreset.initialModules.map((m) => ({ ...m, uid: createUid() }))
  );
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [unit, setUnit] = useState<'mm' | 'ft'>('mm');
  const [showGrid, setShowGrid] = useState(true);
  const [underlayOpacity, setUnderlayOpacity] = useState(0.55);

  // 2-Point Scale Calibration State
  const [calibrating, setCalibrating] = useState(false);
  const [calPoints, setCalPoints] = useState<{ xMm: number; yMm: number }[]>([]);
  const [knownLengthMm, setKnownLengthMm] = useState('3000');

  // 3D Preview & Shareable Link State
  const [preview3DOpen, setPreview3DOpen] = useState(false);
  const [savingShare, setSavingShare] = useState(false);
  const [sharedUrl, setSharedUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!externalLayout) return;
    setPresetId(externalLayout.presetId);
    setRoomWidthMm(externalLayout.roomWidthMm);
    setRoomDepthMm(externalLayout.roomDepthMm);
    setModules(
      externalLayout.modules.map((m) => ({
        ...m,
        uid: createUid(),
      }))
    );
    setSelectedUid(null);
  }, [externalLayout]);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragStateRef = useRef<{
    uid: string;
    offsetXMm: number;
    offsetYMm: number;
  } | null>(null);

  const handleSwitchPreset = (nextId: RoomPreset['id']) => {
    const next = ROOM_PRESETS.find((p) => p.id === nextId);
    if (!next) return;
    setPresetId(nextId);
    setRoomWidthMm(next.widthMm);
    setRoomDepthMm(next.depthMm);
    setModules(next.initialModules.map((m) => ({ ...m, uid: createUid() })));
    setSelectedUid(null);
    setSharedUrl(null);
    setCalibrating(false);
    setCalPoints([]);
    onSharedLayoutCreated(null);
  };

  const getEffectiveFootprint = (mod: Pick<PlacedModule, 'widthMm' | 'depthMm' | 'rotation'>) => {
    const rotated = mod.rotation === 90 || mod.rotation === 270;
    return {
      w: rotated ? mod.depthMm : mod.widthMm,
      d: rotated ? mod.widthMm : mod.depthMm,
    };
  };

  const clampToRoom = (
    xMm: number,
    yMm: number,
    wMm: number,
    dMm: number
  ) => ({
    xMm: Math.max(0, Math.min(roomWidthMm - wMm, snap(xMm))),
    yMm: Math.max(0, Math.min(roomDepthMm - dMm, snap(yMm))),
  });

  const clientToRoomMm = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { xMm: 0, yMm: 0 };
    const rect = svg.getBoundingClientRect();
    const padX = 500;
    const padY = 500;
    const viewW = roomWidthMm + padX * 2;
    const viewH = roomDepthMm + padY * 2;
    const relX = (clientX - rect.left) / rect.width;
    const relY = (clientY - rect.top) / rect.height;
    return {
      xMm: relX * viewW - padX,
      yMm: relY * viewH - padY,
    };
  };

  const handleAddTemplateAt = (
    template: CabinetTemplate,
    dropX?: number,
    dropY?: number
  ) => {
    const targetX =
      dropX !== undefined ? dropX - template.widthMm / 2 : roomWidthMm / 2 - template.widthMm / 2;
    const targetY =
      dropY !== undefined ? dropY - template.depthMm / 2 : roomDepthMm / 2 - template.depthMm / 2;

    const clamped = clampToRoom(targetX, targetY, template.widthMm, template.depthMm);
    const created: PlacedModule = {
      uid: createUid(),
      typeId: template.typeId,
      label: template.label,
      shortLabel: template.shortLabel,
      xMm: clamped.xMm,
      yMm: clamped.yMm,
      widthMm: template.widthMm,
      depthMm: template.depthMm,
      heightMm: template.heightMm,
      rotation: 0,
      color: template.defaultColor,
      ratePerSqFt: template.ratePerSqFt,
    };
    setModules((prev) => [...prev, created]);
    setSelectedUid(created.uid);
  };

  const handleSvgDrop = (e: React.DragEvent<SVGSVGElement>) => {
    e.preventDefault();
    const typeId = e.dataTransfer.getData('application/cabinet-type');
    if (!typeId) return;
    const template = CABINET_PALETTE.find((c) => c.typeId === typeId);
    if (!template) return;
    const coords = clientToRoomMm(e.clientX, e.clientY);
    handleAddTemplateAt(template, coords.xMm, coords.yMm);
  };

  const handleModulePointerDown = (
    e: React.PointerEvent<SVGGElement>,
    mod: PlacedModule
  ) => {
    e.stopPropagation();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    setSelectedUid(mod.uid);
    const coords = clientToRoomMm(e.clientX, e.clientY);
    dragStateRef.current = {
      uid: mod.uid,
      offsetXMm: coords.xMm - mod.xMm,
      offsetYMm: coords.yMm - mod.yMm,
    };
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragStateRef.current;
    if (!drag) return;
    const coords = clientToRoomMm(e.clientX, e.clientY);
    setModules((prev) =>
      prev.map((m) => {
        if (m.uid !== drag.uid) return m;
        const fp = getEffectiveFootprint(m);
        const clamped = clampToRoom(
          coords.xMm - drag.offsetXMm,
          coords.yMm - drag.offsetYMm,
          fp.w,
          fp.d
        );
        return { ...m, xMm: clamped.xMm, yMm: clamped.yMm };
      })
    );
  };

  const handleSvgPointerUp = () => {
    dragStateRef.current = null;
  };

  const selectedModule = useMemo(
    () => modules.find((m) => m.uid === selectedUid) || null,
    [modules, selectedUid]
  );

  const rotateSelected = () => {
    if (!selectedModule) return;
    setModules((prev) =>
      prev.map((m) => {
        if (m.uid !== selectedModule.uid) return m;
        const nextRot = ((m.rotation + 90) % 360) as PlacedModule['rotation'];
        const fp = getEffectiveFootprint({
          widthMm: m.widthMm,
          depthMm: m.depthMm,
          rotation: nextRot,
        });
        const clamped = clampToRoom(m.xMm, m.yMm, fp.w, fp.d);
        return { ...m, rotation: nextRot, xMm: clamped.xMm, yMm: clamped.yMm };
      })
    );
  };

  const adjustSelectedSize = (dw: number, dd: number) => {
    if (!selectedModule) return;
    setModules((prev) =>
      prev.map((m) => {
        if (m.uid !== selectedModule.uid) return m;
        const nextW = Math.max(300, Math.min(3600, m.widthMm + dw));
        const nextD = Math.max(300, Math.min(1500, m.depthMm + dd));
        const fp = getEffectiveFootprint({
          widthMm: nextW,
          depthMm: nextD,
          rotation: m.rotation,
        });
        const clamped = clampToRoom(m.xMm, m.yMm, fp.w, fp.d);
        return {
          ...m,
          widthMm: nextW,
          depthMm: nextD,
          xMm: clamped.xMm,
          yMm: clamped.yMm,
        };
      })
    );
  };

  const duplicateSelected = () => {
    if (!selectedModule) return;
    const fp = getEffectiveFootprint(selectedModule);
    const clamped = clampToRoom(
      selectedModule.xMm + 150,
      selectedModule.yMm + 150,
      fp.w,
      fp.d
    );
    const copy: PlacedModule = {
      ...selectedModule,
      uid: createUid(),
      xMm: clamped.xMm,
      yMm: clamped.yMm,
    };
    setModules((prev) => [...prev, copy]);
    setSelectedUid(copy.uid);
  };

  const deleteSelected = () => {
    if (!selectedModule) return;
    setModules((prev) => prev.filter((m) => m.uid !== selectedModule.uid));
    setSelectedUid(null);
  };

  const layoutStats = useMemo(() => {
    const totalSqFt = modules.reduce((sum, m) => sum + moduleAreaSqFt(m), 0);
    const indicativeAmount = modules.reduce(
      (sum, m) => sum + moduleAreaSqFt(m) * Math.min(1190, m.ratePerSqFt),
      0
    );
    const avgRate = totalSqFt > 0 ? Math.round(indicativeAmount / totalSqFt) : 0;
    return { totalSqFt, indicativeAmount, avgRate };
  }, [modules]);

  const cutListStats = useMemo(() => computeCutListStats(modules), [modules]);

  const handleApplyScaleCalibration = () => {
    if (calPoints.length !== 2) return;
    const dx = calPoints[1].xMm - calPoints[0].xMm;
    const dy = calPoints[1].yMm - calPoints[0].yMm;
    const drawnDist = Math.hypot(dx, dy);
    const targetDist = Number(knownLengthMm);
    if (drawnDist < 20 || !Number.isFinite(targetDist) || targetDist < 100) {
      onShowToast('Pick two points farther apart and enter length >= 100 mm.');
      return;
    }
    const factor = targetDist / drawnDist;
    const nextW = Math.max(1800, Math.min(24000, Math.round((roomWidthMm * factor) / 50) * 50));
    const nextD = Math.max(1800, Math.min(24000, Math.round((roomDepthMm * factor) / 50) * 50));
    setRoomWidthMm(nextW);
    setRoomDepthMm(nextD);
    setCalibrating(false);
    setCalPoints([]);
    onShowToast(`Calibrated floorplan scale to ${nextW} × ${nextD} mm.`);
  };

  const handleSaveAndShare = async () => {
    setSavingShare(true);
    try {
      const id = await saveSharedLayoutToFirestore({
        presetId,
        roomName: activePreset.name,
        roomWidthMm,
        roomDepthMm,
        totalSqFt: layoutStats.totalSqFt,
        indicativeAmount: layoutStats.indicativeAmount,
        modules: modules.map(({ uid: _uid, ...rest }) => rest),
      });
      const url = `${window.location.origin}${window.location.pathname}?layout=${id}`;
      setSharedUrl(url);
      onSharedLayoutCreated(id);
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url).catch(() => {});
      }
      onShowToast(`Saved & copied shareable 2D layout link (${id}).`);
    } catch {
      onShowToast('Unable to save layout to cloud right now.');
    } finally {
      setSavingShare(false);
    }
  };

  const handleExportPlan = () => {
    const lines = [
      `RAZVI INTERIOR × THE MILLIMETER — 2D ROOM LAYOUT SPEC`,
      `Layout: ${activePreset.name} (${roomWidthMm} × ${roomDepthMm} mm)`,
      `Total Modules: ${modules.length} | Estimated Area: ${layoutStats.totalSqFt} sq.ft`,
      `Indicative Estimate (Below Rs 1,200/sq.ft): INR ${layoutStats.indicativeAmount.toLocaleString('en-IN')}`,
      `Note: Final pricing finalized privately after site visit & discussion.`,
      '',
      ...modules.map(
        (m, idx) =>
          `${idx + 1}. ${m.label} — ${m.widthMm}×${m.depthMm}×${m.heightMm} mm | Pos: (${m.xMm}, ${m.yMm}) mm | Rot: ${m.rotation}°`
      ),
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `2D-Layout-${activePreset.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const padX = 500;
  const padY = 500;
  const viewBox = `${-padX} ${-padY} ${roomWidthMm + padX * 2} ${roomDepthMm + padY * 2}`;
  const gridStep = roomWidthMm > 6000 ? 1000 : 500;

  return (
    <section
      id="room-planner"
      className="border-t border-borderlight bg-strip py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Top Heading + Whole-House & Room Preset Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1.5">
              {s.plannerKicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-charcoal mb-2">
              {s.plannerHeading}
            </h2>
            <p className="text-sm text-charcoal/75">
              {s.plannerSubheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ROOM_PRESETS.map((preset) => {
              const active = preset.id === presetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSwitchPreset(preset.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-[2px] border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-charcoal text-white border-charcoal'
                      : 'bg-white text-charcoal/80 border-borderlight hover:border-bronze'
                  }`}
                >
                  {preset.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Interactive Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: Draggable Cabinet Library */}
          <aside className="lg:col-span-3 bg-white border border-borderlight rounded-[3px] p-4 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between border-b border-borderlight pb-2.5 mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal">
                  Modular Cabinets
                </h3>
                <span className="text-[11px] font-mono text-charcoal/65">
                  Drag or + Add
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-[360px] lg:max-h-[430px] overflow-y-auto pr-0.5">
                {CABINET_PALETTE.map((item) => (
                  <div
                    key={item.typeId}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/cabinet-type', item.typeId);
                    }}
                    className="group border border-borderlight hover:border-bronze bg-strip/60 hover:bg-white rounded-[2px] p-2.5 flex items-center justify-between gap-2 cursor-grab active:cursor-grabbing transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-4 h-4 rounded-[2px] border border-charcoal/25 shrink-0"
                        style={{ backgroundColor: item.defaultColor }}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-charcoal truncate">
                          {item.label}
                        </div>
                        <div className="font-mono text-[10px] text-charcoal/65 tabular-nums">
                          {item.widthMm}×{item.depthMm} mm · ₹{item.ratePerSqFt}/sf
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddTemplateAt(item)}
                      aria-label={`Add ${item.label} to room`}
                      className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center bg-white border border-borderlight hover:border-charcoal text-charcoal rounded-[2px] shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-borderlight pt-3 text-[11px] text-charcoal/60 leading-relaxed">
              Tip: Drag any module from above directly into the blueprint, or click a placed
              cabinet to resize, rotate, or change finishes.
            </div>
          </aside>

          {/* Center: 2D Architectural Blueprint SVG Canvas */}
          <div className="lg:col-span-6 bg-white border border-borderlight rounded-[3px] flex flex-col overflow-hidden">
            {/* Canvas Toolbar */}
            <div className="px-4 py-2.5 border-b border-borderlight bg-strip/70 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3 text-xs">
                <span className="font-semibold text-charcoal">{activePreset.name}</span>
                <span className="font-mono text-charcoal/65 tabular-nums hidden sm:inline">
                  {formatDimension(roomWidthMm, unit)} × {formatDimension(roomDepthMm, unit)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".png,.jpg,.jpeg,.webp,.svg,.pdf,.dwg,.dxf"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onUploadFloorPlan(file);
                    e.target.value = '';
                  }}
                  className="sr-only"
                  aria-label="Upload architectural floor plan"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className={`inline-flex items-center gap-1 min-h-[36px] sm:min-h-[30px] px-2.5 py-1.5 border text-[11px] font-semibold rounded-[2px] cursor-pointer ${
                    uploadedFloorPlan
                      ? 'bg-[#7D5A2E] text-white border-bronze'
                      : 'bg-white text-charcoal border-borderlight hover:border-bronze'
                  }`}
                >
                  <Upload className="w-3 h-3" />
                  <span>{uploadedFloorPlan ? 'Replace Plan' : 'Upload Floor Plan'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreview3DOpen(true)}
                  disabled={modules.length === 0}
                  className="inline-flex items-center gap-1 min-h-[36px] sm:min-h-[30px] px-2.5 py-1.5 bg-charcoal hover:bg-bronze-dark disabled:opacity-45 text-white text-[11px] font-semibold rounded-[2px] cursor-pointer"
                >
                  <Box className="w-3 h-3 text-bronze" />
                  <span>Preview 3D</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleSaveAndShare()}
                  disabled={savingShare || modules.length === 0}
                  className="inline-flex items-center gap-1 min-h-[36px] sm:min-h-[30px] px-2.5 py-1.5 bg-white border border-borderlight hover:border-bronze text-[11px] font-semibold text-charcoal rounded-[2px] cursor-pointer"
                >
                  <Share2 className="w-3 h-3 text-bronze-dark" />
                  <span>{savingShare ? 'Saving...' : 'Share Link'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUnit((u) => (u === 'mm' ? 'ft' : 'mm'))}
                  className="inline-flex items-center gap-1 min-h-[36px] sm:min-h-[30px] px-2.5 py-1.5 bg-white border border-borderlight hover:border-charcoal text-[11px] font-mono rounded-[2px] cursor-pointer"
                >
                  <Ruler className="w-3 h-3" />
                  <span>{unit.toUpperCase()}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowGrid((g) => !g)}
                  className={`inline-flex items-center gap-1 min-h-[36px] sm:min-h-[30px] px-2.5 py-1.5 border text-[11px] font-medium rounded-[2px] cursor-pointer ${
                    showGrid
                      ? 'bg-charcoal text-white border-charcoal'
                      : 'bg-white text-charcoal border-borderlight'
                  }`}
                >
                  <Grid className="w-3 h-3" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchPreset(presetId)}
                  className="inline-flex items-center min-h-[36px] sm:min-h-[30px] px-2.5 py-1.5 bg-white border border-borderlight hover:border-charcoal text-[11px] font-medium rounded-[2px] cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModules([]);
                    setSelectedUid(null);
                    setSharedUrl(null);
                    setCalibrating(false);
                    setCalPoints([]);
                    onSharedLayoutCreated(null);
                  }}
                  className="inline-flex items-center min-h-[36px] sm:min-h-[30px] px-2.5 py-1.5 bg-white border border-borderlight hover:border-red-600 hover:text-red-700 text-[11px] font-medium rounded-[2px] cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Shareable Cross-Device URL Bar */}
            {sharedUrl && (
              <div className="px-4 py-2 border-b border-borderlight bg-strip flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[11px] text-charcoal truncate max-w-[60%]">
                  Share link: {sharedUrl}
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      void navigator.clipboard?.writeText(sharedUrl);
                      onShowToast('Copied layout URL to clipboard.');
                    }}
                    className="px-2.5 py-1 bg-charcoal text-white text-[11px] font-semibold rounded-[2px] cursor-pointer whitespace-nowrap"
                  >
                    Copy Link
                  </button>
                  <a
                    href={buildWhatsAppQuoteUrl({
                      scope: `2D Floor Plan Layout — ${activePreset.name}`,
                      dimensions: `${roomWidthMm} x ${roomDepthMm} mm`,
                      modulesCount: modules.length,
                      totalSqFt: layoutStats.totalSqFt,
                      indicativeTotal: layoutStats.indicativeAmount,
                      floorPlanName: uploadedFloorPlan?.name,
                      sharedLayoutUrl: sharedUrl,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#1F6E43] hover:bg-[#185735] text-white text-[11px] font-semibold rounded-[2px] whitespace-nowrap"
                  >
                    <MessageCircle className="w-3 h-3" />
                    <span>Share via WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {/* Uploaded Floor Plan Bar & 2-Point Scale Calibrator */}
            {uploadedFloorPlan && (
              <div className="px-4 py-2 border-b border-borderlight bg-white flex flex-col gap-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-3.5 h-3.5 text-bronze-dark shrink-0" />
                    <span className="font-medium text-charcoal truncate max-w-[160px] sm:max-w-[220px]">
                      {uploadedFloorPlan.name}
                    </span>
                    <span className="font-mono text-[11px] text-charcoal/65 tabular-nums shrink-0">
                      {uploadedFloorPlan.sizeLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    {uploadedFloorPlan.isImage && uploadedFloorPlan.previewUrl ? (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setCalibrating((prev) => !prev);
                            setCalPoints([]);
                          }}
                          className={`inline-flex items-center gap-1 min-h-[36px] sm:min-h-[30px] px-2.5 py-1.5 border rounded-[2px] text-[11px] font-semibold cursor-pointer ${
                            calibrating
                              ? 'bg-[#7D5A2E] text-white border-bronze'
                              : 'bg-strip text-charcoal border-borderlight hover:border-bronze'
                          }`}
                        >
                          <Crosshair className="w-3 h-3" />
                          <span>{calibrating ? 'Cancel Scale' : 'Calibrate Scale'}</span>
                        </button>
                        <label className="flex items-center gap-1.5 text-[11px] text-charcoal/70">
                          <span>Opacity</span>
                          <input
                            type="range"
                            min={0.15}
                            max={0.95}
                            step={0.05}
                            value={underlayOpacity}
                            onChange={(e) => setUnderlayOpacity(Number(e.target.value))}
                            aria-label="Blueprint underlay opacity"
                            className="w-16 accent-[#B58C52] cursor-pointer"
                          />
                        </label>
                      </>
                    ) : (
                      <span className="text-[11px] text-bronze-dark font-medium">
                        Attached for CAD / BOQ Review
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setCalibrating(false);
                        setCalPoints([]);
                        onClearFloorPlan();
                      }}
                      aria-label="Remove uploaded floor plan"
                      className="p-2 min-w-[32px] min-h-[32px] inline-flex items-center justify-center text-charcoal/65 hover:text-red-700 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {calibrating && (
                  <div className="bg-strip border border-bronze/50 rounded-[2px] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="text-charcoal font-medium">
                      {calPoints.length === 0
                        ? 'Step 1: Click start point of a known wall on your blueprint.'
                        : calPoints.length === 1
                        ? 'Step 2: Click end point of that wall.'
                        : 'Step 3: Enter actual wall length (mm) and apply:'}
                    </span>
                    {calPoints.length === 2 && (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          min={200}
                          max={25000}
                          step={50}
                          value={knownLengthMm}
                          onChange={(e) => setKnownLengthMm(e.target.value)}
                          aria-label="Real-world length in millimeters"
                          className="w-24 bg-white border border-borderlight rounded-[2px] px-2 py-1 font-mono text-xs"
                        />
                        <span className="font-mono text-charcoal/65">mm</span>
                        <button
                          type="button"
                          onClick={handleApplyScaleCalibration}
                          className="px-2.5 py-1 bg-charcoal text-white font-semibold rounded-[2px] cursor-pointer"
                        >
                          Apply Scale
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Interactive SVG CAD Floorplan */}
            <div className="relative flex-1 min-h-[280px] sm:min-h-[420px] bg-[#FAF9F6] select-none touch-none">
              <svg
                ref={svgRef}
                viewBox={viewBox}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleSvgDrop}
                onPointerMove={handleSvgPointerMove}
                onPointerUp={handleSvgPointerUp}
                onClick={(e) => {
                  if (calibrating) {
                    const pt = clientToRoomMm(e.clientX, e.clientY);
                    setCalPoints((prev) => (prev.length >= 2 ? [pt] : [...prev, pt]));
                    return;
                  }
                  setSelectedUid(null);
                }}
                className={`w-full h-full block ${calibrating ? 'cursor-crosshair' : ''}`}
                role="img"
                aria-label="Interactive 2D Room Floorplan Canvas"
              >
                {/* Uploaded Architectural Image Underlay */}
                {uploadedFloorPlan?.isImage && uploadedFloorPlan.previewUrl && (
                  <image
                    href={uploadedFloorPlan.previewUrl}
                    x={0}
                    y={0}
                    width={roomWidthMm}
                    height={roomDepthMm}
                    preserveAspectRatio="xMidYMid meet"
                    opacity={underlayOpacity}
                  />
                )}

                {/* Grid Lines */}
                {showGrid && (
                  <g stroke="#E5E3DE" strokeWidth={roomWidthMm > 6000 ? 12 : 6}>
                    {Array.from({
                      length: Math.floor(roomWidthMm / gridStep) + 1,
                    }).map((_, i) => {
                      const x = i * gridStep;
                      return <line key={`gx-${x}`} x1={x} y1={0} x2={x} y2={roomDepthMm} />;
                    })}
                    {Array.from({
                      length: Math.floor(roomDepthMm / gridStep) + 1,
                    }).map((_, i) => {
                      const y = i * gridStep;
                      return <line key={`gy-${y}`} x1={0} y1={y} x2={roomWidthMm} y2={y} />;
                    })}
                  </g>
                )}

                {/* Whole-House Zone Partitions */}
                {activePreset.zones?.map((z) => (
                  <g key={z.name}>
                    <rect
                      x={z.xMm}
                      y={z.yMm}
                      width={z.wMm}
                      height={z.hMm}
                      fill="none"
                      stroke="#C9C4BA"
                      strokeDasharray="120 80"
                      strokeWidth={24}
                    />
                    <text
                      x={z.xMm + z.wMm / 2}
                      y={z.yMm + z.hMm / 2}
                      textAnchor="middle"
                      fill="#9E9A90"
                      fontSize={240}
                      fontWeight={600}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      pointerEvents="none"
                    >
                      {z.name}
                    </text>
                  </g>
                ))}

                {/* Outer Architectural Walls */}
                <rect
                  x={0}
                  y={0}
                  width={roomWidthMm}
                  height={roomDepthMm}
                  fill="rgba(255,255,255,0.45)"
                  stroke="#1C1B19"
                  strokeWidth={roomWidthMm > 6000 ? 75 : 42}
                />

                {/* Windows */}
                {activePreset.windows?.map((win, idx) => {
                  const isHoriz = win.wall === 'top' || win.wall === 'bottom';
                  return (
                    <line
                      key={`win-${idx}`}
                      x1={win.xMm}
                      y1={win.yMm}
                      x2={isHoriz ? win.xMm + win.lengthMm : win.xMm}
                      y2={isHoriz ? win.yMm : win.yMm + win.lengthMm}
                      stroke="#60B6F5"
                      strokeWidth={roomWidthMm > 6000 ? 90 : 52}
                    />
                  );
                })}

                {/* Doors */}
                {activePreset.doors?.map((door, idx) => (
                  <g key={`door-${idx}`}>
                    <line
                      x1={door.xMm}
                      y1={door.yMm}
                      x2={door.xMm + door.widthMm}
                      y2={door.yMm}
                      stroke="#FAF9F6"
                      strokeWidth={roomWidthMm > 6000 ? 95 : 55}
                    />
                    <path
                      d={`M ${door.xMm} ${door.yMm} A ${door.widthMm} ${door.widthMm} 0 0 ${
                        door.wall === 'bottom' ? 1 : 0
                      } ${door.xMm + door.widthMm} ${
                        door.wall === 'bottom'
                          ? door.yMm - door.widthMm * 0.4
                          : door.yMm + door.widthMm * 0.4
                      }`}
                      fill="none"
                      stroke="#B58C52"
                      strokeDasharray="60 40"
                      strokeWidth={roomWidthMm > 6000 ? 22 : 14}
                    />
                  </g>
                ))}

                {/* Outer Dimension Callouts */}
                <text
                  x={roomWidthMm / 2}
                  y={-180}
                  textAnchor="middle"
                  fill="#6E6A63"
                  fontSize={roomWidthMm > 6000 ? 260 : 145}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {formatDimension(roomWidthMm, unit)}
                </text>
                <text
                  x={-220}
                  y={roomDepthMm / 2}
                  textAnchor="middle"
                  transform={`rotate(-90 -220 ${roomDepthMm / 2})`}
                  fill="#6E6A63"
                  fontSize={roomWidthMm > 6000 ? 260 : 145}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {formatDimension(roomDepthMm, unit)}
                </text>

                {/* Placed Modular Cabinets */}
                {modules.map((mod) => {
                  const fp = getEffectiveFootprint(mod);
                  const isSelected = mod.uid === selectedUid;
                  const fontSize = roomWidthMm > 6000 ? 190 : 105;

                  return (
                    <g
                      key={mod.uid}
                      onPointerDown={(e) => handleModulePointerDown(e, mod)}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedUid(mod.uid);
                      }}
                      className="cursor-move"
                    >
                      <rect
                        x={mod.xMm}
                        y={mod.yMm}
                        width={fp.w}
                        height={fp.d}
                        fill={mod.color}
                        fillOpacity={0.92}
                        stroke={isSelected ? '#B58C52' : '#1C1B19'}
                        strokeWidth={
                          isSelected
                            ? roomWidthMm > 6000
                              ? 55
                              : 30
                            : roomWidthMm > 6000
                            ? 22
                            : 14
                        }
                        rx={20}
                      />
                      {/* Front Cabinet Shutter Indicator Line */}
                      <line
                        x1={mod.xMm + 25}
                        y1={mod.yMm + fp.d - (roomWidthMm > 6000 ? 55 : 32)}
                        x2={mod.xMm + fp.w - 25}
                        y2={mod.yMm + fp.d - (roomWidthMm > 6000 ? 55 : 32)}
                        stroke="rgba(255,255,255,0.5)"
                        strokeWidth={roomWidthMm > 6000 ? 20 : 10}
                      />
                      <text
                        x={mod.xMm + fp.w / 2}
                        y={mod.yMm + fp.d / 2 + fontSize * 0.35}
                        textAnchor="middle"
                        fill={
                          mod.color === '#2D2C2A' || mod.color === '#6D4C37' || mod.color === '#8A5A36'
                            ? '#FFFFFF'
                            : '#1C1B19'
                        }
                        fontSize={fontSize}
                        fontWeight={600}
                        fontFamily="DM Sans, sans-serif"
                        pointerEvents="none"
                      >
                        {mod.shortLabel}
                      </text>
                    </g>
                  );
                })}

                {/* 2-Point Scale Calibration Line & Markers */}
                {calibrating && calPoints.length > 0 && (
                  <g pointerEvents="none">
                    {calPoints.map((pt, idx) => (
                      <circle
                        key={idx}
                        cx={pt.xMm}
                        cy={pt.yMm}
                        r={roomWidthMm > 6000 ? 110 : 60}
                        fill="#B58C52"
                        stroke="#1C1B19"
                        strokeWidth={roomWidthMm > 6000 ? 30 : 16}
                      />
                    ))}
                    {calPoints.length === 2 && (
                      <line
                        x1={calPoints[0].xMm}
                        y1={calPoints[0].yMm}
                        x2={calPoints[1].xMm}
                        y2={calPoints[1].yMm}
                        stroke="#B58C52"
                        strokeWidth={roomWidthMm > 6000 ? 40 : 22}
                        strokeDasharray="100 60"
                      />
                    )}
                  </g>
                )}
              </svg>

              {/* Selected Module Quick Controls (Docked cleanly below canvas on phones, floating on sm+) */}
              {selectedModule && (
                <div className="sm:absolute sm:bottom-3 sm:inset-x-3 bg-charcoal/95 text-white sm:rounded-[2px] px-3 py-2.5 sm:py-2 flex flex-wrap items-center justify-between gap-2 text-xs shadow-lg border-t sm:border border-white/10">
                  <div className="flex items-center gap-2 min-w-0">
                    <Move className="w-3.5 h-3.5 text-bronze shrink-0" />
                    <span className="font-semibold truncate">{selectedModule.label}</span>
                    <span className="font-mono text-[11px] text-white/70 tabular-nums shrink-0">
                      {selectedModule.widthMm}×{selectedModule.depthMm} mm
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustSelectedSize(-100, 0)}
                      className="min-h-[32px] px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-[2px] font-mono text-[11px] cursor-pointer"
                      title="Decrease width by 100 mm"
                    >
                      -W
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustSelectedSize(100, 0)}
                      className="min-h-[32px] px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-[2px] font-mono text-[11px] cursor-pointer"
                      title="Increase width by 100 mm"
                    >
                      +W
                    </button>
                    <button
                      type="button"
                      onClick={rotateSelected}
                      aria-label="Rotate module 90 degrees"
                      className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center bg-white/10 hover:bg-bronze rounded-[2px] cursor-pointer"
                      title="Rotate 90°"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={duplicateSelected}
                      aria-label="Duplicate module"
                      className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center bg-white/10 hover:bg-bronze rounded-[2px] cursor-pointer"
                      title="Duplicate"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={deleteSelected}
                      aria-label="Delete selected module"
                      className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center bg-white/10 hover:bg-red-700 rounded-[2px] cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Room Dimension Adjustment Footer */}
            {presetId !== 'whole-house' && (
              <div className="px-4 py-2.5 border-t border-borderlight bg-white flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 text-xs">
                <label className="flex items-center gap-2 flex-1 sm:flex-initial">
                  <span className="text-charcoal/70 whitespace-nowrap">Room Width:</span>
                  <input
                    type="range"
                    min={2400}
                    max={8000}
                    step={200}
                    value={roomWidthMm}
                    onChange={(e) => setRoomWidthMm(Number(e.target.value))}
                    className="flex-1 sm:w-24 accent-[#B58C52] cursor-pointer"
                  />
                  <span className="font-mono tabular-nums text-charcoal whitespace-nowrap">
                    {formatDimension(roomWidthMm, unit)}
                  </span>
                </label>

                <label className="flex items-center gap-2 flex-1 sm:flex-initial">
                  <span className="text-charcoal/70 whitespace-nowrap">Room Depth:</span>
                  <input
                    type="range"
                    min={2200}
                    max={6500}
                    step={200}
                    value={roomDepthMm}
                    onChange={(e) => setRoomDepthMm(Number(e.target.value))}
                    className="flex-1 sm:w-24 accent-[#B58C52] cursor-pointer"
                  />
                  <span className="font-mono tabular-nums text-charcoal whitespace-nowrap">
                    {formatDimension(roomDepthMm, unit)}
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* Right: Live Layout Inspector & Export Summary */}
          <aside className="lg:col-span-3 bg-white border border-borderlight rounded-[3px] p-4 grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="border-b border-borderlight pb-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal">
                  Layout Specification
                </h3>
                <p className="text-[11px] text-charcoal/60 mt-0.5">
                  {activePreset.subtitle}
                </p>
              </div>

              {/* Selected Module Swatch Editor */}
              {selectedModule ? (
                <div className="bg-strip border border-borderlight rounded-[2px] p-3 space-y-2.5">
                  <div className="text-xs font-semibold text-charcoal">
                    Selected: {selectedModule.label}
                  </div>
                  <div className="font-mono text-[11px] text-charcoal/70 tabular-nums">
                    {selectedModule.widthMm} × {selectedModule.depthMm} × {selectedModule.heightMm} mm ·{' '}
                    {moduleAreaSqFt(selectedModule)} sq.ft
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    {FINISH_OPTIONS.map((fin) => (
                      <button
                        key={fin.name}
                        type="button"
                        onClick={() =>
                          setModules((prev) =>
                            prev.map((m) =>
                              m.uid === selectedModule.uid ? { ...m, color: fin.hex } : m
                            )
                          )
                        }
                        title={fin.name}
                        aria-label={`Apply ${fin.name} finish`}
                        className={`w-5 h-5 rounded-full border cursor-pointer ${
                          selectedModule.color === fin.hex
                            ? 'border-charcoal ring-1 ring-bronze ring-offset-1'
                            : 'border-charcoal/25'
                        }`}
                        style={{ backgroundColor: fin.hex }}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-strip border border-borderlight rounded-[2px] p-3 text-xs text-charcoal/65">
                  Click any module on the 2D blueprint to rotate, resize, or switch laminate
                  finishes.
                </div>
              )}

              {/* Metrics */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-borderlight">
                  <span className="text-charcoal/65">Placed Modules</span>
                  <span className="font-mono font-semibold tabular-nums text-charcoal">
                    {modules.length} units
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-borderlight">
                  <span className="text-charcoal/65">Total Elevation Area</span>
                  <span className="font-mono font-semibold tabular-nums text-charcoal">
                    {layoutStats.totalSqFt} sq.ft
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-borderlight">
                  <span className="text-charcoal/65">Avg. Indicative Rate</span>
                  <span className="font-mono font-semibold tabular-nums text-bronze-dark">
                    ₹{layoutStats.avgRate.toLocaleString('en-IN')} / sq.ft
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-borderlight">
                  <span className="text-charcoal/65">18 mm Panels · Hinges · Runners</span>
                  <span className="font-mono font-semibold tabular-nums text-charcoal">
                    {cutListStats.totalPanels} · {cutListStats.hingeCount} · {cutListStats.drawerRunners}
                  </span>
                </div>
              </div>

              <div className="bg-charcoal text-white rounded-[2px] p-3.5 space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-bronze">
                  Indicative Layout Budget
                </div>
                <div className="font-mono text-2xl font-bold tabular-nums">
                  ₹{layoutStats.indicativeAmount.toLocaleString('en-IN')}
                </div>
                <p className="text-[11px] text-white/70 leading-snug">
                  All rates below ₹1,200/sq.ft. Final pricing is finalized privately after
                  site visit &amp; discussion.
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-borderlight">
              <button
                type="button"
                disabled={modules.length === 0}
                onClick={() =>
                  onSendLayoutToEstimate({
                    roomName: activePreset.name,
                    totalSqFt: layoutStats.totalSqFt,
                    indicativeAmount: layoutStats.indicativeAmount,
                    moduleCount: modules.length,
                  })
                }
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 bg-[#7D5A2E] hover:bg-[#664823] disabled:opacity-45 text-white text-xs font-semibold rounded-[2px] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add Layout to Estimate</span>
              </button>

              <button
                type="button"
                disabled={modules.length === 0}
                onClick={() =>
                  onRequestCncQuote(
                    `2D Layout Audit: ${activePreset.name} (${modules.length} modules, ${layoutStats.totalSqFt} sq.ft)`
                  )
                }
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 bg-charcoal hover:bg-charcoal/90 disabled:opacity-45 text-white text-xs font-medium rounded-[2px] transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Request Site Visit for Layout</span>
              </button>

              <a
                href={buildWhatsAppQuoteUrl({
                  scope: `2D Floor Plan Layout — ${activePreset.name}`,
                  dimensions: `${roomWidthMm} x ${roomDepthMm} mm`,
                  modulesCount: modules.length,
                  totalSqFt: layoutStats.totalSqFt,
                  indicativeTotal: layoutStats.indicativeAmount,
                  details: modules
                    .slice(0, 8)
                    .map((m) => `${m.shortLabel} (${m.widthMm}x${m.depthMm}mm)`)
                    .join(', '),
                  floorPlanName: uploadedFloorPlan?.name,
                  sharedLayoutUrl: sharedUrl || undefined,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 bg-[#1F6E43] hover:bg-[#185735] text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Share via WhatsApp</span>
              </a>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  disabled={modules.length === 0}
                  onClick={() => {
                    downloadCutListCsv(activePreset.name, modules);
                    onShowToast('Exported CNC Cut-List & Hardware CSV.');
                  }}
                  className="inline-flex items-center justify-center gap-1 py-2 bg-white border border-borderlight hover:border-charcoal disabled:opacity-45 text-charcoal text-[11px] font-medium rounded-[2px] transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-bronze-dark" />
                  <span>Cut-List CSV</span>
                </button>
                <button
                  type="button"
                  disabled={modules.length === 0}
                  onClick={() => {
                    downloadPdfBoq({
                      clientName: '2D Layout Client Preview',
                      floorPlanName: uploadedFloorPlan?.name,
                      items: [],
                      layoutSummary: {
                        roomName: activePreset.name,
                        modules,
                        totalSqFt: layoutStats.totalSqFt,
                        indicativeAmount: layoutStats.indicativeAmount,
                      },
                    });
                    onShowToast('Downloaded PDF BOQ Quote.');
                  }}
                  className="inline-flex items-center justify-center gap-1 py-2 bg-white border border-borderlight hover:border-charcoal disabled:opacity-45 text-charcoal text-[11px] font-medium rounded-[2px] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-bronze-dark" />
                  <span>PDF BOQ</span>
                </button>
              </div>
              <button
                type="button"
                disabled={modules.length === 0}
                onClick={handleExportPlan}
                className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-charcoal/70 hover:text-charcoal text-[11px] font-medium cursor-pointer"
              >
                <span>Download Spec Summary (.TXT)</span>
              </button>
            </div>
          </aside>
        </div>
      </div>

      {preview3DOpen && (
        <Suspense fallback={null}>
          <Layout3DPreviewModal
            isOpen={preview3DOpen}
            roomName={activePreset.name}
            roomWidthMm={roomWidthMm}
            roomDepthMm={roomDepthMm}
            modules={modules}
            onClose={() => setPreview3DOpen(false)}
          />
        </Suspense>
      )}
    </section>
  );
};
