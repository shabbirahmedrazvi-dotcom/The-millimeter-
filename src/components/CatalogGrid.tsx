import React, { useState } from 'react';
import { Check, Plus, Scale, SlidersHorizontal } from 'lucide-react';
import { CatalogItem, COPY_BY_LANG, LanguageCode } from '../data/catalogData';
import { ResponsiveImage } from './ResponsiveImage';

interface CatalogGridProps {
  language: LanguageCode;
  items: CatalogItem[];
  shortlistedIds: string[];
  onInspectItem: (item: CatalogItem, selectedSwatchIndex: number) => void;
  onToggleShortlist: (item: CatalogItem, swatchIndex: number) => void;
  onResetFilters: () => void;
  onOpenMaterialCompare: () => void;
}

export const TechnicalDiagramVisual: React.FC<{
  type: 'cnc-fluted' | 'bwp-carcass';
  title: string;
}> = ({ type, title }) => {
  if (type === 'cnc-fluted') {
    return (
      <div
        className="w-full h-full bg-[#1F1E1C] text-white p-5 flex flex-col justify-between relative overflow-hidden"
        aria-label={`${title} technical cross section`}
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-white/60">
          <span>5-AXIS CNC FLUTE PROFILE</span>
          <span className="text-bronze">±0.05 mm</span>
        </div>
        <svg viewBox="0 0 320 120" className="w-full h-28 my-2" fill="none">
          <path
            d="M12 88 H308 V102 H12 Z"
            fill="#2E2B27"
            stroke="#B58C52"
            strokeWidth="1.2"
          />
          {Array.from({ length: 14 }).map((_, idx) => {
            const x = 18 + idx * 21;
            return (
              <path
                key={idx}
                d={`M${x} 88 V34 C${x} 24, ${x + 14} 24, ${x + 14} 34 V88`}
                fill="#3E3933"
                stroke="#D8CBB8"
                strokeWidth="1.1"
              />
            );
          })}
          <line x1="12" y1="16" x2="308" y2="16" stroke="#B58C52" strokeDasharray="3 3" strokeWidth="1" />
          <circle cx="160" cy="16" r="3" fill="#B58C52" />
        </svg>
        <div className="flex items-center justify-between text-[11px] font-mono text-white/70 border-t border-white/10 pt-2">
          <span>HDHMR 850 kg/m³</span>
          <span>35 mm Hinge Boring</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full bg-[#F2EFEA] text-charcoal p-5 flex flex-col justify-between relative overflow-hidden"
      aria-label={`${title} carcass assembly diagram`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-charcoal/65">
        <span>IS 710 BWP CARCASS SECTION</span>
        <span className="text-bronze-dark font-medium">4-EDGE PUR</span>
      </div>
      <svg viewBox="0 0 320 120" className="w-full h-28 my-2" fill="none">
        <rect x="28" y="18" width="264" height="86" stroke="#1C1B19" strokeWidth="1.6" fill="#FFFFFF" />
        <rect x="38" y="28" width="244" height="66" stroke="#B58C52" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="158" y1="18" x2="158" y2="104" stroke="#1C1B19" strokeWidth="1.4" />
        <rect x="48" y="42" width="98" height="18" fill="#E9E5DD" stroke="#1C1B19" strokeWidth="1" />
        <rect x="48" y="68" width="98" height="18" fill="#E9E5DD" stroke="#1C1B19" strokeWidth="1" />
        <circle cx="146" cy="51" r="2.5" fill="#B58C52" />
        <circle cx="146" cy="77" r="2.5" fill="#B58C52" />
        <line x1="176" y1="48" x2="266" y2="48" stroke="#1C1B19" strokeWidth="1.2" />
        <line x1="176" y1="74" x2="266" y2="74" stroke="#1C1B19" strokeWidth="1.2" />
      </svg>
      <div className="flex items-center justify-between text-[11px] font-mono text-charcoal/70 border-t border-charcoal/10 pt-2">
        <span>18 mm Calibrated Core</span>
        <span>Minifix + Dowels</span>
      </div>
    </div>
  );
};

export const CatalogGrid: React.FC<CatalogGridProps> = ({
  language,
  items,
  shortlistedIds,
  onInspectItem,
  onToggleShortlist,
  onResetFilters,
  onOpenMaterialCompare,
}) => {
  const copy = COPY_BY_LANG[language];
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-charcoal mb-2.5">
            {copy.catalogHeading}
          </h2>
          <p className="text-sm sm:text-base text-charcoal/70 leading-relaxed">
            {copy.catalogSubheading}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenMaterialCompare}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-strip border border-borderlight hover:border-charcoal text-xs font-semibold text-charcoal rounded-[2px] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
        >
          <Scale className="w-3.5 h-3.5 text-bronze-dark" />
          <span>Compare Core Substrates (IS 710 vs HDHMR)</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="border border-borderlight bg-strip rounded-[3px] p-10 text-center">
          <p className="text-base font-medium text-charcoal mb-2">
            No modular systems matched your current filter or search.
          </p>
          <p className="text-sm text-charcoal/65 mb-5">
            Try clearing your search term or switching back to all brands and categories.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="px-4 py-2 bg-charcoal text-white text-xs font-medium rounded-[2px] hover:bg-bronze-dark transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((item) => {
            const activeSwatchIdx = selectedSwatches[item.id] ?? 0;
            const activeSwatch = item.finishes[activeSwatchIdx] || item.finishes[0];
            const isShortlisted = shortlistedIds.includes(item.id);
            const hasImageError = failedImages[item.id];

            return (
              <article
                key={item.id}
                className="group bg-white border border-borderlight rounded-[3px] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* 4:3 Visual Container */}
                <button
                  type="button"
                  onClick={() => onInspectItem(item, activeSwatchIdx)}
                  className="aspect-[4/3] w-full bg-strip overflow-hidden relative text-left cursor-pointer"
                  aria-label={`Inspect ${item.name} specifications`}
                >
                  {item.image && !hasImageError ? (
                    <ResponsiveImage
                      src={item.image}
                      alt={`${item.name} by ${item.brand}`}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <TechnicalDiagramVisual
                      type={item.diagramType || 'bwp-carcass'}
                      title={item.name}
                    />
                  )}
                </button>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-charcoal/60 mb-1.5">
                      <span className="font-medium text-bronze-dark">{item.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.coreMaterial}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.tolerance}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-charcoal leading-snug mb-2">
                      {item.name}
                    </h3>

                    <p className="text-sm text-charcoal/70 leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>

                  {/* Finish Swatches + Price Baseline */}
                  <div className="pt-3 border-t border-borderlight space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 -ml-1">
                        {item.finishes.map((swatch, idx) => (
                          <button
                            key={swatch.name}
                            type="button"
                            onClick={() =>
                              setSelectedSwatches((prev) => ({
                                ...prev,
                                [item.id]: idx,
                              }))
                            }
                            aria-label={`Select ${swatch.name} finish`}
                            title={`${swatch.name} (${swatch.surface})`}
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 cursor-pointer group/swatch"
                          >
                            <span
                              className={`w-5 h-5 rounded-full border transition-transform block ${
                                activeSwatchIdx === idx
                                  ? 'border-charcoal scale-110 ring-1 ring-bronze ring-offset-1'
                                  : 'border-charcoal/25 group-hover/swatch:scale-105'
                              }`}
                              style={{ backgroundColor: swatch.hex }}
                            />
                          </button>
                        ))}
                        <span className="text-xs text-charcoal/65 truncate max-w-[140px]">
                          {activeSwatch.name}
                        </span>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="font-mono text-sm font-semibold text-charcoal tabular-nums">
                          ₹{item.ratePerSqFt.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[11px] text-charcoal/65"> / sq.ft</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectItem(item, activeSwatchIdx)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-borderlight hover:border-charcoal text-xs font-medium text-charcoal rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        <span>Specs &amp; Price</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleShortlist(item, activeSwatchIdx)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer ${
                          isShortlisted
                            ? 'bg-charcoal text-white hover:bg-charcoal/90'
                            : 'bg-[#7D5A2E] text-white hover:bg-[#664823]'
                        }`}
                      >
                        {isShortlisted ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>In Estimate</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Estimate</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
