import React, { useEffect, useState } from 'react';
import { CheckCircle2, Layers, ShieldCheck, X } from 'lucide-react';
import type { LanguageCode } from '../data/catalogData';

interface MaterialComparisonModalProps {
  isOpen: boolean;
  language: LanguageCode;
  onClose: () => void;
  onRequestSampleBox: (subject: string) => void;
}

type ZoneFocus = 'all' | 'wet-kitchen' | 'wardrobe-cnc' | 'dry-budget';

interface MaterialColumn {
  id: 'bwp-710' | 'hdhmr' | 'particle-board';
  name: string;
  standard: string;
  studioRole: string;
  indicativeRange: string;
  bestFor: string;
  waterRating: number;
  waterSummary: string;
  waterDetail: string;
  screwRating: number;
  screwSummary: string;
  screwDetail: string;
  warrantyRating: number;
  warrantySummary: string;
  warrantyDetail: string;
  density: string;
  cncEdgeFinish: string;
  recommendedZones: ZoneFocus[];
}

const MATERIALS: MaterialColumn[] = [
  {
    id: 'bwp-710',
    name: 'IS 710 BWP Marine Plywood',
    standard: 'IS:710 · Phenol Formaldehyde (PF) Resin',
    studioRole: 'Studio Choice · Wet & Heavy Zones',
    indicativeRange: '₹1,050 – ₹1,190 / sq.ft',
    bestFor: 'Sink base units, modular kitchens, floating bath vanities, wet utility zones',
    waterRating: 96,
    waterSummary: 'Boiling Waterproof (72-Hr Test)',
    waterDetail:
      'Undergoes 72-hour continuous 100 °C boiling without ply separation; < 2% thickness swell when paired with 0.8 mm German PUR.',
    screwRating: 95,
    screwSummary: '1,950 N+ Cross-Grain Grip',
    screwDetail:
      'Alternating hardwood veneers lock 35 mm Blum/Hettich cup screws and heavy drawer runners even under 70 kg dynamic loads.',
    warrantyRating: 100,
    warrantySummary: '10-Year Structural & Wet Seal Warranty',
    warrantyDetail:
      '10-year factory warranty against delamination, borer attack, and moisture swelling in kitchen/bath carcasses.',
    density: '720–780 kg/m³ · 13-Ply Calibrated Hardwood',
    cncEdgeFinish: 'Clean carcass cuts · 0.8 mm / 2.0 mm 4-edge PUR',
    recommendedZones: ['all', 'wet-kitchen'],
  },
  {
    id: 'hdhmr',
    name: 'HDHMR Pro (High-Density)',
    standard: 'IS:12406 / EN 622-5 Moisture Resistant',
    studioRole: 'Studio Choice · CNC Flutes & Wardrobes',
    indicativeRange: '₹950 – ₹1,150 / sq.ft',
    bestFor: '5-axis CNC fluted shutters, walk-in wardrobes, PU-lacquered & acrylic fronts',
    waterRating: 78,
    waterSummary: 'Moisture Resistant (< 8% Swell)',
    waterDetail:
      'Compressed hardwood fiber matrix with moisture-repellent resin resists monsoon humidity and steam; ideal outside direct sink contact.',
    screwRating: 82,
    screwSummary: '1,500 N High-Density Fiber Hold',
    screwDetail:
      'Uniform 850 kg/m³ core holds Minifix cam dowels and soft-close hinges cleanly with zero voids or hollow pockets.',
    warrantyRating: 90,
    warrantySummary: '10-Year Factory & CNC Finish Warranty',
    warrantyDetail:
      '10-year structural and finish stability warranty on wardrobe carcasses and factory-sprayed PU/acrylic shutters.',
    density: '850 kg/m³ · Homogeneous Hardwood Fiber',
    cncEdgeFinish: 'Superior 5-axis CNC micro-flutes · Seamless PU',
    recommendedZones: ['all', 'wardrobe-cnc'],
  },
  {
    id: 'particle-board',
    name: 'Commercial Particle Board',
    standard: 'IS:3087 Grade II · Wood Chip Core',
    studioRole: 'Market Baseline · Not Used in Our Carcasses',
    indicativeRange: 'Low-Cost Market Baseline',
    bestFor: 'Temporary display shelving or dry commercial fixtures only',
    waterRating: 28,
    waterSummary: 'Low Resistance (> 25% Swell)',
    waterDetail:
      'Coarse wood chips bound with urea-formaldehyde rapidly absorb leaks or steam near sinks, permanently crumbling edges.',
    screwRating: 38,
    screwSummary: '700 N Coarse Chip Grip',
    screwDetail:
      'Screws loosen after 2–3 re-tightenings; heavy overhead shutters and tall wardrobe doors sag prematurely at hinge plates.',
    warrantyRating: 25,
    warrantySummary: '1–2 Year Limited (Void on Moisture)',
    warrantyDetail:
      'Typically carries short conditional coverage that excludes water splashes, steam swell, and hinge pull-out.',
    density: '600–650 kg/m³ · Loosely Pressed Wood Shavings',
    cncEdgeFinish: 'Chipped cut edges · Manual hot-melt tape peels',
    recommendedZones: ['dry-budget'],
  },
];

