import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Compass,
  ExternalLink,
  Film,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Scale,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  X,
} from 'lucide-react';
import { MillimeterLogo, RazviLogo } from './BrandLogos';
import {
  BrandFilter,
  CategoryId,
  DRAWER_SECTIONS,
  LanguageCode,
} from '../data/catalogData';
import { APP_STRINGS } from '../data/i18n';

interface HeaderAndDrawerProps {
  language: LanguageCode;
  brandFilter: BrandFilter;
  isSeoPage?: boolean;
  searchQuery: string;
  estimateCount: number;
  onLanguageChange: (lang: LanguageCode) => void;
  onBrandChange: (brand: BrandFilter) => void;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: CategoryId) => void;
  onNavigateToSection?: (sectionId: string) => void;
  onOpenEstimateDrawer: () => void;
  onOpenCallbackModal: (presetSubject?: string) => void;
  onOpenVrShowroom: () => void;
  onOpenStudioPortal: () => void;
  onOpenMaterialCompare: () => void;
}

const DRAWER_COPY: Record<
  LanguageCode,
  {
    startingNote: string;
    chooseService: string;
    bothDesc: string;
    bothTitle: string;
    razviTitle: string;
    razviDesc: string;
    millimeterTitle: string;
    millimeterDesc: string;
    searchPlaceholder: string;
    quickTools: string;
    bookVisitSub: string;
    freeQuoteTitle: string;
    freeQuoteSub: string;
    whatsappTitle: string;
    whatsappSub: string;
    callTitle: string;
    compareTitle: string;
    compareSub: string;
    vrTitle: string;
    vrSub: string;
    samplesTitle: string;
    samplesSub: string;
    reviewsTitle: string;
    reviewsSub: string;
    estimateSub: string;
    showroomsLabel: string;
    studioPortalLabel: string;
  }
