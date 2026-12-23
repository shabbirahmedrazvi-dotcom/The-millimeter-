import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Download,
  ExternalLink,
  MessageCircle,
  Palette,
  Search,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import { LanguageCode } from '../data/catalogData';
import {
  CORPORATE_REGISTRATION,
  KITCHEN_CATALOGUE_PDF_FILENAME,
  KITCHEN_CATALOGUE_PDF_URL,
  KITCHEN_HARDWARE,
  KITCHEN_KITS,
  KITCHEN_LAYOUT_SHAPES,
  KITCHEN_SYSTEM_TYPES,
  KitchenKitItem,
  KitchenLayoutShape,
  SHUTTER_COLLECTIONS,
  ShutterMaterialCollection,
} from '../data/kitchenCatalogueData';

interface KitchenCatalogueSectionProps {
  language: LanguageCode;
  pdfModalOpen: boolean;
  onOpenPdfModal: () => void;
  onClosePdfModal: () => void;
  onOpenCallbackModal: (presetSubject?: string) => void;
  onOpenMaterialCompare: () => void;
  onShowToast: (msg: string) => void;
}

type CatalogueTab = 'layouts' | 'kits' | 'hardware' | 'shutters';

const TAB_LABELS: Record<
  LanguageCode,
  {
    kicker: string;
    heading: string;
    subheading: string;
    viewPdf: string;
    downloadPdf: string;
    tabs: Record<CatalogueTab, string>;
  }
> = {
  en: {
    kicker: 'Official Razvi Interior Kitchens Catalogue · 17 Pages',
    heading: 'Explore Kitchen Systems, Layouts, Kits & Shutter Palettes',
    subheading:
      'Browse Modern, Pre-Fabricated, and SS 304 Steel kitchens alongside 5 layout plans, 17 pull-out & appliance kits, handles, soft-close hinges, and 58 PU/MDF/Marine Ply finishes.',
    viewPdf: 'Read 17-Page Catalogue',
    downloadPdf: 'Download PDF',
    tabs: {
      layouts: 'Systems & Layouts',
      kits: 'Modular Kits (17)',
      hardware: 'Accessories & Handles',
      shutters: 'Shutter Finishes (58)',
    },
  },
  kn: {
    kicker: 'ಅಧಿಕೃತ ರಜ್ವಿ ಇಂಟೀರಿಯರ್ ಕಿಚನ್ ಕ್ಯಾಟಲಾಗ್ · 17 ಪುಟಗಳು',
    heading: 'ಕಿಚನ್ ವಿಧಗಳು, ಲೇಔಟ್‌ಗಳು, ಕಿಟ್‌ಗಳು ಮತ್ತು ಶಟರ್ ಬಣ್ಣಗಳನ್ನು ನೋಡಿ',
    subheading:
      'ಮಾಡರ್ನ್, ಪ್ರಿ-ಫ್ಯಾಬ್ರಿಕೇಟೆಡ್ ಮತ್ತು SS 304 ಸ್ಟೀಲ್ ಕಿಚನ್‌ಗಳು, 5 ವಿನ್ಯಾಸಗಳು, 17 ಪುಲ್-ಔಟ್ ಕಿಟ್‌ಗಳು, ಹ್ಯಾಂಡಲ್‌ಗಳು ಮತ್ತು 58 ಶಟರ್ ಬಣ್ಣಗಳು.',
    viewPdf: '17-ಪುಟದ ಕ್ಯಾಟಲಾಗ್ ಓದಿ',
    downloadPdf: 'PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    tabs: {
      layouts: 'ವಿಧಗಳು ಮತ್ತು ಲೇಔಟ್',
      kits: 'ಮಾಡ್ಯುಲರ್ ಕಿಟ್‌ಗಳು (17)',
      hardware: 'ಆಕ್ಸೆಸರೀಸ್ ಮತ್ತು ಹ್ಯಾಂಡಲ್',
      shutters: 'ಶಟರ್ ಬಣ್ಣಗಳು (58)',
    },
  },
  hi: {
    kicker: 'आधिकारिक रज़वी इंटीरियर किचन कैटलॉग · 17 पेज',
    heading: 'किचन सिस्टम, लेआउट, किट और शटर कलर पैलेट देखें',
    subheading:
      'मॉडर्न, प्री-फैब्रिकेटेड और SS 304 स्टील किचन, 5 लेआउट प्लान, 17 पुल-आउट और अप्लायंस किट, हैंडल, हिंज व 58 PU/MDF/मरीन प्लाई फिनिश देखें।',
    viewPdf: '17-पेज कैटलॉग पढ़ें',
    downloadPdf: 'PDF डाउनलोड करें',
    tabs: {
      layouts: 'सिस्टम और लेआउट',
      kits: 'मॉड्यूलर किट्स (17)',
      hardware: 'एक्सेसरीज़ और हैंडल',
      shutters: 'शटर रंग (58)',
    },
  },
};