const HEADER_COPY: Record<
  LanguageCode,
  {
    kicker: string;
    title: string;
    subtitle: string;
    sampleBtn: string;
    closeBtn: string;
  }
> = {
  en: {
    kicker: 'Core Substrate Engineering Benchmark',
    title: 'IS 710 BWP Plywood vs. HDHMR vs. Particle Board',
    subtitle:
      'Compare how each board performs across water resistance, screw-holding strength, and factory warranty before choosing finishes. All our projects start below ₹1,200/sq.ft and are finalized privately after a site visit.',
    sampleBtn: 'Request Physical Core Sample Box',
    closeBtn: 'Close Comparison',
  },
  kn: {
    kicker: 'ಕೋರ್ ಮೆಟೀರಿಯಲ್ ತಾಂತ್ರಿಕ ಹೋಲಿಕೆ',
    title: 'IS 710 BWP ಪ್ಲೈವುಡ್ vs HDHMR vs ಪಾರ್ಟಿಕಲ್ ಬೋರ್ಡ್',
    subtitle:
      'ನೀರಿನ ಪ್ರತಿರೋಧ, ಸ್ಕ್ರೂ ಹಿಡಿತ ಮತ್ತು ವಾರಂಟಿ ಆಧಾರದ ಮೇಲೆ ಪ್ರತಿಯೊಂದು ಬೋರ್ಡ್ ಗುಣಮಟ್ಟವನ್ನು ಹೋಲಿಸಿ ನೋಡಿ. ₹1,200/sq.ft ಒಳಗಿನ ಪ್ರಾರಂಭಿಕ ದರ ಸೈಟ್ ಭೇಟಿ ನಂತರ ಖಾಸಗಿಯಾಗಿ ಅಂತಿಮಗೊಳಿಸಲಾಗುತ್ತದೆ.',
    sampleBtn: 'ಭೌತಿಕ ಸ್ಯಾಂಪಲ್ ಬಾಕ್ಸ್ ವಿನಂತಿಸಿ',
    closeBtn: 'ಹೋಲಿಕೆ ಮುಚ್ಚಿ',
  },
  hi: {
    kicker: 'कोर मटीरियल इंजीनियरिंग तुलना',
    title: 'IS 710 BWP प्लाईवुड बनाम HDHMR बनाम पार्टिकल बोर्ड',
    subtitle:
      'जल प्रतिरोध, स्क्रू पकड़ और वारंटी के आधार पर तीनों बोर्ड की तुलना करें। सभी दरें ₹1,200/sq.ft से कम से शुरू होती हैं और साइट विज़िट के बाद निजी रूप से तय की जाती हैं।',
    sampleBtn: 'फिजिकल कोर सैंपल बॉक्स मंगवाएं',
    closeBtn: 'तुलना बंद करें',
  },
};