> = {
  en: {
    startingNote: 'Starting below ₹1,200/sq.ft · Final quote finalized privately after site visit',
    chooseService: 'Choose What You Need',
    bothTitle: 'Home Overview',
    bothDesc: 'Full home interiors + custom cabinets',
    razviTitle: 'Full Home Interiors',
    razviDesc: 'Complete design, civil & 45-day work',
    millimeterTitle: 'Custom Cabinets & Kitchens',
    millimeterDesc: 'Factory-made kitchens, wardrobes & panels',
    searchPlaceholder: 'Search kitchens, wardrobes, TV units, vanities...',
    quickTools: 'Quick Actions & Contact',
    bookVisitSub: 'Free room measurement & finish discussion',
    freeQuoteTitle: 'Get a Free Price Quote',
    freeQuoteSub: 'Upload your floor plan for an itemized estimate',
    whatsappTitle: 'Chat on WhatsApp',
    whatsappSub: 'Send floor plans directly to our architects',
    callTitle: 'Call +91 84312 52002',
    compareTitle: 'Compare Plywood vs. HDHMR',
    compareSub: 'Check waterproof rating, screw hold & warranty',
    vrTitle: 'Take 360° Virtual Showroom Tour',
    vrSub: 'Walk through kitchens & wardrobes in 3D',
    samplesTitle: 'Recent Project Videos & Photos',
    samplesSub: 'Watch finished kitchens, wardrobes & villa tours',
    reviewsTitle: 'Google Map & Business Reviews',
    reviewsSub: 'See verified ratings for Bangalore & Gulbarga',
    estimateSub: 'View shortlisted items, PDF BOQ & WhatsApp',
    showroomsLabel: 'Showrooms & Contact',
    studioPortalLabel: 'Saved Quotes & Studio Portal',
  },
  kn: {
    startingNote: '₹1,200/sq.ft ಒಳಗಿನ ಪ್ರಾರಂಭಿಕ ದರ · ಸೈಟ್ ಭೇಟಿ ನಂತರ ಖಾಸಗಿಯಾಗಿ ಅಂತಿಮ ಬೆಲೆ',
    chooseService: 'ನಿಮಗೆ ಬೇಕಾದ ಸೇವೆಯನ್ನು ಆರಿಸಿ',
    bothTitle: 'ಸಂಪೂರ್ಣ ಮನೆ ವಿವರ',
    bothDesc: 'ಮನೆ ಒಳಾಂಗಣ + ಕಸ್ಟಮ್ ಕ್ಯಾಬಿನೆಟ್‌ಗಳು',
    razviTitle: 'ಸಂಪೂರ್ಣ ಮನೆ ಒಳಾಂಗಣ (ರಜ್ವಿ)',
    razviDesc: '45 ದಿನಗಳಲ್ಲಿ ಪೂರ್ಣ ಮನೆ ವಿನ್ಯಾಸ ಮತ್ತು ಕೆಲಸ',
    millimeterTitle: 'ಕಸ್ಟಮ್ ಕ್ಯಾಬಿನೆಟ್ ಮತ್ತು ಕಿಚನ್',
    millimeterDesc: 'ಫ್ಯಾಕ್ಟರಿ-ನಿರ್ಮಿತ ಕಿಚನ್, ವಾರ್ಡ್‌ರೋಬ್ ಮತ್ತು ಪ್ಯಾನೆಲ್',
    searchPlaceholder: 'ಕಿಚನ್, ವಾರ್ಡ್‌ರೋಬ್, ಟಿವಿ ಯೂನಿಟ್ ಹುಡುಕಿ...',
    quickTools: 'ತ್ವರಿತ ಕ್ರಿಯೆಗಳು ಮತ್ತು ಸಂಪರ್ಕ',
    bookVisitSub: 'ಉಚಿತ ಮನೆ ಮಾಪನ ಮತ್ತು ವಿನ್ಯಾಸ ಸಮಾಲೋಚನೆ',
    freeQuoteTitle: 'ಉಚಿತ ದರ ಪಟ್ಟಿ (Quote) ಪಡೆಯಿರಿ',
    freeQuoteSub: 'ಫ್ಲೋರ್ ಪ್ಲಾನ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಂದಾಜು ಪಡೆಯಿರಿ',
    whatsappTitle: 'WhatsApp ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ',
    whatsappSub: 'ಫ್ಲೋರ್ ಪ್ಲಾನ್‌ಗಳನ್ನು ನೇರವಾಗಿ ಕಳುಹಿಸಿ',
    callTitle: 'ಕರೆ ಮಾಡಿ +91 84312 52002',
    compareTitle: 'ಪ್ಲೈವುಡ್ vs HDHMR ಹೋಲಿಕೆ ಮಾಡಿ',
    compareSub: 'ವಾಟರ್ ಪ್ರೂಫ್, ಸ್ಕ್ರೂ ಹಿಡಿತ ಮತ್ತು ವಾರಂಟಿ ನೋಡಿ',
    vrTitle: '360° ವರ್ಚುವಲ್ ಶೋರೂಮ್ ನೋಡಿ',
    vrSub: '3D ಯಲ್ಲಿ ಕಿಚನ್ ಮತ್ತು ವಾರ್ಡ್‌ರೋಬ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    samplesTitle: 'ಇತ್ತೀಚಿನ ಪ್ರಾಜೆಕ್ಟ್ ವಿಡಿಯೋ ಮತ್ತು ಫೋಟೋಗಳು',
    samplesSub: 'ಪೂರ್ಣಗೊಂಡ ಕಿಚನ್, ವಾರ್ಡ್‌ರೋಬ್ ವಾಕ್‌ಥ್ರೂ ನೋಡಿ',
    reviewsTitle: 'Google ನಕ್ಷೆ ಮತ್ತು ಗ್ರಾಹಕರ ವಿಮರ್ಶೆಗಳು',
    reviewsSub: 'ಬೆಂಗಳೂರು ಮತ್ತು ಗುಲ್ಬರ್ಗಾ ರೇಟಿಂಗ್‌ಗಳನ್ನು ನೋಡಿ',
    estimateSub: 'ಆಯ್ಕೆ ಮಾಡಿದ ಐಟಂಗಳು, PDF ಮತ್ತು WhatsApp ನೋಡಿ',
    showroomsLabel: 'ಶೋರೂಮ್‌ಗಳು ಮತ್ತು ಸಂಪರ್ಕ',
    studioPortalLabel: 'ಉಳಿಸಿದ BOQ ಮತ್ತು ಸ್ಟುಡಿಯೋ ಪೋರ್ಟಲ್',
  },
  hi: {
    startingNote: '₹1,200/sq.ft से कम शुरुआती दर · साइट विज़िट के बाद निजी तौर पर अंतिम कीमत',
    chooseService: 'अपनी ज़रूरत चुनें',
    bothTitle: 'पूरा होम ओवरव्यू',
    bothDesc: 'फुल होम इंटीरियर + कस्टम कैबिनेट',
    razviTitle: 'पूरा होम इंटीरियर (रज़वी)',
    razviDesc: '45 दिनों में पूरा घर डिज़ाइन और काम',
    millimeterTitle: 'कस्टम कैबिनेट और किचन',
    millimeterDesc: 'फैक्ट्री से बने किचन, वॉर्डरोब और पैनल',
    searchPlaceholder: 'किचन, वॉर्डरोब, टीवी यूनिट, वैनिटी खोजें...',
    quickTools: 'त्वरित विकल्प और संपर्क',
    bookVisitSub: 'मुफ़्त होम मेज़रमेंट और डिज़ाइन सलाह',
    freeQuoteTitle: 'मुफ़्त प्राइस कोट (BOQ) पाएं',
    freeQuoteSub: 'अपना फ्लोर प्लान अपलोड करके एस्टीमेट पाएं',
    whatsappTitle: 'WhatsApp पर चैट करें',
    whatsappSub: 'आर्किटेक्ट्स को सीधे फ्लोर प्लान भेजें',
    callTitle: 'कॉल करें +91 84312 52002',
    compareTitle: 'प्लाईवुड बनाम HDHMR तुलना करें',
    compareSub: 'वॉटरप्रूफ रेटिंग, स्क्रू पकड़ और वारंटी देखें',
    vrTitle: '360° वर्चुअल शोरूम टूर देखें',
    vrSub: '3D में किचन और वॉर्डरोब घूमकर देखें',
    samplesTitle: 'हाल के प्रोजेक्ट वीडियो और फोटो',
    samplesSub: 'तैयार किचन, वॉर्डरोब और होम टूर देखें',
    reviewsTitle: 'Google मैप्स और बिज़नेस रिव्यू',
    reviewsSub: 'बेंगलुरु और गुलबर्गा की रेटिंग व रिव्यू पढ़ें',
    estimateSub: 'सेव किए आइटम, PDF BOQ और WhatsApp देखें',
    showroomsLabel: 'शोरूम और संपर्क',
    studioPortalLabel: 'सेव्ड कोट्स और स्टूडियो पोर्टल',
  },
};