const KitchenLayoutDiagram: React.FC<{ shape: KitchenLayoutShape['id'] }> = ({ shape }) => {
  return (
    <svg
      viewBox="0 0 180 100"
      className="w-full h-24 rounded-[2px] bg-[#FAF8F4] border border-borderlight"
      aria-hidden="true"
    >
      {/* Room Envelope */}
      <rect x="10" y="10" width="160" height="80" fill="none" stroke="#E5DFD5" strokeWidth="1" />

      {shape === 'parallel' && (
        <>
          <rect x="28" y="16" width="124" height="20" fill="#1C1B19" rx="1" />
          <rect x="28" y="64" width="124" height="20" fill="#B58C52" rx="1" />
          <rect x="50" y="20" width="22" height="12" fill="#FAF8F4" opacity="0.85" />
          <circle cx="114" cy="26" r="4" fill="#FAF8F4" opacity="0.85" />
          <circle cx="128" cy="26" r="4" fill="#FAF8F4" opacity="0.85" />
          <line x1="28" y1="50" x2="152" y2="50" stroke="#B58C52" strokeDasharray="3 3" strokeWidth="1" />
        </>
      )}

      {shape === 'single-wall' && (
        <>
          <rect x="22" y="18" width="136" height="24" fill="#1C1B19" rx="1" />
          <rect x="38" y="23" width="24" height="14" fill="#FAF8F4" opacity="0.85" />
          <circle cx="96" cy="30" r="4.5" fill="#B58C52" />
          <circle cx="110" cy="30" r="4.5" fill="#B58C52" />
          <rect x="130" y="22" width="20" height="16" fill="#B58C52" opacity="0.7" />
          <rect x="44" y="60" width="92" height="18" fill="none" stroke="#1C1B19" strokeDasharray="3 3" strokeWidth="1" />
        </>
      )}

      {shape === 'l-shape' && (
        <>
          <path d="M26 16 H154 V38 H50 V82 H26 Z" fill="#1C1B19" />
          <rect x="74" y="21" width="24" height="12" fill="#FAF8F4" opacity="0.85" />
          <circle cx="38" cy="60" r="4.5" fill="#B58C52" />
          <circle cx="38" cy="72" r="4.5" fill="#B58C52" />
          <rect x="128" y="20" width="18" height="14" fill="#B58C52" />
        </>
      )}

      {shape === 'u-shape' && (
        <>
          <path d="M28 16 H152 V82 H128 V38 H52 V82 H28 Z" fill="#1C1B19" />
          <rect x="78" y="21" width="24" height="12" fill="#FAF8F4" opacity="0.85" />
          <circle cx="40" cy="58" r="4.5" fill="#B58C52" />
          <circle cx="40" cy="70" r="4.5" fill="#B58C52" />
          <rect x="132" y="54" width="16" height="22" fill="#B58C52" />
        </>
      )}

      {shape === 'g-shape' && (
        <>
          <path
            d="M28 16 H152 V82 H96 V62 H128 V38 H52 V82 H28 Z"
            fill="#1C1B19"
          />
          <rect x="78" y="21" width="24" height="12" fill="#FAF8F4" opacity="0.85" />
          <circle cx="40" cy="58" r="4.5" fill="#B58C52" />
          <circle cx="40" cy="70" r="4.5" fill="#B58C52" />
          <rect x="100" y="66" width="24" height="12" fill="#B58C52" />
        </>
      )}
    </svg>
  );
};

