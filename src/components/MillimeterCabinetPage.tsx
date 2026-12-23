import React, { useMemo, useState } from 'react';
import { ArrowRight, Layers, MessageCircle, Ruler, Scale, Wrench } from 'lucide-react';
import { MillimeterLogo } from './BrandLogos';
import { CatalogItem, LanguageCode } from '../data/catalogData';
import { APP_STRINGS } from '../data/i18n';
import { buildWhatsAppQuoteUrl } from '../utils/boqGenerator';
import { TechnicalDiagramVisual } from './CatalogGrid';
import { ResponsiveImage } from './ResponsiveImage';

interface MillimeterCabinetPageProps {
  language: LanguageCode;
  items: CatalogItem[];
  shortlistedIds: string[];
  onInspectItem: (item: CatalogItem, swatchIndex: number) => void;
  onToggleShortlist: (item: CatalogItem, swatchIndex: number) => void;
  onOpenCallbackModal: (presetSubject?: string) => void;
  onSwitchToRazvi: () => void;
  onOpenMaterialCompare: () => void;
}

type ModuleType =
  | 'Base Kitchen Cabinet Box'
  | 'Tall Pantry / Appliance Tower'
  | 'Wardrobe Carcass & Loft'
  | '5-Axis CNC Fluted Shutters';

type CoreBoard =
  | 'IS 710 BWP Marine Ply (18 mm)'
  | 'HDHMR Pro 850 kg/m³ (18 mm)'
  | 'Calibrated Birch Ply (18 mm)';

type EdgeSeal = '0.8 mm German PUR' | '2.0 mm Heavy ABS PUR' | '45° Mitered Seal';

type HardwarePrep =
  | 'Blum Pre-Bored + Fittings'
  | 'Hettich Pre-Bored + Fittings'
  | '35 mm CNC Boring Only';

const MODULE_RATES: Record<ModuleType, number> = {
  'Base Kitchen Cabinet Box': 1040,
  'Tall Pantry / Appliance Tower': 1080,
  'Wardrobe Carcass & Loft': 990,
  '5-Axis CNC Fluted Shutters': 950,
};

const CORE_DELTA: Record<CoreBoard, number> = {
  'IS 710 BWP Marine Ply (18 mm)': 25,
  'HDHMR Pro 850 kg/m³ (18 mm)': 0,
  'Calibrated Birch Ply (18 mm)': 40,
};

const HARDWARE_DELTA: Record<HardwarePrep, number> = {
  'Blum Pre-Bored + Fittings': 30,
  'Hettich Pre-Bored + Fittings': 15,
  '35 mm CNC Boring Only': 0,
};

const CABINET_MODES = [
  {
    index: '01.',
    title: 'Cut-to-Size & PUR Edge-Banded Panels',
    detail:
      'Send your Excel cut-list or CAD nesting file. Panels are CNC-sized, 4-edge sealed with German PUR adhesive, and barcoded by cabinet ID.',
    lead: '10–14 Days Dispatch',
  },
  {
    index: '02.',
    title: 'Ready-to-Assemble (RTA) Carcass Boxes',
    detail:
      'Precision-bored IS 710 BWP and HDHMR modular boxes with pre-inserted Hafele Minifix cams, 8 mm hardwood dowels, and grooved back panels.',
    lead: '15–18 Days Dispatch',
  },
  {
    index: '03.',
    title: 'Complete Cabinet & Shutter Sets',
    detail:
      'Full kitchen and wardrobe cabinet sets paired with matte acrylic, PU lacquer, fluted veneer, or anodized glass shutters and Blum/Hettich hardware.',
    lead: '21–28 Days Handover',
  },
];

const TECH_BENCHMARKS = [
  {
    spec: 'CNC Nesting & Boring Repeatability',
    value: '±0.10 mm',
    standard: '5-Axis German CNC Router Line',
  },
  {
    spec: 'Edge-Banding Thermal Resistance',
    value: '150 °C PUR',
    standard: 'Boil & Steam Moisture Barrier',
  },
  {
    spec: 'HDHMR Core Board Density',
    value: '850 kg/m³',
    standard: 'IS 12406 High-Density Grade',
  },
  {
    spec: 'Marine Carcass Grade',
    value: 'IS 710 BWP',
    standard: '72-Hr Boiling Water Tested',
  },
  {
    spec: 'Hinge & Runner System Grid',
    value: '32 mm System',
    standard: 'Blum / Hettich Pre-Bored Cup Holes',
  },
];