const ZONE_OPTIONS: { id: ZoneFocus; label: string; recommendation: string }[] = [
  {
    id: 'all',
    label: 'All Criteria',
    recommendation:
      'Razvi Interior × the Millimeter pairs IS 710 BWP Marine Ply for wet kitchens/baths with 850 kg/m³ HDHMR Pro for CNC fluted shutters & wardrobes.',
  },
  {
    id: 'wet-kitchen',
    label: 'Kitchen & Sink Zones',
    recommendation:
      'Recommended Winner: IS 710 BWP Marine Plywood with 0.8 mm German PUR 4-edge sealing handles leaks, steam, and 70 kg deep pot drawers.',
  },
  {
    id: 'wardrobe-cnc',
    label: 'Wardrobes & CNC Flutes',
    recommendation:
      'Recommended Winner: HDHMR Pro (850 kg/m³) mills ±0.05 mm continuous flutes and accepts uniform PU lacquer or acrylic without grain telegraphing.',
  },
  {
    id: 'dry-budget',
    label: 'Why Avoid Particle Board',
    recommendation:
      'We exclude commercial particle board from residential modular carcasses due to moisture swelling above 25% and weak hinge screw retention.',
  },
];

const CoreCrossSectionThumb: React.FC<{ id: MaterialColumn['id'] }> = ({ id }) => {
  if (id === 'bwp-710') {
    return (
      <svg viewBox="0 0 120 34" className="w-24 h-7 rounded-[2px] border border-charcoal/15" aria-hidden="true">
        <rect width="120" height="34" fill="#D8CBB8" />
        {[4, 9, 14, 19, 24, 29].map((y, idx) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="120"
            y2={y}
            stroke={idx % 2 === 0 ? '#5D402D' : '#8A6344'}
            strokeWidth="2.2"
          />
        ))}
      </svg>
    );
  }
  if (id === 'hdhmr') {
    return (
      <svg viewBox="0 0 120 34" className="w-24 h-7 rounded-[2px] border border-charcoal/15" aria-hidden="true">
        <rect width="120" height="34" fill="#374C3A" />
        <rect x="0" y="3" width="120" height="28" fill="#47634B" opacity="0.55" />
        <line x1="0" y1="17" x2="120" y2="17" stroke="#8EB394" strokeDasharray="2 3" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 34" className="w-24 h-7 rounded-[2px] border border-charcoal/15" aria-hidden="true">
      <rect width="120" height="34" fill="#D2CBC0" />
      {[10, 22, 36, 48, 63, 78, 92, 108].map((x, idx) => (
        <circle
          key={x}
          cx={x}
          cy={idx % 2 === 0 ? 11 : 23}
          r="2.4"
          fill={idx % 3 === 0 ? '#8E8376' : '#A99F92'}
        />
      ))}
    </svg>
  );
};

