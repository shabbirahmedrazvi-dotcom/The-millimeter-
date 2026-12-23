import React from 'react';
import { BookOpen, Download, Layers, Scale } from 'lucide-react';
import { COPY_BY_LANG, LanguageCode } from '../data/catalogData';
import {
  KITCHEN_CATALOGUE_PDF_FILENAME,
  KITCHEN_CATALOGUE_PDF_URL,
} from '../data/kitchenCatalogueData';
import { MillimeterLogo, RazviLogo } from './BrandLogos';
import { ResponsiveImage } from './ResponsiveImage';

interface CatalogBrochureAndFactoryProps {
  language: LanguageCode;
  onDownloadCatalog: () => void;
  onOpenPdfCatalogue: () => void;
  onOpenCallbackModal: (presetSubject?: string) => void;
  onOpenMaterialCompare: () => void;
}

const MANUFACTURING_STAGES = [
  {
    index: '01.',
    title: 'Laser Site Scan & CAD Nesting',
    detail:
      'Every room is captured with Leica laser telemetry prior to panel optimization, eliminating site-cut guesswork and wall-plumb gaps.',
    proof: '±0.5 mm site scan accuracy',
  },
  {
    index: '02.',
    title: '5-Axis CNC Machining & German PUR Edge Banding',
    detail:
      'IS 710 BWP marine ply and 850 kg/m³ HDHMR boards are nested, bored for Blum/Hettich hardware, and sealed on all four edges with moisture-proof PUR adhesive.',
    proof: '±0.1 mm machining repeatability',
  },
  {
    index: '03.',
    title: 'Factory Dry-Fit QC & 45-Day Installation',
    detail:
      'Modules undergo hardware alignment checks at our HSR Layout CNC floor before flat-pack dispatch and silent white-glove assembly on site.',
    proof: '45-day contractual handover',
  },
];

export const CatalogBrochureAndFactory: React.FC<
  CatalogBrochureAndFactoryProps
> = ({
  language,
  onDownloadCatalog,
  onOpenPdfCatalogue,
  onOpenCallbackModal,
  onOpenMaterialCompare,
}) => {
  const copy = COPY_BY_LANG[language];

  return (
    <>
      {/* 5. CNC MODULAR FACTORY WORKFLOW */}
      <section
        id="factory-standards"
        className="border-t border-borderlight bg-white py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-2">
                  the Millimeter Production Floor
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-charcoal mb-6">
                  {copy.factoryHeading}
                </h2>
              </div>

              <div className="space-y-6 divide-y divide-borderlight">
                {MANUFACTURING_STAGES.map((stage, i) => (
                  <div
                    key={stage.index}
                    className={i === 0 ? '' : 'pt-6'}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 mb-1.5">
                      <h3 className="text-base sm:text-lg font-semibold text-charcoal">
                        <span className="font-mono text-bronze-dark mr-2">
                          {stage.index}
                        </span>
                        {stage.title}
                      </h3>
                      <span className="font-mono text-xs text-charcoal/60 whitespace-nowrap tabular-nums">
                        {stage.proof}
                      </span>
                    </div>
                    <p className="text-sm text-charcoal/70 leading-relaxed">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-[3px] overflow-hidden border border-borderlight bg-strip relative">
                <ResponsiveImage
                  src="/src/assets/images/cnc_modular_factory_1797566557566.jpg"
                  alt="Automated 5-axis CNC nesting and German PUR edge-banding line inside the Millimeter modular factory"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs text-bronze font-medium">
                      Zero Site Carpentry Dust
                    </div>
                    <div className="text-sm font-semibold">
                      100% Factory-Machined, Barcode-Tracked Modules
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCallbackModal('Book Factory Floor Inspection')
                    }
                    className="px-3.5 py-2 bg-white text-charcoal text-xs font-semibold rounded-[2px] hover:bg-[#7D5A2E] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Tour CNC Floor
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MARBLE-TEXTURED CATALOG HERO WITH 3D BROCHURE MOCKUP */}
      <section
        id="catalog-brochure"
        className="marble-bg border-y border-borderlight py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                Technical Dossier &amp; Kitchens Catalogue
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-charcoal max-w-xl">
                {copy.brochureHeading}
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed max-w-xl">
                Includes the complete 17-page Razvi Interior Kitchens Catalogue (Modern,
                Pre-Fab &amp; SS 304 Steel kitchens, 5 layouts, 17 kits &amp; 58 shutter shades),
                plus IS 710 vs. HDHMR benchmarks and transparent starting rates below ₹1,200/sq.ft.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenPdfCatalogue}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-charcoal hover:bg-bronze-dark text-white text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-bronze" />
                  <span>Read Kitchens Catalogue (PDF)</span>
                </button>
                <a
                  href={KITCHEN_CATALOGUE_PDF_URL}
                  download={KITCHEN_CATALOGUE_PDF_FILENAME}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white border border-charcoal text-charcoal hover:bg-strip text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-bronze-dark" />
                  <span>Download Kitchens PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onDownloadCatalog}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white border border-borderlight hover:border-charcoal text-charcoal text-sm font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Spec Index (.txt)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenCallbackModal('Request Physical Laminate & Core Sample Box')
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white border border-borderlight hover:border-charcoal text-charcoal text-sm font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Layers className="w-4 h-4" />
                  <span>Request Sample Box</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenMaterialCompare}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-white border border-borderlight hover:border-charcoal text-charcoal text-sm font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Scale className="w-4 h-4 text-bronze-dark" />
                  <span>Compare IS 710 vs HDHMR</span>
                </button>
              </div>
            </div>

            {/* Tilted 3D Brochure Mockup (clickable to open 17-Page PDF) */}
            <div className="lg:col-span-5 flex justify-center py-4 px-3 sm:px-0">
              <button
                type="button"
                onClick={onOpenPdfCatalogue}
                aria-label="Open 17-Page Razvi Interior Kitchens Catalogue PDF"
                className="brochure-card w-full max-w-[320px] aspect-[3/4] bg-[#1C1B19] text-white rounded-[3px] p-6 flex flex-col justify-between border border-white/10 text-left cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="bg-white rounded-[2px] px-2.5 py-1 inline-block">
                    <RazviLogo className="h-6 w-auto" idSuffix="brochure" />
                  </div>
                  <MillimeterLogo
                    variant="dark"
                    className="h-7 w-auto"
                    idSuffix="brochure"
                  />
                </div>

                <div className="border-t border-white/15 pt-5 space-y-2">
                  <div className="font-mono text-[11px] text-bronze tracking-wider uppercase">
                    17-Page Kitchens Catalogue · Tap to Read
                  </div>
                  <div className="text-xl font-bold leading-snug">
                    Modern, Pre-Fab &amp; SS 304 Steel Kitchens
                  </div>
                  <div className="text-xs text-white/65 font-mono tabular-nums pt-1">
                    58 PU / MDF / Marine Finishes · 17 Kits
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