export const PdfCatalogueModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onOpenCallbackModal: (subject?: string) => void;
  onShowToast: (msg: string) => void;
}> = ({ isOpen, onClose, onOpenCallbackModal, onShowToast }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappShareUrl = `https://wa.me/918431252002?text=${encodeURIComponent(
    'Hello Razvi Interior x the Millimeter, I reviewed your 17-page Kitchens Catalogue and would like to discuss modular kitchen pricing and a site visit.'
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Razvi Interior Kitchens PDF Catalogue Viewer"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[92dvh] bg-white rounded-[3px] border border-borderlight overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="bg-charcoal text-white px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="min-w-0">
            <div className="text-[11px] font-mono text-bronze uppercase tracking-wider">
              Razvi Interior · Official Kitchens Catalogue · 17 Pages
            </div>
            <h3 className="text-sm sm:text-base font-bold truncate">
              Modern, Pre-Fabricated &amp; SS 304 Steel Kitchens Dossier
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={KITCHEN_CATALOGUE_PDF_URL}
              download={KITCHEN_CATALOGUE_PDF_FILENAME}
              onClick={() => onShowToast('Downloading Razvi Kitchens Catalogue PDF...')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href={KITCHEN_CATALOGUE_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/25 hover:border-bronze text-white text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Open Full Tab</span>
              <span className="sm:hidden">Open</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF catalogue"
              className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-[2px] bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile helper bar (since mobile Chromium often prompts instead of inline iframe rendering) */}
        <div className="bg-strip border-b border-borderlight px-4 py-2 text-xs text-charcoal/75 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span>
            If your browser prompts to open PDFs externally, tap <strong>Download PDF</strong> or <strong>Open</strong> above.
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCallbackModal('Kitchen Catalogue Consultation & Site Visit');
              }}
              className="font-semibold text-bronze-dark hover:text-charcoal underline cursor-pointer"
            >
              Book Free Kitchen Visit
            </button>
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#1F6E43] hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Architect</span>
            </a>
          </div>
        </div>

        {/* Embedded PDF Frame */}
        <div className="flex-1 bg-[#2C2B29] min-h-0">
          <iframe
            src={`${KITCHEN_CATALOGUE_PDF_URL}#view=FitH`}
            title="Razvi Interior Kitchens Catalogue 17 Pages"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};