export const MaterialComparisonModal: React.FC<MaterialComparisonModalProps> = ({
  isOpen,
  language,
  onClose,
  onRequestSampleBox,
}) => {
  const [zoneFocus, setZoneFocus] = useState<ZoneFocus>('all');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copy = HEADER_COPY[language];
  const activeZone = ZONE_OPTIONS.find((z) => z.id === zoneFocus) ?? ZONE_OPTIONS[0];

  const rows: {
    label: string;
    key: 'water' | 'screw' | 'warranty';
    renderCell: (mat: MaterialColumn) => {
      rating: number;
      summary: string;
      detail: string;
    };
  }[] = [
    {
      label: 'Water & Moisture Resistance',
      key: 'water',
      renderCell: (mat) => ({
        rating: mat.waterRating,
        summary: mat.waterSummary,
        detail: mat.waterDetail,
      }),
    },
    {
      label: 'Screw Holding & Hinge Grip',
      key: 'screw',
      renderCell: (mat) => ({
        rating: mat.screwRating,
        summary: mat.screwSummary,
        detail: mat.screwDetail,
      }),
    },
    {
      label: 'Warranty & Service Life',
      key: 'warranty',
      renderCell: (mat) => ({
        rating: mat.warrantyRating,
        summary: mat.warrantySummary,
        detail: mat.warrantyDetail,
      }),
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Core Substrate Comparison Modal"
    >
      <div className="bg-white border border-borderlight rounded-[3px] max-w-6xl w-full max-h-[92dvh] flex flex-col shadow-2xl overflow-hidden">
        {/* Top Modal Header */}
        <div className="bg-charcoal text-white px-5 sm:px-7 py-4 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
              {copy.kicker}
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-white leading-snug mt-0.5">
              {copy.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeBtn}
            className="p-2 text-white/75 hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Comparison Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-charcoal/75 max-w-3xl leading-relaxed">
              {copy.subtitle}
            </p>

            {/* Zone Spotlight Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-1.5 bg-strip p-1 border border-borderlight rounded-[2px] shrink-0"
              role="group"
              aria-label="Filter material recommendation by room zone"
            >
              {ZONE_OPTIONS.map((z) => {
                const active = z.id === zoneFocus;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setZoneFocus(z.id)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-charcoal text-white'
                        : 'text-charcoal/75 hover:text-charcoal hover:bg-white'
                    }`}
                  >
                    {z.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Zone Guidance Bar */}
          <div className="bg-strip border border-borderlight rounded-[2px] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-charcoal/85">
            <ShieldCheck className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
            <span>{activeZone.recommendation}</span>
          </div>

          {/* Mobile & Tablet Stacked Comparison Cards (No horizontal scroll required) */}
          <div className="lg:hidden space-y-4">
            {MATERIALS.map((mat) => {
              const isHighlighted =
                zoneFocus !== 'all' && mat.recommendedZones.includes(zoneFocus);
              return (
                <article
                  key={mat.id}
                  className={`border rounded-[3px] p-4 space-y-4 bg-white ${
                    isHighlighted ? 'border-bronze ring-1 ring-bronze/60' : 'border-borderlight'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-borderlight">
                    <div className="space-y-1 min-w-0">
                      <div className="text-[11px] font-medium text-bronze-dark">
                        {mat.studioRole}
                      </div>
                      <h3 className="text-base font-bold text-charcoal leading-snug">
                        {mat.name}
                      </h3>
                      <div className="text-[11px] text-charcoal/60">{mat.standard}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <CoreCrossSectionThumb id={mat.id} />
                      <span className="font-mono text-xs font-semibold text-charcoal tabular-nums">
                        {mat.indicativeRange}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {rows.map((row) => {
                      const cell = row.renderCell(mat);
                      const barColor =
                        cell.rating >= 90
                          ? 'bg-bronze-dark'
                          : cell.rating >= 70
                          ? 'bg-charcoal'
                          : 'bg-charcoal/35';
                      return (
                        <div key={row.key} className="space-y-1.5 bg-strip/60 p-3 rounded-[2px]">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-charcoal">{row.label}</span>
                            <span className="font-mono text-[11px] text-charcoal/75 tabular-nums">
                              {cell.rating}/100
                            </span>
                          </div>
                          <div className="text-xs font-medium text-bronze-dark">
                            {cell.summary}
                          </div>
                          <div className="h-1.5 w-full bg-white rounded-[1px] overflow-hidden border border-borderlight/50">
                            <div
                              className={`h-full ${barColor}`}
                              style={{ width: `${cell.rating}%` }}
                            />
                          </div>
                          <p className="text-xs text-charcoal/70 leading-relaxed">
                            {cell.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                    <div className="border border-borderlight rounded-[2px] p-2.5">
                      <div className="text-[11px] text-charcoal/65 font-medium">Density &amp; Core</div>
                      <div className="font-mono text-charcoal/85 mt-0.5">{mat.density}</div>
                    </div>
                    <div className="border border-borderlight rounded-[2px] p-2.5">
                      <div className="text-[11px] text-charcoal/65 font-medium">CNC &amp; Edge Sealing</div>
                      <div className="text-charcoal/80 mt-0.5">{mat.cncEdgeFinish}</div>
                    </div>
                  </div>
                  <div className="text-xs text-charcoal/75 leading-relaxed">
                    <span className="font-semibold text-charcoal">Recommended Zones: </span>
                    {mat.bestFor}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Desktop Side-by-Side Comparison Matrix */}
          <div className="hidden lg:block overflow-x-auto">
            <div className="min-w-[780px] border border-borderlight rounded-[3px] divide-y divide-borderlight bg-white">
              {/* Material Column Headers */}
              <div className="grid grid-cols-12 bg-strip">
                <div className="col-span-3 p-4 flex flex-col justify-end">
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
                    Evaluation Criteria
                  </span>
                </div>
                {MATERIALS.map((mat) => {
                  const isHighlighted =
                    zoneFocus !== 'all' && mat.recommendedZones.includes(zoneFocus);
                  return (
                    <div
                      key={mat.id}
                      className={`col-span-3 p-4 border-l border-borderlight space-y-2 transition-colors ${
                        isHighlighted ? 'bg-white ring-1 ring-inset ring-bronze' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <CoreCrossSectionThumb id={mat.id} />
                        {mat.id !== 'particle-board' && (
                          <CheckCircle2 className="w-4 h-4 text-bronze-dark shrink-0" />
                        )}
                      </div>
                      <div>
                        <div className="text-[11px] font-medium text-bronze-dark">
                          {mat.studioRole}
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-charcoal mt-0.5">
                          {mat.name}
                        </h3>
                        <div className="text-[11px] text-charcoal/60 mt-0.5">
                          {mat.standard}
                        </div>
                      </div>
                      <div className="font-mono text-xs font-semibold text-charcoal tabular-nums pt-1 border-t border-borderlight/70">
                        {mat.indicativeRange}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 3 Core Requested Criteria Rows: Water Resistance, Screw Holding, Warranty */}
              {rows.map((row) => (
                <div key={row.key} className="grid grid-cols-12">
                  <div className="col-span-3 p-4 bg-strip/40 flex flex-col justify-center">
                    <div className="text-xs sm:text-sm font-semibold text-charcoal">
                      {row.label}
                    </div>
                  </div>
                  {MATERIALS.map((mat) => {
                    const cell = row.renderCell(mat);
                    const isHighlighted =
                      zoneFocus !== 'all' && mat.recommendedZones.includes(zoneFocus);
                    const barColor =
                      cell.rating >= 90
                        ? 'bg-bronze-dark'
                        : cell.rating >= 70
                        ? 'bg-charcoal'
                        : 'bg-charcoal/35';

                    return (
                      <div
                        key={mat.id}
                        className={`col-span-3 p-4 border-l border-borderlight space-y-2 ${
                          isHighlighted ? 'bg-strip/40' : 'bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-charcoal">{cell.summary}</span>
                          <span className="font-mono text-[11px] text-charcoal/70 tabular-nums shrink-0">
                            {cell.rating}/100
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-strip rounded-[1px] overflow-hidden">
                          <div
                            className={`h-full ${barColor}`}
                            style={{ width: `${cell.rating}%` }}
                          />
                        </div>
                        <p className="text-xs text-charcoal/70 leading-relaxed">
                          {cell.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ))}

              {/* Technical Density, CNC & Ideal Usage Rows */}
              <div className="grid grid-cols-12">
                <div className="col-span-3 p-4 bg-strip/40 flex items-center">
                  <span className="text-xs sm:text-sm font-semibold text-charcoal">
                    Core Density &amp; Structure
                  </span>
                </div>
                {MATERIALS.map((mat) => (
                  <div
                    key={mat.id}
                    className="col-span-3 p-4 border-l border-borderlight text-xs font-mono text-charcoal/80 tabular-nums"
                  >
                    {mat.density}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-12">
                <div className="col-span-3 p-4 bg-strip/40 flex items-center">
                  <span className="text-xs sm:text-sm font-semibold text-charcoal">
                    5-Axis CNC &amp; Edge Sealing
                  </span>
                </div>
                {MATERIALS.map((mat) => (
                  <div
                    key={mat.id}
                    className="col-span-3 p-4 border-l border-borderlight text-xs text-charcoal/75"
                  >
                    {mat.cncEdgeFinish}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-12">
                <div className="col-span-3 p-4 bg-strip/40 flex items-center">
                  <span className="text-xs sm:text-sm font-semibold text-charcoal">
                    Recommended Home Zones
                  </span>
                </div>
                {MATERIALS.map((mat) => (
                  <div
                    key={mat.id}
                    className="col-span-3 p-4 border-l border-borderlight text-xs text-charcoal/75 leading-relaxed"
                  >
                    {mat.bestFor}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer Actions */}
        <div className="border-t border-borderlight bg-strip px-4 sm:px-7 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-charcoal/65">
            Final substrate selection &amp; fixed BOQ pricing are finalized privately after a site visit.
          </span>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestSampleBox('Physical Core Sample Box (IS 710 BWP vs HDHMR)');
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{copy.sampleBtn}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 sm:py-2 bg-white border border-charcoal text-charcoal hover:bg-white/70 text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
            >
              {copy.closeBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
