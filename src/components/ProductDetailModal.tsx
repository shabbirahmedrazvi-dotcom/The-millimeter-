import React, { useState } from 'react';
import { Check, Scale, X } from 'lucide-react';
import { CatalogItem } from '../data/catalogData';
import { TechnicalDiagramVisual } from './CatalogGrid';
import { ResponsiveImage } from './ResponsiveImage';

interface ProductDetailModalProps {
  item: CatalogItem | null;
  initialSwatchIndex: number;
  isShortlisted: boolean;
  onClose: () => void;
  onAddOrUpdateEstimate: (
    item: CatalogItem,
    swatchIndex: number,
    areaSqFt: number
  ) => void;
  onBookSampleBox: (itemName: string) => void;
  onOpenMaterialCompare: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  item,
  initialSwatchIndex,
  isShortlisted,
  onClose,
  onAddOrUpdateEstimate,
  onBookSampleBox,
  onOpenMaterialCompare,
}) => {
  const [swatchIdx, setSwatchIdx] = useState(initialSwatchIndex);
  const [areaSqFt, setAreaSqFt] = useState(item?.defaultAreaSqFt ?? 120);

  React.useEffect(() => {
    if (item) {
      setSwatchIdx(initialSwatchIndex);
      setAreaSqFt(item.defaultAreaSqFt);
    }
  }, [item, initialSwatchIndex]);

  if (!item) return null;

  const selectedSwatch = item.finishes[swatchIdx] || item.finishes[0];
  const calculatedTotal = areaSqFt * item.ratePerSqFt;

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} Specifications`}
    >
      <div className="bg-white border border-borderlight rounded-[3px] max-w-4xl w-full max-h-[92dvh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 z-10 bg-white border-b border-borderlight px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs text-bronze-dark font-medium truncate">
              {item.brand} · {item.category}
            </div>
            <h3 className="text-lg font-bold text-charcoal truncate">{item.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications modal"
            className="p-2 text-charcoal/70 hover:text-charcoal cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-5 sm:p-6">
          {/* Left Visual & Technical Specs */}
          <div className="md:col-span-6 space-y-5">
            <div className="aspect-[4/3] w-full rounded-[3px] overflow-hidden border border-borderlight bg-strip">
              {item.image ? (
                <ResponsiveImage
                  src={item.image}
                  alt={item.name}
                  sizes="(max-width: 767px) 100vw, 480px"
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

            <div className="border-t border-borderlight pt-4 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4 py-1 border-b border-borderlight/60">
                <span className="text-charcoal/60">Carcass</span>
                <div className="text-right space-y-1">
                  <div className="text-charcoal font-medium">
                    {item.specs.carcass}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenMaterialCompare();
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-bronze-dark hover:text-charcoal underline underline-offset-2 cursor-pointer"
                  >
                    <Scale className="w-3 h-3" />
                    <span>Compare IS 710 vs HDHMR vs Particle Board</span>
                  </button>
                </div>
              </div>
              <div className="flex justify-between gap-4 py-1 border-b border-borderlight/60">
                <span className="text-charcoal/60">Shutter Finish</span>
                <span className="text-charcoal font-medium text-right">
                  {item.specs.shutter}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1 border-b border-borderlight/60">
                <span className="text-charcoal/60">Hardware</span>
                <span className="text-charcoal font-medium text-right">
                  {item.specs.fitting}
                </span>
              </div>
              <div className="flex justify-between gap-4 py-1">
                <span className="text-charcoal/60">Factory Lead Time</span>
                <span className="font-mono tabular-nums text-charcoal font-medium">
                  {item.leadTimeDays} Days · {item.tolerance}
                </span>
              </div>
            </div>
          </div>

          {/* Right Configurator & Estimate Calculator */}
          <div className="md:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <p className="text-sm text-charcoal/75 leading-relaxed">{item.summary}</p>

              {/* Finish Selector */}
              <div>
                <div className="text-xs font-semibold text-charcoal uppercase tracking-wide mb-2.5">
                  Select Finish — {selectedSwatch.name} ({selectedSwatch.surface})
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {item.finishes.map((sw, idx) => (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => setSwatchIdx(idx)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 border rounded-[2px] text-xs transition-colors cursor-pointer ${
                        swatchIdx === idx
                          ? 'border-charcoal bg-strip font-semibold text-charcoal'
                          : 'border-borderlight bg-white text-charcoal/75 hover:border-bronze'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <span>{sw.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Area Estimator */}
              <div className="bg-strip border border-borderlight rounded-[3px] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="area-slider"
                    className="text-xs font-semibold text-charcoal uppercase tracking-wide"
                  >
                    Estimated Module Area
                  </label>
                  <span className="font-mono text-sm font-semibold tabular-nums text-charcoal">
                    {areaSqFt} sq.ft
                  </span>
                </div>

                <input
                  id="area-slider"
                  type="range"
                  min={20}
                  max={350}
                  step={5}
                  value={areaSqFt}
                  onChange={(e) => setAreaSqFt(Number(e.target.value))}
                  className="w-full accent-[#B58C52] cursor-pointer"
                />

                <div className="flex items-baseline justify-between pt-2 border-t border-borderlight">
                  <span className="text-xs text-charcoal/65">
                    Indicative Rate (@ ₹{item.ratePerSqFt.toLocaleString('en-IN')}/sq.ft)
                  </span>
                  <span className="font-mono text-xl font-bold tabular-nums text-charcoal">
                    ₹{calculatedTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="text-[11px] text-charcoal/60 leading-snug">
                  Final pricing is finalized privately after our site visit &amp; discussion.
                </p>
              </div>

              <div className="text-xs text-charcoal/65 leading-relaxed">
                Warranty: {item.specs.warranty}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onAddOrUpdateEstimate(item, swatchIdx, areaSqFt);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#7D5A2E] hover:bg-[#664823] text-white text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
              >
                {isShortlisted && <Check className="w-4 h-4" />}
                <span>
                  {isShortlisted ? 'Update Estimate Item' : 'Add to Project Estimate'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookSampleBox(`Material Sample Box — ${item.name}`);
                }}
                className="px-4 py-3 border border-charcoal text-charcoal hover:bg-strip text-sm font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
              >
                Order Material Swatch
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
