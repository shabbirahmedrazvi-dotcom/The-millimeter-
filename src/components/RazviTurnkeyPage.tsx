import React, { useMemo, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { RazviLogo } from './BrandLogos';
import { CatalogItem, LanguageCode } from '../data/catalogData';
import { APP_STRINGS } from '../data/i18n';
import { buildWhatsAppQuoteUrl } from '../utils/boqGenerator';
import { ResponsiveImage } from './ResponsiveImage';

interface RazviTurnkeyPageProps {
  language: LanguageCode;
  items: CatalogItem[];
  shortlistedIds: string[];
  onInspectItem: (item: CatalogItem, swatchIndex: number) => void;
  onToggleShortlist: (item: CatalogItem, swatchIndex: number) => void;
  onOpenCallbackModal: (presetSubject?: string) => void;
  onSwitchToMillimeter: () => void;
}

const TURNKEY_PHASES = [
  {
    num: '01.',
    title: 'Architectural Space Planning & 3D VR',
    detail:
      'Laser site audit, furniture layouts, electrical/plumbing GFC drawings, and 1:1 photorealistic walkthroughs before production begins.',
    deliverable: 'Days 1–10',
  },
  {
    num: '02.',
    title: 'Civil, False Ceiling & Lighting',
    detail:
      'Demolition, gypsum and moisture-resistant cove ceilings, concealed magnetic tracks, and acoustic wall treatments.',
    deliverable: 'Days 11–22',
  },
  {
    num: '03.',
    title: 'MEP, Electrical & Concealed Plumbing',
    detail:
      'FRLS concealed copper wiring, Schneider/Havells modular DBs, pressurized diverter plumbing, and kitchen chimney/HVAC ducting.',
    deliverable: 'Days 15–26',
  },
  {
    num: '04.',
    title: 'Flooring, Stone & Wall Cladding',
    detail:
      'Precision-laid Italian marble, honed travertine slabs, engineered oak planks, and large-format porcelain surfaces.',
    deliverable: 'Days 22–32',
  },
  {
    num: '05.',
    title: 'CNC Modular Millwork (by the Millimeter)',
    detail:
      'Factory-manufactured IS 710 kitchens, wardrobes, and fluted consoles delivered flat-packed and assembled with zero carpentry dust.',
    deliverable: 'Days 30–40',
  },
  {
    num: '06.',
    title: 'Bespoke Furniture, Paint & Handover',
    detail:
      'Custom upholstered seating, luxury emulsion or limewash finishes, hardware calibration, and a 120-point quality sign-off.',
    deliverable: 'Days 41–45',
  },
];

const COMPARISON_ROWS = [
  {
    criterion: 'Pricing & BOQ Transparency',
    razvi: 'Itemized fixed-price BOQ locked before execution; zero mid-project escalation.',
    local: 'Lump-sum estimates with frequent material and labor add-ons.',
  },
  {
    criterion: 'Woodwork & Edge Finishing',
    razvi: '0.1 mm CNC machining + 0.8 mm German PUR moisture-proof sealing.',
    local: 'Hand-cut site carpentry with manual cold-glue edge tape peeling.',
  },
  {
    criterion: 'Handover Timeline',
    razvi: '45-day contractual turnkey schedule backed by milestone tracking.',
    local: 'Open-ended 4–7 month delays across uncoordinated subcontractors.',
  },
  {
    criterion: 'Single Point of Accountability',
    razvi: 'Dedicated Project Architect + Site Engineer from civil work to deep clean.',
    local: 'Homeowner coordinates separate mason, electrician, painter, and carpenter.',
  },
  {
    criterion: 'Warranty & After-Sales',
    razvi: '10-year structural & PUR warranty with documented hardware serials.',
    local: 'No formal post-handover coverage once final labor payment clears.',
  },
];

type PropertyType = '2 BHK' | '3 BHK' | '4 BHK / Villa' | 'Commercial';
type FinishTier = 'Essential' | 'Signature' | 'Bespoke Luxury';

const BASE_AREA_BY_PROPERTY: Record<PropertyType, number> = {
  '2 BHK': 950,
  '3 BHK': 1450,
  '4 BHK / Villa': 2400,
  Commercial: 1800,
};

const RATE_BY_TIER: Record<FinishTier, { min: number; max: number; desc: string }> = {
  Essential: {
    min: 980,
    max: 1100,
    desc: '₹980–₹1,100/sq.ft indicative · HDHMR Pro, HPL laminates, Hettich fittings & false ceiling.',
  },
  Signature: {
    min: 1100,
    max: 1150,
    desc: '₹1,100–₹1,150/sq.ft indicative · IS 710 BWP marine kitchens, acrylic/PU & Blum hardware.',
  },
  'Bespoke Luxury': {
    min: 1150,
    max: 1190,
    desc: '₹1,150–₹1,190/sq.ft indicative · Smoked veneers, glass wardrobes & stone cladding.',
  },
};

const SCOPE_ITEMS = [
  { id: 'kitchen', label: 'Modular Kitchen & Utility', factor: 0.28 },
  { id: 'wardrobes', label: 'Wardrobes & Dressers', factor: 0.30 },
  { id: 'ceiling', label: 'False Ceiling & Profile Lighting', factor: 0.16 },
  { id: 'living', label: 'TV Wall, Crockery & Pooja', factor: 0.14 },
  { id: 'paint', label: 'Painting, Wallpaper & Deep Clean', factor: 0.12 },
];

export const RazviTurnkeyPage: React.FC<RazviTurnkeyPageProps> = ({
  language,
  items,
  shortlistedIds,
  onInspectItem,
  onToggleShortlist,
  onOpenCallbackModal,
  onSwitchToMillimeter,
}) => {
  const s = APP_STRINGS[language];
  const [propertyType, setPropertyType] = useState<PropertyType>('3 BHK');
  const [tier, setTier] = useState<FinishTier>('Signature');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'kitchen',
    'wardrobes',
    'ceiling',
    'living',
    'paint',
  ]);

  const toggleScope = (id: string) => {
    setSelectedScopes((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((s) => s !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const estimate = useMemo(() => {
    const baseSqFt = BASE_AREA_BY_PROPERTY[propertyType];
    const scopeWeight = SCOPE_ITEMS.filter((s) =>
      selectedScopes.includes(s.id)
    ).reduce((acc, s) => acc + s.factor, 0);
    const tierRates = RATE_BY_TIER[tier];
    const minLakhs = ((baseSqFt * tierRates.min * scopeWeight) / 100000).toFixed(1);
    const maxLakhs = ((baseSqFt * tierRates.max * scopeWeight) / 100000).toFixed(1);
    const days =
      propertyType === '2 BHK'
        ? 38
        : propertyType === '3 BHK'
        ? 45
        : propertyType === '4 BHK / Villa'
        ? 60
        : 50;
    return { minLakhs, maxLakhs, days, baseSqFt };
  }, [propertyType, tier, selectedScopes]);

  return (
    <div>
      {/* Dedicated Razvi Interior Turnkey Hero */}
      <section className="bg-strip border-b border-borderlight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <div className="inline-block bg-white border border-borderlight rounded-[2px] px-3 py-1.5 mb-5">
                  <RazviLogo className="h-8 w-auto" idSuffix="razvi-page" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-2">
                  {s.turnkeyKicker}
                </p>
                <h1 className="text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] tracking-tight text-charcoal mb-4">
                  {s.turnkeyTitle}
                </h1>
                <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed max-w-xl">
                  From civil modifications, MEP, and false ceilings to precision modular
                  joinery manufactured at <span className="font-semibold text-charcoal">the Millimeter</span>—Razvi
                  Interior manages every drawing, material batch, and site milestone under
                  one fixed-price contract.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenCallbackModal(
                      `Razvi Turnkey Consultation — ${propertyType} (${tier})`
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-charcoal hover:bg-bronze-dark text-white text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{s.turnkeyCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onSwitchToMillimeter}
                  className="px-4 py-3 bg-white border border-borderlight hover:border-charcoal text-charcoal text-sm font-medium rounded-[2px] transition-colors text-center cursor-pointer"
                >
                  Need Standalone CNC Cabinets? Visit the Millimeter
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] rounded-[3px] overflow-hidden border border-borderlight relative bg-charcoal">
                <ResponsiveImage
                  src="/src/assets/images/living_tv_console_1797566557790.jpg"
                  alt="Razvi Interior turnkey living room with fluted oak paneling and travertine console"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  priority
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white flex items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-medium">
                    Turnkey Residence · Whitefield, Bengaluru
                  </span>
                  <span className="font-mono text-xs text-bronze tabular-nums">
                    45-Day Handover
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Turnkey Guarantees */}
          <div className="mt-10 pt-8 border-t border-borderlight grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-charcoal tabular-nums">
                Under ₹1,200 / sq.ft
              </div>
              <div className="text-xs text-charcoal/70">
                Indicative Base · Final Quote Discussed Privately After Site Visit
              </div>
            </div>
            <div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-charcoal tabular-nums">
                0% Escalation
              </div>
              <div className="text-xs text-charcoal/70">
                Locked Itemized BOQ Before Day-1 Site Work
              </div>
            </div>
            <div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-charcoal tabular-nums">
                45 Days
              </div>
              <div className="text-xs text-charcoal/70">
                On-Time Residential Handover Guarantee
              </div>
            </div>
            <div>
              <div className="font-mono text-xl sm:text-2xl font-bold text-charcoal tabular-nums">
                10 Years
              </div>
              <div className="text-xs text-charcoal/70">
                Structural, Hardware &amp; Waterproofing Warranty
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Turnkey Home Budget & Milestone Estimator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1.5">
                Instant Project Estimator
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-2">
                Plan Your Turnkey Interior Budget
              </h2>
              <p className="text-sm text-charcoal/70">
                Configure your property type, finish grade, and rooms to preview your
                factory-backed turnkey budget and milestone schedule.
              </p>
            </div>

            {/* Property Selector */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-charcoal mb-2">
                01. Select Property Type
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(Object.keys(BASE_AREA_BY_PROPERTY) as PropertyType[]).map((prop) => (
                  <button
                    key={prop}
                    type="button"
                    onClick={() => setPropertyType(prop)}
                    className={`py-2.5 px-3 text-xs font-semibold rounded-[2px] border transition-colors cursor-pointer ${
                      propertyType === prop
                        ? 'bg-charcoal text-white border-charcoal'
                        : 'bg-white text-charcoal/80 border-borderlight hover:border-bronze'
                    }`}
                  >
                    {prop}
                  </button>
                ))}
              </div>
            </div>

            {/* Finish Tier */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-charcoal mb-2">
                02. Finish &amp; Core Material Grade
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(Object.keys(RATE_BY_TIER) as FinishTier[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTier(t)}
                    className={`p-3.5 text-left rounded-[2px] border transition-colors cursor-pointer ${
                      tier === t
                        ? 'bg-strip border-charcoal'
                        : 'bg-white border-borderlight hover:border-bronze'
                    }`}
                  >
                    <div className="text-sm font-semibold text-charcoal mb-1">{t}</div>
                    <p className="text-xs text-charcoal/65 leading-relaxed">
                      {RATE_BY_TIER[t].desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Scope Checkboxes */}
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-charcoal mb-2">
                03. Included Turnkey Rooms &amp; Trades
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SCOPE_ITEMS.map((item) => {
                  const checked = selectedScopes.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleScope(item.id)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-[2px] border text-xs transition-colors cursor-pointer ${
                        checked
                          ? 'bg-strip border-charcoal font-medium text-charcoal'
                          : 'bg-white border-borderlight text-charcoal/65 hover:border-bronze'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`w-4 h-4 rounded-[2px] flex items-center justify-center border ${
                          checked
                            ? 'bg-[#7D5A2E] border-bronze text-white'
                            : 'border-charcoal/30'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Budget Summary Card */}
          <div className="lg:col-span-5 bg-charcoal text-white rounded-[3px] p-6 sm:p-8 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-bronze mb-1">
                Indicative Turnkey Estimate
              </div>
              <div className="font-mono text-3xl sm:text-4xl font-bold tabular-nums">
                ₹{estimate.minLakhs}L – ₹{estimate.maxLakhs}L
              </div>
              <div className="text-xs text-white/65 mt-1 font-mono tabular-nums">
                {propertyType} (~{estimate.baseSqFt} sq.ft) · {tier} · {estimate.days} Days
              </div>
              <p className="text-xs text-white/75 mt-2.5 leading-relaxed">
                Indicative pre-visit estimate below ₹1,200/sq.ft. Final quotation is
                tailored and finalized privately after our site visit &amp; discussion.
              </p>
            </div>

            <div className="border-t border-white/15 pt-5 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wide text-white/80">
                Transparent Payment Milestones
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white/5 border border-white/10 p-3 rounded-[2px]">
                  <div className="font-mono text-bronze font-semibold tabular-nums">10%</div>
                  <div className="text-white/80 mt-0.5">Site Audit &amp; 3D Design Lock</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-3 rounded-[2px]">
                  <div className="font-mono text-bronze font-semibold tabular-nums">40%</div>
                  <div className="text-white/80 mt-0.5">CNC Factory Production Start</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-3 rounded-[2px]">
                  <div className="font-mono text-bronze font-semibold tabular-nums">40%</div>
                  <div className="text-white/80 mt-0.5">Material Dispatch to Site</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-3 rounded-[2px]">
                  <div className="font-mono text-bronze font-semibold tabular-nums">10%</div>
                  <div className="text-white/80 mt-0.5">120-Point QC &amp; Handover</div>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  onOpenCallbackModal(
                    `Lock Turnkey Quote: ${propertyType} ${tier} (₹${estimate.minLakhs}L–₹${estimate.maxLakhs}L)`
                  )
                }
                className="w-full py-3 bg-[#7D5A2E] hover:bg-[#664823] text-white text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
              >
                Book Design Audit &amp; Itemized BOQ
              </button>
              <a
                href={buildWhatsAppQuoteUrl({
                  scope: `Razvi Turnkey Estimate — ${propertyType} (${tier})`,
                  totalSqFt: estimate.baseSqFt,
                  details: `Indicative Budget ₹${estimate.minLakhs}L – ₹${estimate.maxLakhs}L · Handover: ${estimate.days} Days · Selected Scopes: ${selectedScopes.join(', ')}`,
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

      {/* 6-Stage End-to-End Execution Timeline */}
      <section className="bg-strip border-y border-borderlight py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1.5">
              End-to-End Execution
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
              Six Managed Phases from Bare Shell to Key Handover
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TURNKEY_PHASES.map((phase) => (
              <div
                key={phase.num}
                className="bg-white border border-borderlight rounded-[3px] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-charcoal/60 mb-3">
                    <span className="text-bronze-dark font-semibold">{phase.num}</span>
                    <span className="tabular-nums">{phase.deliverable}</span>
                  </div>
                  <h3 className="text-base font-semibold text-charcoal mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-sm text-charcoal/70 leading-relaxed">
                    {phase.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitor Benchmark Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1.5">
            The Factory-Backed Advantage
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
            Razvi Interior Turnkey vs. Unorganized Local Contractors
          </h2>
        </div>

        {/* Mobile stacked comparison cards */}
        <div className="md:hidden space-y-3">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.criterion}
              className="border border-borderlight rounded-[3px] bg-white p-4 space-y-2.5"
            >
              <div className="text-sm font-bold text-charcoal">{row.criterion}</div>
              <div className="p-2.5 bg-strip rounded-[2px] flex items-start gap-2 text-xs text-charcoal/90">
                <CheckCircle2 className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-charcoal mb-0.5">
                    Razvi Interior × the Millimeter
                  </span>
                  {row.razvi}
                </div>
              </div>
              <div className="px-2.5 text-xs text-charcoal/60">
                <span className="font-medium text-charcoal/75">Local Contractors: </span>
                {row.local}
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop comparison table */}
        <div className="hidden md:block overflow-x-auto border border-borderlight rounded-[3px]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-strip border-b border-borderlight">
                <th className="py-3.5 px-5 font-semibold text-charcoal w-1/4">
                  Project Dimension
                </th>
                <th className="py-3.5 px-5 font-semibold text-charcoal w-[38%]">
                  Razvi Interior × the Millimeter
                </th>
                <th className="py-3.5 px-5 font-semibold text-charcoal/65 w-[37%]">
                  Site Carpentry / Local Contractors
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderlight">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion} className="bg-white">
                  <td className="py-4 px-5 font-medium text-charcoal">
                    {row.criterion}
                  </td>
                  <td className="py-4 px-5 text-charcoal/85">
                    <span className="inline-flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                      <span>{row.razvi}</span>
                    </span>
                  </td>
                  <td className="py-4 px-5 text-charcoal/60">{row.local}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Razvi Interior Signature Turnkey Suites */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1">
              Curated Residence Suites
            </p>
            <h2 className="text-2xl font-bold text-charcoal">
              Razvi Interior Signature Installations
            </h2>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs text-charcoal/65">
            <ShieldCheck className="w-4 h-4 text-bronze-dark" />
            <span>Every suite includes site MEP coordination + 10-year warranty</span>
          </div>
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
                  {item.image && (
                    <ResponsiveImage
                      src={item.image}
                      alt={item.name}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs text-charcoal/60 mb-1">
                      <span className="font-medium text-bronze-dark">{item.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.coreMaterial}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-charcoal mb-1.5">
                      {item.name}
                    </h3>
                    <p className="text-sm text-charcoal/70 line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-borderlight">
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
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