export const HeaderAndDrawer: React.FC<HeaderAndDrawerProps> = ({
  language,
  brandFilter,
  isSeoPage = false,
  searchQuery,
  estimateCount,
  onLanguageChange,
  onBrandChange,
  onSearchChange,
  onSelectCategory,
  onNavigateToSection,
  onOpenEstimateDrawer,
  onOpenCallbackModal,
  onOpenVrShowroom,
  onOpenStudioPortal,
  onOpenMaterialCompare,
}) => {
  const s = APP_STRINGS[language];
  const d = DRAWER_COPY[language];
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [openAccordionId, setOpenAccordionId] = useState<string | null>('whole-house');
  const [drawerSearch, setDrawerSearch] = useState('');
  const prevEstimateCountRef = useRef(estimateCount);
  const [estimatePulsing, setEstimatePulsing] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  useEffect(() => {
    if (prevEstimateCountRef.current !== estimateCount) {
      prevEstimateCountRef.current = estimateCount;
      setEstimatePulsing(false);
      const raf = window.requestAnimationFrame(() => {
        setEstimatePulsing(true);
      });
      const timer = window.setTimeout(() => setEstimatePulsing(false), 620);
      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    }
  }, [estimateCount]);

  const handleScopeSelect = (val: string) => {
    if (val === 'en' || val === 'kn' || val === 'hi') {
      onLanguageChange(val);
    } else if (val === 'all' || val === 'Razvi Interior' || val === 'the Millimeter') {
      onBrandChange(val);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const selectValue =
    brandFilter !== 'all' ? brandFilter : language;

  const scrollToId = (id: string) => {
    setDrawerOpen(false);
    if (onNavigateToSection) {
      onNavigateToSection(id);
      return;
    }
    if (
      brandFilter !== 'all' &&
      (id === 'catalog' || id === 'factory-standards' || id === 'catalog-brochure')
    ) {
      onBrandChange('all');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSectionAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (
      !onNavigateToSection ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    onNavigateToSection(sectionId);
  };

  const handleDrawerSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(drawerSearch);
    scrollToId('catalog');
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-borderlight">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Hamburger + Dual-Brand SVG Lockup */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center gap-1.5 px-1.5 sm:px-2 -ml-1 text-charcoal hover:text-bronze transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.8} />
              <span className="hidden md:inline lg:hidden text-xs font-semibold">Menu</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onBrandChange('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 sm:gap-3 shrink-0 cursor-pointer text-left"
              aria-label="Razvi Interior and the Millimeter Dual Home"
            >
              <RazviLogo className="h-6 sm:h-8 w-auto shrink-0" idSuffix="top" />
              <span className="hidden sm:inline-block h-6 w-px bg-borderlight shrink-0" />
              <MillimeterLogo
                variant="light"
                className="hidden sm:block h-7 sm:h-8 w-auto shrink-0"
                idSuffix="top"
              />
            </button>
          </div>

          {/* Center: Clean single-line brand homepage navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] font-medium text-charcoal/75"
          >
            <button
              type="button"
              onClick={() => {
                onBrandChange('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                brandFilter === 'all' && !isSeoPage
                  ? 'border-bronze text-charcoal font-semibold'
                  : 'border-transparent hover:text-bronze'
              }`}
            >
              {s.navDualHome}
            </button>
            <button
              type="button"
              onClick={() => {
                onBrandChange('Razvi Interior');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                brandFilter === 'Razvi Interior' && !isSeoPage
                  ? 'border-bronze text-charcoal font-semibold'
                  : 'border-transparent hover:text-bronze'
              }`}
            >
              {s.navRazviTurnkey}
            </button>
            <button
              type="button"
              onClick={() => {
                onBrandChange('the Millimeter');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                brandFilter === 'the Millimeter' && !isSeoPage
                  ? 'border-bronze text-charcoal font-semibold'
                  : 'border-transparent hover:text-bronze'
              }`}
            >
              {s.navMillimeterCnc}
            </button>
            <a
              href={isSeoPage ? '/#project-samples' : '#project-samples'}
              onClick={(e) => handleSectionAnchor(e, 'project-samples')}
              className="py-1 border-b-2 border-transparent hover:text-bronze transition-colors whitespace-nowrap shrink-0"
            >
              {s.navProjectSamples}
            </a>
            <a
              href={isSeoPage ? '/#google-reviews' : '#google-reviews'}
              onClick={(e) => handleSectionAnchor(e, 'google-reviews')}
              className="py-1 border-b-2 border-transparent hover:text-bronze transition-colors whitespace-nowrap shrink-0"
            >
              {s.navGoogleReviews}
            </a>
            <a
              href={isSeoPage ? '/#kitchen-catalogue' : '#kitchen-catalogue'}
              onClick={(e) => handleSectionAnchor(e, 'kitchen-catalogue')}
              className="hidden xl:inline-block py-1 border-b-2 border-transparent hover:text-bronze transition-colors whitespace-nowrap shrink-0"
            >
              Kitchen Catalogue
            </a>
            <a
              href={isSeoPage ? '/#room-planner' : '#room-planner'}
              onClick={(e) => handleSectionAnchor(e, 'room-planner')}
              className="hidden xl:inline-block py-1 border-b-2 border-transparent hover:text-bronze transition-colors whitespace-nowrap shrink-0"
            >
              {s.nav2dPlanner}
            </a>
            <button
              type="button"
              onClick={onOpenStudioPortal}
              className="hidden xl:inline-flex items-center gap-1 py-1 border-b-2 border-transparent text-bronze-dark hover:text-charcoal font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{s.navStudioPortal}</span>
            </button>
          </nav>

          {/* Right: Search toggle, Scope/Language selector, Estimate Shortlist */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setQuickSearchOpen((prev) => !prev)}
              aria-label="Toggle quick search"
              aria-expanded={quickSearchOpen}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-charcoal/80 hover:text-bronze transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </button>

            <select
              value={selectValue}
              onChange={(e) => handleScopeSelect(e.target.value)}
              aria-label="Select Language or Brand"
              className="max-w-[90px] sm:max-w-none min-h-[36px] text-xs sm:text-[13px] text-charcoal border border-borderlight rounded-[2px] px-1.5 sm:px-2.5 py-1.5 bg-white focus:outline-none focus:border-bronze cursor-pointer"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option disabled>──────────</option>
              <option value="all">All Brands</option>
              <option value="Razvi Interior">Razvi Interior</option>
              <option value="the Millimeter">the Millimeter</option>
            </select>

            <button
              type="button"
              onClick={onOpenEstimateDrawer}
              aria-label={`Open Estimate Shortlist (${estimateCount} items)`}
              className={`min-h-[36px] inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 bg-charcoal text-white text-xs font-medium rounded-[2px] hover:bg-bronze-dark transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer ${
                estimatePulsing ? 'estimate-badge-pulse ring-1 ring-bronze' : ''
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{s.estimateBtn}</span>
              <span
                className={`font-mono tabular-nums transition-transform duration-300 inline-block ${
                  estimatePulsing ? 'text-white scale-115 font-bold' : 'text-bronze scale-100'
                }`}
              >
                ({estimateCount})
              </span>
            </button>
          </div>
        </div>

        {/* Collapsible Quick Search Bar */}
        {quickSearchOpen && (
          <div className="border-t border-borderlight bg-strip px-4 py-2.5">
            <div className="max-w-7xl mx-auto flex items-center gap-2">
              <Search className="w-4 h-4 text-charcoal/45 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    scrollToId('catalog');
                  }
                }}
                placeholder="Search kitchens, wardrobes, BWP 710, Blum, fluted panels..."
                aria-label="Search kitchens, wardrobes, materials, and hardware"
                className="w-full bg-white border border-borderlight rounded-[2px] px-3 py-1.5 text-sm text-charcoal focus:outline-none focus:border-bronze"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-xs text-charcoal/65 hover:text-charcoal px-2 py-1 whitespace-nowrap cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setQuickSearchOpen(false)}
                className="text-xs text-charcoal/65 hover:text-charcoal px-2 py-1 whitespace-nowrap cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Frosted Acrylic Full-Screen Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 acrylic-canvas flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation Menu"
        >
          {/* Sticky Frosted Acrylic Top Bar */}
          <div className="sticky top-0 z-20 acrylic-header px-4 sm:px-6 h-14 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="p-2 -ml-1 text-charcoal hover:text-bronze-dark transition-colors cursor-pointer rounded-[3px]"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-charcoal truncate">
                Razvi Interior <span className="text-bronze-dark">×</span> the Millimeter
              </span>
            </div>

            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              aria-label="Select Menu Language"
              className="text-xs border border-charcoal/15 rounded-[3px] px-2.5 py-1.5 bg-white/85 text-charcoal font-medium cursor-pointer focus:outline-none focus:border-bronze"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="hi">हिन्दी</option>
            </select>
          </div>

          <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 pt-5 pb-[max(3rem,env(safe-area-inset-bottom))] flex-1 flex flex-col gap-5">
            {/* Simple Price Promise Strip */}
            <div className="acrylic-panel rounded-[4px] px-4 py-2.5 text-xs text-charcoal/80 flex items-center justify-between gap-3">
              <span className="font-medium leading-snug">{d.startingNote}</span>
            </div>

            {/* 1. Simple Service Chooser (Acrylic Cards) */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/60 px-0.5">
                {d.chooseService}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    { id: 'all', title: d.bothTitle, sub: d.bothDesc },
                    {
                      id: 'Razvi Interior',
                      title: d.razviTitle,
                      sub: d.razviDesc,
                    },
                    {
                      id: 'the Millimeter',
                      title: d.millimeterTitle,
                      sub: d.millimeterDesc,
                    },
                  ] as const
                ).map((item) => {
                  const isActive = brandFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onBrandChange(item.id);
                        setDrawerOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`p-3.5 rounded-[4px] text-left transition-all duration-200 cursor-pointer ${
                        isActive ? 'acrylic-panel-dark text-white' : 'acrylic-panel text-charcoal'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold leading-snug">{item.title}</span>
                        <ArrowRight
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-bronze' : 'text-charcoal/40'
                          }`}
                        />
                      </div>
                      <div
                        className={`text-xs mt-1 leading-snug ${
                          isActive ? 'text-white/80' : 'text-charcoal/65'
                        }`}
                      >
                        {item.sub}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Acrylic Search Bar */}
            <form
              onSubmit={handleDrawerSearchSubmit}
              className="acrylic-panel rounded-[4px] px-3.5 py-2.5 flex items-center gap-2.5"
            >
              <Search className="w-4 h-4 text-bronze-dark shrink-0" />
              <input
                type="text"
                value={drawerSearch}
                onChange={(e) => setDrawerSearch(e.target.value)}
                placeholder={d.searchPlaceholder}
                aria-label="Search catalog from menu"
                className="w-full bg-transparent text-sm text-charcoal placeholder:text-charcoal/65 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search catalog"
                className="px-2.5 py-1 bg-charcoal text-white text-xs font-medium rounded-[3px] hover:bg-bronze-dark transition-colors shrink-0 cursor-pointer"
              >
                Go
              </button>
            </form>

            {/* 3. Simple Expandable Categories with Plain Descriptions */}
            <div className="space-y-2.5">
              {DRAWER_SECTIONS.map((section) => {
                const isExpanded = openAccordionId === section.id;
                return (
                  <div
                    key={section.id}
                    className="acrylic-panel rounded-[4px] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordionId(isExpanded ? null : section.id)
                      }
                      className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-[15px] font-bold text-charcoal">
                        {section.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-bronze-dark' : 'text-charcoal/65'
                        }`}
                      />
                    </button>
                    {isExpanded && (
                      <div className="px-3 pb-3 pt-1 border-t border-charcoal/8 space-y-1.5">
                        {section.links.map((link) => (
                          <button
                            key={link.label}
                            type="button"
                            onClick={() => {
                              if (link.action === 'compare-materials') {
                                setDrawerOpen(false);
                                onOpenMaterialCompare();
                              } else if (link.action === 'vr-tour') {
                                setDrawerOpen(false);
                                onOpenVrShowroom();
                              } else if (link.action === 'estimate-drawer') {
                                setDrawerOpen(false);
                                onOpenEstimateDrawer();
                              } else if (link.category) {
                                onSelectCategory(link.category);
                                scrollToId('catalog');
                              } else if (link.targetId) {
                                scrollToId(link.targetId);
                              }
                            }}
                            className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[3px] bg-white/55 hover:bg-white/95 border border-transparent hover:border-bronze/35 text-left transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-charcoal">
                                {link.label}
                              </div>
                              <div className="text-xs text-charcoal/65 leading-snug mt-0.5">
                                {link.desc}
                              </div>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-bronze-dark shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 4. Quick Actions & Help (2-Column Acrylic Grid) */}
            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/60 px-0.5">
                {d.quickTools}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenCallbackModal('Schedule Site Measurement');
                  }}
                  className="acrylic-panel-dark text-white rounded-[4px] p-3.5 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold">{s.bookSiteVisit}</div>
                    <div className="text-xs text-white/75 mt-0.5">{d.bookVisitSub}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToId('contact-us')}
                  className="acrylic-panel rounded-[4px] p-3.5 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-charcoal">{d.freeQuoteTitle}</div>
                    <div className="text-xs text-charcoal/65 mt-0.5">{d.freeQuoteSub}</div>
                  </div>
                  <Layers className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToId('kitchen-catalogue')}
                  className="acrylic-panel rounded-[4px] p-3.5 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-charcoal">Kitchens Catalogue (17 Pages)</div>
                    <div className="text-xs text-charcoal/65 mt-0.5">
                      Modern, SS 304 steel, 5 layouts, kits &amp; 58 shutter shades
                    </div>
                  </div>
                  <BookOpen className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToId('project-samples')}
                  className="acrylic-panel rounded-[4px] p-3.5 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-charcoal">{d.samplesTitle}</div>
                    <div className="text-xs text-charcoal/65 mt-0.5">{d.samplesSub}</div>
                  </div>
                  <Film className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToId('google-reviews')}
                  className="acrylic-panel rounded-[4px] p-3.5 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-charcoal">{d.reviewsTitle}</div>
                    <div className="text-xs text-charcoal/65 mt-0.5">{d.reviewsSub}</div>
                  </div>
                  <Star className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenVrShowroom();
                  }}
                  className="acrylic-panel rounded-[4px] p-3.5 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-charcoal">{d.vrTitle}</div>
                    <div className="text-xs text-charcoal/65 mt-0.5">{d.vrSub}</div>
                  </div>
                  <Compass className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenMaterialCompare();
                  }}
                  className="acrylic-panel rounded-[4px] p-3.5 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-charcoal">{d.compareTitle}</div>
                    <div className="text-xs text-charcoal/65 mt-0.5">{d.compareSub}</div>
                  </div>
                  <Scale className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenEstimateDrawer();
                  }}
                  className="acrylic-panel rounded-[4px] p-3.5 text-left flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-charcoal">
                      {s.estimateBtn} ({estimateCount})
                    </div>
                    <div className="text-xs text-charcoal/65 mt-0.5">{d.estimateSub}</div>
                  </div>
                  <ShoppingBag className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                </button>

                <a
                  href={`https://wa.me/918431252002?text=${encodeURIComponent(
                    'Hello Razvi Interior x the Millimeter, I would like to discuss my home interior / modular cabinet requirements.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="acrylic-panel rounded-[4px] p-3.5 text-left flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-bold text-[#1F6E43]">{d.whatsappTitle}</div>
                    <div className="text-xs text-charcoal/65 mt-0.5">{d.whatsappSub}</div>
                  </div>
                  <MessageCircle className="w-4 h-4 text-[#1F6E43] shrink-0 mt-0.5" />
                </a>
              </div>
            </div>

            {/* 5. Showrooms, Phone, Maps & Studio Portal */}
            <div className="acrylic-panel rounded-[4px] p-4 space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/60">
                {d.showroomsLabel}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs">
                <a
                  href="tel:+918431252002"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/80 border border-charcoal/10 rounded-[3px] font-mono font-semibold text-charcoal hover:border-bronze"
                >
                  <Phone className="w-3.5 h-3.5 text-bronze-dark" />
                  <span>{d.callTitle}</span>
                </a>
                <a
                  href="https://maps.app.goo.gl/n6bnL4BTWHZav3QK8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/80 border border-charcoal/10 rounded-[3px] font-semibold text-charcoal hover:border-bronze"
                >
                  <MapPin className="w-3.5 h-3.5 text-bronze-dark" />
                  <span>Bangalore Map</span>
                  <ExternalLink className="w-3 h-3 text-charcoal/65" />
                </a>
                <a
                  href="https://maps.app.goo.gl/Dzpfc4cWywF85JLRA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/80 border border-charcoal/10 rounded-[3px] font-semibold text-charcoal hover:border-bronze"
                >
                  <MapPin className="w-3.5 h-3.5 text-bronze-dark" />
                  <span>Gulbarga Map</span>
                  <ExternalLink className="w-3 h-3 text-charcoal/65" />
                </a>
              </div>

              <div className="pt-2.5 border-t border-charcoal/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-charcoal/65">info@themillimeter.in · Tue–Sun 10:30 AM – 8 PM</span>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenStudioPortal();
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-bronze-dark hover:text-charcoal cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{d.studioPortalLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
