import React from 'react';
import { ArrowRight, Compass, Search } from 'lucide-react';
import { MillimeterLogo, RazviLogo } from './BrandLogos';
import { ResponsiveImage } from './ResponsiveImage';
import {
  BrandFilter,
  CATEGORIES,
  CategoryId,
  COPY_BY_LANG,
  LanguageCode,
} from '../data/catalogData';
import { APP_STRINGS } from '../data/i18n';
import type { ShowroomZoneId } from './vrShowroomScene';

interface HeroAndFilterStripProps {
  language: LanguageCode;
  activeCategory: CategoryId;
  brandFilter: BrandFilter;
  searchQuery: string;
  totalMatching: number;
  onSelectCategory: (cat: CategoryId) => void;
  onBrandChange: (brand: BrandFilter) => void;
  onSearchChange: (q: string) => void;
  onOpenCallbackModal: (presetSubject?: string) => void;
  onOpenVrShowroom: (zone?: ShowroomZoneId) => void;
}

const FACTORY_KPI_STRIP = [
  {
    metric: '±0.1 mm',
    label: '5-Axis CNC Nesting Tolerance',
  },
  {
    metric: 'IS 710 BWP',
    label: 'Boiling Waterproof Marine Core',
  },
  {
    metric: '45 Days',
    label: 'Factory-to-Install Handover',
  },
  {
    metric: '10 Years',
    label: 'Structural & PUR Seal Warranty',
  },
];