export const MillimeterCabinetPage: React.FC<MillimeterCabinetPageProps> = ({
  language,
  items,
  shortlistedIds,
  onInspectItem,
  onToggleShortlist,
  onOpenCallbackModal,
  onSwitchToRazvi,
  onOpenMaterialCompare,
}) => {
  const s = APP_STRINGS[language];
  const [moduleType, setModuleType] = useState<ModuleType>('Base Kitchen Cabinet Box');
  const [coreBoard, setCoreBoard] = useState<CoreBoard>('HDHMR Pro 850 kg/m³ (18 mm)');
  const [edgeSeal, setEdgeSeal] = useState<EdgeSeal>('0.8 mm German PUR');
  const [hardwarePrep, setHardwarePrep] = useState<HardwarePrep>('35 mm CNC Boring Only');
  const [dispatchMode, setDispatchMode] = useState<'Flat-Pack Kit' | 'Site Assembled'>(
    'Flat-Pack Kit'
  );
  const [areaSqFt, setAreaSqFt] = useState(120);

  const batchCalc = useMemo(() => {
    const base = MODULE_RATES[moduleType];
    const core = CORE_DELTA[coreBoard];
    const hw = HARDWARE_DELTA[hardwarePrep];
    const edge = edgeSeal === '45° Mitered Seal' ? 20 : edgeSeal === '2.0 mm Heavy ABS PUR' ? 10 : 0;
    const assembly = dispatchMode === 'Site Assembled' ? 20 : 0;
    const ratePerSqFt = Math.min(1190, base + core + hw + edge + assembly);
    const total = ratePerSqFt * areaSqFt;
    const dispatchDays = dispatchMode === 'Flat-Pack Kit' ? 15 : 21;
    return { ratePerSqFt, total, dispatchDays };
  }, [moduleType, coreBoard, edgeSeal, hardwarePrep, dispatchMode, areaSqFt]);

  return (
    <div>
      {/* Dedicated the Millimeter CNC Factory Hero */}
      <section className="promo-banner text-white">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <div className="mb-5">
                  <MillimeterLogo
                    variant="dark"
                    className="h-10 sm:h-12 w-auto"
                    idSuffix="mm-page"
                  />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-bronze mb-2">
                  {s.millimeterKicker}
                </p>
                <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-tight text-white mb-4">
                  {s.millimeterTitle}
                </h1>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                  Built for homeowners, architects, and interior contractors—order factory
                  carcass modules, custom fluted shutters, and Blum/Hettich pre-bored
                  flat-packs sealed with German PUR edge banding.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('cabinet-configurator')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#7D5A2E] hover:bg-[#664823] text-white text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{s.millimeterCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onSwitchToRazvi}
                  className="px-4 py-3 border border-white/25 hover:border-bronze text-white text-sm font-medium rounded-[2px] transition-colors text-center cursor-pointer"
                >
                  Need Full Turnkey Home? Visit Razvi Interior
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] rounded-[3px] overflow-hidden border border-white/15 bg-charcoal relative">
                <ResponsiveImage
                  src="/src/assets/images/cnc_modular_factory_1797566557566.jpg"
                  alt="the Millimeter 5-axis CNC nesting and German PUR edge-banding cabinet production floor"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  priority
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 flex items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-medium text-white/90">
                    HSR Layout CNC Floor, Bengaluru · Indicative Below ₹1,200 / sq.ft
                  </span>
                  <span className="font-mono text-xs text-bronze tabular-nums">
                    ±0.1 mm Tolerance
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Cabinet Service Modes */}
      <section className="bg-strip border-b border-borderlight py-12 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CABINET_MODES.map((mode) => (
              <div
                key={mode.index}
                className="bg-white border border-borderlight rounded-[3px] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-2.5">
                    <span className="text-bronze-dark font-semibold">{mode.index}</span>
                    <span className="text-charcoal/60">{mode.lead}</span>
                  </div>
                  <h2 className="text-base font-semibold text-charcoal mb-2">
                    {mode.title}
                  </h2>
                  <p className="text-sm text-charcoal/70 leading-relaxed">
                    {mode.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive CNC Cabinet Batch & Cut-List Configurator */}
      <section
        id="cabinet-configurator"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1.5">
                Factory Cabinet Service Calculator
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-2">
                Configure Your CNC Cabinet Batch
              </h2>
              <p className="text-sm text-charcoal/70">
                Select cabinet module type, calibrated core substrate, German PUR edge
                sealing, and hardware boring specification.
              </p>
            </div>

            {/* Module Type */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-charcoal mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-bronze-dark" />
                <span>01. Cabinet Module Type</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(Object.keys(MODULE_RATES) as ModuleType[]).map((mod) => (
                  <button
                    key={mod}
                    type="button"
                    onClick={() => setModuleType(mod)}
                    className={`px-3.5 py-2.5 text-left text-xs font-semibold rounded-[2px] border transition-colors cursor-pointer ${
                      moduleType === mod
                        ? 'bg-charcoal text-white border-charcoal'
                        : 'bg-white text-charcoal/80 border-borderlight hover:border-bronze'
                    }`}
                  >
                    {mod}
                  </button>
                ))}
              </div>
            </div>

            {/* Core Board */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-charcoal flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5 text-bronze-dark" />
                  <span>02. Calibrated Core Board</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenMaterialCompare}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-bronze-dark hover:text-charcoal underline underline-offset-2 cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Compare IS 710 vs HDHMR vs Particle Board</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(Object.keys(CORE_DELTA) as CoreBoard[]).map((board) => (
                  <button
                    key={board}
                    type="button"
                    onClick={() => setCoreBoard(board)}
                    className={`px-3 py-2.5 text-left text-xs font-medium rounded-[2px] border transition-colors cursor-pointer ${
                      coreBoard === board
                        ? 'bg-strip border-charcoal font-semibold text-charcoal'
                        : 'bg-white text-charcoal/75 border-borderlight hover:border-bronze'
                    }`}
                  >
                    {board}
                  </button>
                ))}
              </div>
            </div>

            {/* Edge Banding & Hardware Boring */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-charcoal mb-2">
                  03. German Edge Banding
                </div>
                <div className="space-y-2">
                  {(
                    [
                      '0.8 mm German PUR',
                      '2.0 mm Heavy ABS PUR',
                      '45° Mitered Seal',
                    ] as EdgeSeal[]
                  ).map((edge) => (
                    <button
                      key={edge}
                      type="button"
                      onClick={() => setEdgeSeal(edge)}
                      className={`w-full px-3 py-2 text-left text-xs rounded-[2px] border transition-colors cursor-pointer ${
                        edgeSeal === edge
                          ? 'bg-strip border-charcoal font-semibold text-charcoal'
                          : 'bg-white text-charcoal/75 border-borderlight hover:border-bronze'
                      }`}
                    >
                      {edge}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-charcoal mb-2 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-bronze-dark" />
                  <span>04. Hardware &amp; CNC Boring</span>
                </div>
                <div className="space-y-2">
                  {(Object.keys(HARDWARE_DELTA) as HardwarePrep[]).map((hw) => (
                    <button
                      key={hw}
                      type="button"
                      onClick={() => setHardwarePrep(hw)}
                      className={`w-full px-3 py-2 text-left text-xs rounded-[2px] border transition-colors cursor-pointer ${
                        hardwarePrep === hw
                          ? 'bg-strip border-charcoal font-semibold text-charcoal'
                          : 'bg-white text-charcoal/75 border-borderlight hover:border-bronze'
                      }`}
                    >
                      {hw}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Area & Dispatch Format */}
            <div className="bg-strip border border-borderlight rounded-[3px] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-charcoal uppercase tracking-wide">
                  Batch Elevation Area
                </span>
                <span className="font-mono text-sm font-bold tabular-nums text-charcoal">
                  {areaSqFt} sq.ft
                </span>
              </div>
              <input
                type="range"
                min={30}
                max={500}
                step={10}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Number(e.target.value))}
                aria-label="Cabinet batch area in square feet"
                className="w-full accent-[#B58C52] cursor-pointer"
              />
              <div className="flex items-center gap-3 pt-1">
                {(['Flat-Pack Kit', 'Site Assembled'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setDispatchMode(mode)}
                    className={`flex-1 py-2 text-xs font-semibold rounded-[2px] border transition-colors cursor-pointer ${
                      dispatchMode === mode
                        ? 'bg-charcoal text-white border-charcoal'
                        : 'bg-white text-charcoal/75 border-borderlight'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Factory Spec & Quote Card */}
          <div className="lg:col-span-5 bg-charcoal text-white rounded-[3px] p-6 sm:p-8 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-bronze mb-1">
                Direct Factory Batch Estimate
              </div>
              <div className="font-mono text-3xl sm:text-4xl font-bold tabular-nums">
                ₹{batchCalc.total.toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-white/65 mt-1 font-mono tabular-nums">
                ₹{batchCalc.ratePerSqFt.toLocaleString('en-IN')} / sq.ft · {areaSqFt} sq.ft ·{' '}
                {batchCalc.dispatchDays}-Day Dispatch
              </div>
              <p className="text-xs text-white/75 mt-2.5 leading-relaxed">
                Indicative rate below ₹1,200/sq.ft — final cabinet quotation is
                finalized privately after site measurement &amp; discussion.
              </p>
            </div>

            <div className="border-t border-white/15 pt-4 space-y-2.5 text-xs">
              <div className="flex justify-between gap-3">
                <span className="text-white/60">Module</span>
                <span className="text-white font-medium text-right">{moduleType}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-white/60">Substrate</span>
                <span className="text-white font-medium text-right">{coreBoard}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-white/60">Edge Sealing</span>
                <span className="text-white font-medium text-right">{edgeSeal}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-white/60">Hardware Prep</span>
                <span className="text-white font-medium text-right">{hardwarePrep}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-white/60">Format</span>
                <span className="text-white font-medium text-right">{dispatchMode}</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  onOpenCallbackModal(
                    `CNC Cabinet Order: ${moduleType} (${areaSqFt} sq.ft, ${coreBoard})`
                  )
                }
                className="w-full py-3 bg-[#7D5A2E] hover:bg-[#664823] text-white text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
              >
                Submit Cut-List / Request Factory Dispatch
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenCallbackModal('Trade / Architect Partner Rate Card Request')
                }
                className="w-full py-2.5 border border-white/25 hover:border-bronze text-white text-xs font-medium rounded-[2px] transition-colors cursor-pointer"
              >
                Architect &amp; Builder Trade Account Inquiry
              </button>
              <a
                href={buildWhatsAppQuoteUrl({
                  scope: `the Millimeter CNC Batch — ${moduleType}`,
                  totalSqFt: areaSqFt,
                  indicativeTotal: batchCalc.total,
                  details: `${coreBoard} · ${edgeSeal} · ${hardwarePrep} · ${dispatchMode} (${batchCalc.dispatchDays}-Day Dispatch)`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-[#1F6E43] hover:bg-[#185735] text-white text-xs font-semibold rounded-[2px] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Share via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Benchmark Matrix */}
      <section className="bg-strip border-y border-borderlight py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1">
              Factory QC Tolerances
            </p>
            <h2 className="text-2xl font-bold text-charcoal">
              Technical Standards Across Every Panel Batch
            </h2>
          </div>

          {/* Mobile Stacked QC Tolerance Cards */}
          <div className="md:hidden space-y-2.5">
            {TECH_BENCHMARKS.map((row) => (
              <div
                key={row.spec}
                className="bg-white border border-borderlight rounded-[3px] p-4 flex items-start justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="text-sm font-semibold text-charcoal">{row.spec}</div>
                  <div className="text-xs text-charcoal/70">{row.standard}</div>
                </div>
                <span className="font-mono text-xs font-bold text-bronze-dark tabular-nums whitespace-nowrap shrink-0">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* Tablet & Desktop QC Table */}
          <div className="hidden md:block overflow-x-auto bg-white border border-borderlight rounded-[3px]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-borderlight bg-strip">
                  <th className="py-3 px-5 font-semibold text-charcoal">
                    Engineering Parameter
                  </th>
                  <th className="py-3 px-5 font-semibold text-charcoal">
                    Factory Tolerance / Grade
                  </th>
                  <th className="py-3 px-5 font-semibold text-charcoal">
                    Equipment &amp; Verification Standard
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderlight">
                {TECH_BENCHMARKS.map((row) => (
                  <tr key={row.spec}>
                    <td className="py-3.5 px-5 font-medium text-charcoal">{row.spec}</td>
                    <td className="py-3.5 px-5 font-mono font-semibold text-bronze-dark tabular-nums">
                      {row.value}
                    </td>
                    <td className="py-3.5 px-5 text-charcoal/70">{row.standard}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* the Millimeter Standard Modular Systems */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1">
            Factory Standard Systems
          </p>
          <h2 className="text-2xl font-bold text-charcoal">
            the Millimeter Modular Cabinet &amp; Panel Catalog
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((item) => {
            const isShortlisted = shortlistedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="bg-white border border-borderlight rounded-[3px] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-strip overflow-hidden">
                  {item.image ? (
                    <ResponsiveImage
                      src={item.image}
                      alt={item.name}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <TechnicalDiagramVisual
                      type={item.diagramType || 'bwp-carcass'}
                      title={item.name}
                    />
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs text-charcoal/60 mb-1">
                      <span className="font-medium text-bronze-dark">{item.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono tabular-nums">{item.tolerance}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-charcoal mb-1.5">
                      {item.name}
                    </h3>
                    <p className="text-sm text-charcoal/70 line-clamp-2">
                      {item.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-borderlight">
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="text-charcoal/60">{item.edgeBanding}</span>
                      <span className="font-mono text-sm font-semibold text-charcoal tabular-nums">
                        ₹{item.ratePerSqFt.toLocaleString('en-IN')} / sq.ft
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectItem(item, 0)}
                        className="flex-1 py-2 border border-borderlight hover:border-charcoal text-xs font-medium rounded-[2px] cursor-pointer"
                      >
                        Specs &amp; Price
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleShortlist(item, 0)}
                        className={`flex-1 py-2 text-xs font-semibold rounded-[2px] cursor-pointer ${
                          isShortlisted
                            ? 'bg-charcoal text-white'
                            : 'bg-[#7D5A2E] hover:bg-[#664823] text-white'
                        }`}
                      >
                        {isShortlisted ? 'In Estimate' : 'Add to Estimate'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