export const KitchenCatalogueSection: React.FC<KitchenCatalogueSectionProps> = ({
  language,
  pdfModalOpen,
  onOpenPdfModal,
  onClosePdfModal,
  onOpenCallbackModal,
  onOpenMaterialCompare,
  onShowToast,
}) => {
  const copy = TAB_LABELS[language];
  const [activeTab, setActiveTab] = useState<CatalogueTab>('layouts');
  const [kitFilter, setKitFilter] = useState<
    'All' | KitchenKitItem['group']
  >('All');
  const [hardwareFilter, setHardwareFilter] = useState<
    'All' | 'Accessories' | 'Handles' | 'Hinges'
  >('All');
  const [activeShutterId, setActiveShutterId] =
    useState<ShutterMaterialCollection['id']>('pu');
  const [selectedSwatchName, setSelectedSwatchName] = useState<string>('Deep Teal Matte');
  const [kitSearch, setKitSearch] = useState('');

  const activeCollection =
    SHUTTER_COLLECTIONS.find((c) => c.id === activeShutterId) || SHUTTER_COLLECTIONS[0];

  const selectedSwatch =
    activeCollection.swatches.find((s) => s.name === selectedSwatchName) ||
    activeCollection.swatches[0];

  const filteredKits = KITCHEN_KITS.filter((k) => {
    if (kitFilter !== 'All' && k.group !== kitFilter) return false;
    if (!kitSearch.trim()) return true;
    const q = kitSearch.trim().toLowerCase();
    return (
      k.name.toLowerCase().includes(q) ||
      k.purpose.toLowerCase().includes(q) ||
      k.group.toLowerCase().includes(q)
    );
  });

  const filteredHardware = KITCHEN_HARDWARE.filter((h) =>
    hardwareFilter === 'All' ? true : h.group === hardwareFilter
  );

  return (
    <>
      <section
        id="kitchen-catalogue"
        className="border-b border-borderlight bg-white py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                {copy.kicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-charcoal">
                {copy.heading}
              </h2>
              <p className="text-sm sm:text-base text-charcoal/70 leading-relaxed">
                {copy.subheading}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenPdfModal}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-charcoal hover:bg-bronze-dark text-white text-xs sm:text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-bronze" />
                <span>{copy.viewPdf}</span>
              </button>

              <a
                href={KITCHEN_CATALOGUE_PDF_URL}
                download={KITCHEN_CATALOGUE_PDF_FILENAME}
                onClick={() =>
                  onShowToast('Downloading Razvi Interior Kitchens Catalogue (17-Page PDF)...')
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-strip border border-borderlight hover:border-charcoal text-charcoal text-xs sm:text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4 text-bronze-dark" />
                <span>{copy.downloadPdf}</span>
              </a>

              <a
                href={`https://wa.me/918431252002?text=${encodeURIComponent(
                  'Hello Razvi Interior x the Millimeter, please share kitchen design options and pricing from your Kitchens Catalogue.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1F6E43] hover:bg-[#185936] text-white text-xs sm:text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Ask Architect</span>
              </a>
            </div>
          </div>

          {/* Segmented Section Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-b border-borderlight pb-3">
            {(
              [
                'layouts',
                'kits',
                'hardware',
                'shutters',
              ] as CatalogueTab[]
            ).map((tabKey) => {
              const isActive = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setActiveTab(tabKey)}
                  className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-charcoal text-white'
                      : 'bg-strip text-charcoal/75 border border-borderlight hover:border-charcoal hover:text-charcoal'
                  }`}
                >
                  {copy.tabs[tabKey]}
                </button>
              );
            })}
          </div>

          {/* TAB 1: KITCHEN TYPES & 5 ARCHITECTURAL LAYOUTS */}
          {activeTab === 'layouts' && (
            <div className="space-y-10">
              {/* 3 Kitchen Construction Systems (Pages 3–4) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {KITCHEN_SYSTEM_TYPES.map((sys) => (
                  <div
                    key={sys.id}
                    className="border border-borderlight bg-strip rounded-[3px] p-5 sm:p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="text-[11px] font-mono text-bronze-dark uppercase tracking-wide">
                        {sys.subtitle}
                      </div>
                      <h3 className="text-lg font-bold text-charcoal">{sys.name}</h3>
                      <div className="text-xs font-mono text-charcoal/75 tabular-nums">
                        {sys.badgeTag}
                      </div>
                      <p className="text-sm text-charcoal/75 leading-relaxed">
                        {sys.summary}
                      </p>
                      <ul className="space-y-1.5 pt-2 border-t border-borderlight text-xs text-charcoal/80">
                        {sys.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-bronze-dark shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-borderlight flex items-center justify-between gap-2">
                      <span className="text-[11px] text-charcoal/65">{sys.warranty}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenCallbackModal(`Kitchen Catalogue Quote — ${sys.name}`)
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-charcoal hover:bg-bronze-dark text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* 5 Architectural Kitchen Layouts (Pages 5–7) */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-charcoal">
                      5 Ergonomic Kitchen Layouts (Pages 5–7)
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal/65">
                      Choose a layout geometry suited to your apartment or villa footprint.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenMaterialCompare}
                    className="inline-flex items-center min-h-[36px] md:min-h-[32px] py-1.5 text-xs font-semibold text-bronze-dark hover:text-charcoal underline self-start sm:self-auto cursor-pointer"
                  >
                    Compare Plywood vs. HDHMR vs. Particle Board
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {KITCHEN_LAYOUT_SHAPES.map((layout) => (
                    <div
                      key={layout.id}
                      className="border border-borderlight bg-white rounded-[3px] p-4 flex flex-col justify-between gap-4 hover:border-bronze transition-colors"
                    >
                      <div className="space-y-3">
                        <KitchenLayoutDiagram shape={layout.id} />
                        <div>
                          <div className="text-[11px] text-bronze-dark font-medium">
                            {layout.bestFor}
                          </div>
                          <h4 className="text-base font-bold text-charcoal mt-0.5">
                            {layout.name}
                          </h4>
                        </div>
                        <p className="text-xs text-charcoal/70 leading-relaxed">
                          {layout.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-borderlight space-y-2.5">
                        <div className="text-[11px] font-mono text-charcoal/65">
                          {layout.modulesHint}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenCallbackModal(
                              `Kitchen Layout Consultation — ${layout.name}`
                            )
                          }
                          className="w-full py-2 bg-strip hover:bg-charcoal hover:text-white border border-borderlight text-charcoal text-xs font-semibold rounded-[2px] transition-colors cursor-pointer"
                        >
                          Request {layout.name} Quote
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MODULAR KITS, CORNER ORGANIZERS & APPLIANCE UNITS */}
          {activeTab === 'kits' && (
            <div className="space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
                  {(
                    [
                      'All',
                      'Pull-Out & Storage Kits',
                      'Corner & Sink Units',
                      'Appliance & Wall Units',
                    ] as const
                  ).map((grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => setKitFilter(grp)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        kitFilter === grp
                          ? 'bg-[#7D5A2E] text-white'
                          : 'bg-strip text-charcoal/75 border border-borderlight hover:border-charcoal'
                      }`}
                    >
                      {grp}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-64">
                  <Search className="w-3.5 h-3.5 text-charcoal/45 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={kitSearch}
                    onChange={(e) => setKitSearch(e.target.value)}
                    placeholder="Search thali kit, bottle pull out..."
                    aria-label="Search kitchen kits and accessories"
                    className="w-full bg-strip border border-borderlight rounded-[2px] pl-8 pr-3 py-2 text-xs text-charcoal focus:outline-none focus:border-bronze"
                  />
                </div>
              </div>

              {filteredKits.length === 0 ? (
                <div className="border border-borderlight bg-strip rounded-[3px] p-8 text-center text-sm text-charcoal/65">
                  No modular kits matched &ldquo;{kitSearch}&rdquo;. Try clearing your filter.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredKits.map((kit, idx) => (
                    <div
                      key={kit.id}
                      className="border border-borderlight bg-white rounded-[3px] p-4 flex flex-col justify-between gap-3 hover:border-bronze transition-colors"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-charcoal/65">
                          <span>{kit.group}</span>
                          <span className="tabular-nums">
                            KIT {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-charcoal">{kit.name}</h4>
                        <p className="text-xs text-charcoal/70 leading-relaxed">
                          {kit.purpose}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-borderlight flex items-center justify-between">
                        <span className="text-[11px] text-bronze-dark font-medium">
                          SS 304 · Factory Fit
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenCallbackModal(`Kitchen Kit Inquiry — ${kit.name}`)
                          }
                          className="inline-flex items-center min-h-[36px] md:min-h-[32px] py-1.5 text-xs font-semibold text-charcoal hover:text-bronze-dark underline cursor-pointer"
                        >
                          Add to Quote Inquiry
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ACCESSORIES, HANDLES & HINGES */}
          {activeTab === 'hardware' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {(['All', 'Accessories', 'Handles', 'Hinges'] as const).map((grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => setHardwareFilter(grp)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        hardwareFilter === grp
                          ? 'bg-[#7D5A2E] text-white'
                          : 'bg-strip text-charcoal/75 border border-borderlight hover:border-charcoal'
                      }`}
                    >
                      {grp}
                    </button>
                  ))}
                </div>

                <span className="text-xs text-charcoal/60 font-mono">
                  Pages 11–13 · Hardware &amp; Ergonomic Fittings
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredHardware.map((hw) => (
                  <div
                    key={hw.id}
                    className="border border-borderlight bg-strip rounded-[3px] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-bronze-dark uppercase">
                        <span>{hw.group}</span>
                        <Wrench className="w-3.5 h-3.5" />
                      </div>
                      <h4 className="text-base font-bold text-charcoal">{hw.name}</h4>
                      <p className="text-xs text-charcoal/75 leading-relaxed">{hw.detail}</p>
                    </div>

                    <div className="pt-2.5 border-t border-borderlight flex items-center justify-between text-xs">
                      <span className="text-charcoal/65">Catalog Standard</span>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenCallbackModal(`Hardware Selection — ${hw.name}`)
                        }
                        className="inline-flex items-center min-h-[36px] md:min-h-[32px] py-1.5 font-semibold text-charcoal hover:text-bronze-dark underline cursor-pointer"
                      >
                        Request Sample
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SHUTTER COLOUR PALETTES (PU 15 / MDF 23 / MARINE PLY 20) */}
          {activeTab === 'shutters' && (
            <div className="space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
                  {SHUTTER_COLLECTIONS.map((col) => {
                    const active = col.id === activeCollection.id;
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => {
                          setActiveShutterId(col.id);
                          setSelectedSwatchName(col.swatches[0].name);
                        }}
                        className={`px-4 py-2 text-xs font-semibold rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          active
                            ? 'bg-charcoal text-white'
                            : 'bg-strip text-charcoal/80 border border-borderlight hover:border-charcoal'
                        }`}
                      >
                        {col.title} ({col.finishCount})
                      </button>
                    );
                  })}
                </div>

                <div className="text-xs text-charcoal/65 font-mono">
                  {activeCollection.subtitle}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Interactive Color Swatch Wall */}
                <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {activeCollection.swatches.map((sw) => {
                    const isSelected = sw.name === selectedSwatch.name;
                    return (
                      <button
                        key={`${activeCollection.id}-${sw.name}`}
                        type="button"
                        onClick={() => setSelectedSwatchName(sw.name)}
                        className={`text-left border rounded-[3px] p-2 bg-white transition-all cursor-pointer ${
                          isSelected
                            ? 'border-charcoal ring-1 ring-bronze shadow-sm'
                            : 'border-borderlight hover:border-charcoal/50'
                        }`}
                      >
                        <div
                          className="w-full h-14 sm:h-16 rounded-[2px] border border-black/10 relative overflow-hidden"
                          style={{
                            backgroundColor: sw.hex,
                            backgroundImage: sw.woodgrain
                              ? 'repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 2px, rgba(0,0,0,0.14) 2px, rgba(0,0,0,0.14) 5px)'
                              : sw.glossy
                              ? 'linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 55%)'
                              : undefined,
                          }}
                        >
                          {isSelected && (
                            <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-white text-charcoal flex items-center justify-center shadow">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </div>
                        <div className="mt-2 text-xs font-semibold text-charcoal truncate">
                          {sw.name}
                        </div>
                        <div className="text-[10px] text-charcoal/65 font-mono">
                          {sw.woodgrain ? 'Woodgrain' : sw.glossy ? 'High Gloss' : 'Solid'}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Shutter Finish Preview Panel */}
                <div className="lg:col-span-4 border border-borderlight bg-strip rounded-[3px] p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                    <Palette className="w-4 h-4" />
                    <span>Selected Shutter Sample</span>
                  </div>

                  <div
                    className="w-full h-36 rounded-[3px] border border-black/15 relative overflow-hidden shadow-inner"
                    style={{
                      backgroundColor: selectedSwatch.hex,
                      backgroundImage: selectedSwatch.woodgrain
                        ? 'repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 3px, rgba(0,0,0,0.15) 3px, rgba(0,0,0,0.15) 8px)'
                        : selectedSwatch.glossy
                        ? 'linear-gradient(135deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 55%)'
                        : undefined,
                    }}
                  />

                  <div className="space-y-1">
                    <div className="text-xs text-charcoal/65">{activeCollection.title}</div>
                    <h4 className="text-lg font-bold text-charcoal">{selectedSwatch.name}</h4>
                    <p className="text-xs text-charcoal/70 leading-relaxed">
                      Indicative kitchen systems start below ₹1,200/sq.ft. Final pricing is shared privately after a physical sample check and site measurement.
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-borderlight">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCallbackModal(
                          `Kitchen Finish Sample Request — ${activeCollection.title}: ${selectedSwatch.name}`
                        )
                      }
                      className="w-full py-2.5 bg-charcoal hover:bg-bronze-dark text-white text-xs font-semibold rounded-[2px] transition-colors cursor-pointer"
                    >
                      Request Physical Swatch Sample
                    </button>

                    <a
                      href={`https://wa.me/918431252002?text=${encodeURIComponent(
                        `Hello Razvi Interior x the Millimeter, I liked "${selectedSwatch.name}" (${activeCollection.title}) from your Kitchens Catalogue and would like to know the pricing for my kitchen.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 bg-[#1F6E43] hover:bg-[#185936] text-white text-xs font-semibold rounded-[2px] transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Share Swatch on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Corporate Registration Strip (Catalogue Page 17) */}
          <div className="border-t border-borderlight pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-charcoal/65">
            <div className="flex items-start sm:items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong className="text-charcoal">{CORPORATE_REGISTRATION.companyName}</strong>
                {' · '}
                CIN: <span className="font-mono tabular-nums">{CORPORATE_REGISTRATION.cin}</span>
                {' · '}
                Regd. under Ministry of Corporate Affairs, Govt. of India
              </span>
            </div>
            <div className="font-mono tabular-nums text-charcoal/75">
              Regd. Office: Kalaburgi 585104 · {CORPORATE_REGISTRATION.phone}
            </div>
          </div>
        </div>
      </section>

      <PdfCatalogueModal
        isOpen={pdfModalOpen}
        onClose={onClosePdfModal}
        onOpenCallbackModal={onOpenCallbackModal}
        onShowToast={onShowToast}
      />
    </>
  );
};