export const HeroAndFilterStrip: React.FC<HeroAndFilterStripProps> = ({
  language,
  activeCategory,
  brandFilter,
  searchQuery,
  totalMatching,
  onSelectCategory,
  onBrandChange,
  onSearchChange,
  onOpenCallbackModal,
  onOpenVrShowroom,
}) => {
  const copy = COPY_BY_LANG[language];
  const s = APP_STRINGS[language];

  return (
    <>
      {/* 3. DARK PROMOTIONAL HERO BANNER */}
      <section className="promo-banner text-white">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          {/* Dual-Brand Lockup (Dark Background Variant) */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-7">
            <div className="bg-white rounded-[3px] px-3 py-1.5 shadow-sm">
              <RazviLogo className="h-7 sm:h-8 w-auto" idSuffix="hero" />
            </div>
            <span className="text-bronze text-lg font-light" aria-hidden="true">
              ×
            </span>
            <MillimeterLogo
              variant="dark"
              className="h-9 sm:h-11 w-auto"
              idSuffix="hero"
            />
          </div>

          {/* 2-Column Split: Proposition Left + 16:9 Architectural Hero Visual Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs sm:text-[13px] tracking-wide text-bronze font-medium mb-3">
                  {copy.heroKicker}
                </p>
                <h1 className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-white mb-5">
                  {copy.heroTitle}
                </h1>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl mb-7 sm:mb-8">
                  {copy.heroSubtitle}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCallbackModal('Schedule Site Measurement')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#7D5A2E] hover:bg-[#664823] text-white text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{copy.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenVrShowroom('overview')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/25 hover:border-bronze text-white text-sm font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Compass className="w-4 h-4 text-bronze" />
                  <span>{s.heroVrBtn}</span>
                </button>
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 sm:py-3 text-white/85 hover:text-bronze text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{copy.secondaryCta}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[240px] sm:min-h-[320px] rounded-[3px] overflow-hidden border border-white/15 bg-charcoal">
                <ResponsiveImage
                  src="/src/assets/images/hero_modular_kitchen_1797566557472.jpg"
                  alt="Smoked walnut and cashmere lacquer modular island kitchen manufactured by the Millimeter"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  priority
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 py-3.5 flex items-center justify-between gap-4">
                  <span className="text-xs text-white/90 font-medium">
                    Monolith Island Kitchen · IS 710 Marine Core
                  </span>
                  <span className="font-mono text-xs tabular-nums text-bronze whitespace-nowrap">
                    0.8 mm German PUR
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column KPI Strip Below Hero Split */}
          <div className="mt-10 pt-8 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {FACTORY_KPI_STRIP.map((item) => (
              <div key={item.metric} className="space-y-1">
                <div className="font-mono text-xl sm:text-2xl font-semibold text-bronze tabular-nums">
                  {item.metric}
                </div>
                <div className="text-xs sm:text-[13px] text-white/75 leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEDICATED BRAND HOME PAGES ENTRY STRIP */}
      <section
        aria-label="Explore Individual Brand Pages"
        className="bg-white border-b border-borderlight py-8 sm:py-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-borderlight bg-strip rounded-[3px] p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-block bg-white border border-borderlight rounded-[2px] px-2.5 py-1">
                <RazviLogo className="h-6 w-auto" idSuffix="entry" />
              </div>
              <h2 className="text-xl font-bold text-charcoal">
                {s.razviEntryTitle}
              </h2>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                Complete architectural design, civil works, MEP, false ceilings, stone
                cladding, and full residence execution with locked BOQ pricing and a 45-day
                handover timeline.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between pt-3 border-t border-borderlight gap-3">
              <span className="text-xs font-mono text-charcoal/75 tabular-nums">
                Starting ₹1,100 / sq.ft · Turnkey
              </span>
              <button
                type="button"
                onClick={() => {
                  onBrandChange('Razvi Interior');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-charcoal hover:bg-bronze-dark text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{s.openRazviBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="border border-borderlight bg-charcoal text-white rounded-[3px] p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <MillimeterLogo variant="dark" className="h-8 w-auto" idSuffix="entry" />
              <h2 className="text-xl font-bold text-white">
                {s.millimeterEntryTitle}
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Cut-to-size panels, ready-to-assemble IS 710 BWP &amp; HDHMR carcass boxes,
                5-axis fluted shutters, and Blum/Hettich pre-boring with 0.8 mm German PUR
                edge sealing.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between pt-3 border-t border-white/15 gap-3">
              <span className="text-xs font-mono text-bronze tabular-nums">
                Starting ₹1,100 / sq.ft · CNC OEM
              </span>
              <button
                type="button"
                onClick={() => {
                  onBrandChange('the Millimeter');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{s.openMillimeterBtn}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HORIZONTAL CATEGORY & BRAND FILTER STRIP */}
      <section
        aria-label="Modular Catalog Filters"
        className="bg-strip border-b border-borderlight"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Category Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-charcoal text-white'
                      : 'bg-white text-charcoal/80 border border-borderlight hover:border-bronze hover:text-charcoal'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Brand Segmented Control + Inline Search */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div className="inline-flex items-center bg-white border border-borderlight rounded-[2px] p-0.5 max-w-full overflow-x-auto no-scrollbar">
              {(['all', 'Razvi Interior', 'the Millimeter'] as BrandFilter[]).map(
                (brand) => {
                  const isActive = brandFilter === brand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => onBrandChange(brand)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-[1px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#7D5A2E] text-white'
                          : 'text-charcoal/70 hover:text-charcoal'
                      }`}
                    >
                      {brand === 'all' ? 'All Brands' : brand}
                    </button>
                  );
                }
              )}
            </div>

            <div className="relative w-full sm:w-auto sm:flex-initial sm:min-w-[210px]">
              <Search className="w-3.5 h-3.5 text-charcoal/45 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter systems or hardware..."
                aria-label="Filter catalog items"
                className="w-full bg-white border border-borderlight rounded-[2px] pl-8 pr-3 py-2 sm:py-1.5 text-xs text-charcoal focus:outline-none focus:border-bronze"
              />
            </div>

            <span className="text-xs text-charcoal/65 font-mono tabular-nums whitespace-nowrap">
              {totalMatching} {totalMatching === 1 ? 'system' : 'systems'}
            </span>
          </div>
        </div>
      </section>
    </>
  );
};
