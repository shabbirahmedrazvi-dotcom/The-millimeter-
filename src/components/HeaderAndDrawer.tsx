import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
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
  searchQuery: string;
  estimateCount: number;
  onLanguageChange: (lang: LanguageCode) => void;
  onBrandChange: (brand: BrandFilter) => void;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: CategoryId) => void;
  onOpenEstimateDrawer: () => void;
  onOpenCallbackModal: (presetSubject?: string) => void;
  onOpenVrShowroom: () => void;
  onOpenStudioPortal: () => void;
}

export const HeaderAndDrawer: React.FC<HeaderAndDrawerProps> = ({
  language,
  brandFilter,
  searchQuery,
  estimateCount,
  onLanguageChange,
  onBrandChange,
  onSearchChange,
  onSelectCategory,
  onOpenEstimateDrawer,
  onOpenCallbackModal,
  onOpenVrShowroom,
  onOpenStudioPortal,
}) => {
  const s = APP_STRINGS[language];
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [openAccordionId, setOpenAccordionId] = useState<string | null>('whole-house');
  const [drawerSearch, setDrawerSearch] = useState('');
  const prevEstimateCountRef = useRef(estimateCount);
  const [estimatePulsing, setEstimatePulsing] = useState(false);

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

  const handleDrawerSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(drawerSearch);
    setDrawerOpen(false);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-borderlight">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
          {/* Left: Hamburger + Dual-Brand SVG Lockup */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 -ml-1 text-charcoal hover:text-bronze transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => {
                onBrandChange('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 sm:gap-3 shrink-0 cursor-pointer text-left"
              aria-label="Razvi Interior and the Millimeter Dual Home"
            >
              <RazviLogo className="h-7 sm:h-8 w-auto shrink-0" idSuffix="top" />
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
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium text-charcoal/75"
          >
            <button
              type="button"
              onClick={() => {
                onBrandChange('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                brandFilter === 'all'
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
                brandFilter === 'Razvi Interior'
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
                brandFilter === 'the Millimeter'
                  ? 'border-bronze text-charcoal font-semibold'
                  : 'border-transparent hover:text-bronze'
              }`}
            >
              {s.navMillimeterCnc}
            </button>
            <a
              href="#room-planner"
              className="py-1 border-b-2 border-transparent hover:text-bronze transition-colors whitespace-nowrap shrink-0"
            >
              {s.nav2dPlanner}
            </a>
            <button
              type="button"
              onClick={onOpenVrShowroom}
              className="py-1 border-b-2 border-transparent hover:text-bronze transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {s.navVrTour}
            </button>
            <a
              href="#location-card"
              className="py-1 border-b-2 border-transparent hover:text-bronze transition-colors whitespace-nowrap shrink-0"
            >
              {s.navShowroom}
            </a>
            <button
              type="button"
              onClick={onOpenStudioPortal}
              className="inline-flex items-center gap-1 py-1 border-b-2 border-transparent text-bronze-dark hover:text-charcoal font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{s.navStudioPortal}</span>
            </button>
          </nav>

          {/* Right: Search toggle, Scope/Language selector, Estimate Shortlist */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setQuickSearchOpen((prev) => !prev)}
              aria-label="Toggle quick search"
              aria-expanded={quickSearchOpen}
              className="p-2 text-charcoal/80 hover:text-bronze transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </button>

            <select
              value={selectValue}
              onChange={(e) => handleScopeSelect(e.target.value)}
              aria-label="Select Language or Brand"
              className="max-w-[96px] sm:max-w-none text-xs sm:text-[13px] text-charcoal border border-borderlight rounded-[2px] px-2 sm:px-2.5 py-1.5 bg-white focus:outline-none focus:border-bronze cursor-pointer"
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
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 bg-charcoal text-white text-xs font-medium rounded-[2px] hover:bg-bronze-dark transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer ${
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
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                placeholder="Search kitchens, wardrobes, BWP 710, Blum, fluted panels..."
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

      {/* Full-Screen Expandable Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-white flex flex-col overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation Drawer"
        >
          <div className="sticky top-0 bg-white border-b border-borderlight px-4 sm:px-6 h-14 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 -ml-1 text-charcoal hover:text-bronze transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-charcoal">
                Razvi Interior <span className="text-bronze">×</span> the Millimeter
              </span>
            </div>

            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              aria-label="Select Drawer Language"
              className="text-xs border border-borderlight rounded-[2px] px-2.5 py-1 bg-white text-charcoal cursor-pointer"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="hi">हिन्दी</option>
            </select>
          </div>

          <div className="max-w-3xl w-full mx-auto px-5 pt-6 pb-12 flex-1 flex flex-col">
            {/* Dedicated Brand Home Pages */}
            <div className="mb-6">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/55 mb-2.5">
                Brand Home Pages
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    { id: 'all', title: 'Dual Showcase', sub: 'Both Brands Combined' },
                    {
                      id: 'Razvi Interior',
                      title: 'Razvi Interior',
                      sub: 'Turnkey & End-to-End',
                    },
                    {
                      id: 'the Millimeter',
                      title: 'the Millimeter',
                      sub: 'CNC Cabinet Service',
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onBrandChange(item.id);
                      setDrawerOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`p-3 rounded-[2px] border text-left transition-colors cursor-pointer ${
                      brandFilter === item.id
                        ? 'bg-charcoal text-white border-charcoal'
                        : 'bg-strip text-charcoal border-borderlight hover:border-bronze'
                    }`}
                  >
                    <div className="text-sm font-semibold">{item.title}</div>
                    <div
                      className={`text-xs ${
                        brandFilter === item.id ? 'text-bronze' : 'text-charcoal/60'
                      }`}
                    >
                      {item.sub}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleDrawerSearchSubmit} className="flex items-center border-b border-charcoal/30 pb-2.5 mb-4">
              <input
                type="text"
                value={drawerSearch}
                onChange={(e) => setDrawerSearch(e.target.value)}
                placeholder="Search products, materials, projects..."
                className="w-full text-sm text-charcoal placeholder:text-charcoal/45 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search catalog"
                className="text-charcoal/70 hover:text-bronze pl-2 cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>

            {/* Accordion Navigation Items */}
            <div className="divide-y divide-borderlight flex-1">
              {DRAWER_SECTIONS.map((section) => {
                const isExpanded = openAccordionId === section.id;
                return (
                  <div key={section.id} className="py-3">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordionId(isExpanded ? null : section.id)
                      }
                      className="w-full flex items-center justify-between py-2 text-left text-base font-semibold text-charcoal hover:text-bronze transition-colors cursor-pointer"
                    >
                      <span>{section.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-bronze' : 'text-charcoal/50'
                        }`}
                      />
                    </button>
                    {isExpanded && (
                      <ul className="pt-2 pb-3 pl-3 space-y-2">
                        {section.links.map((link) => (
                          <li key={link.label}>
                            <button
                              type="button"
                              onClick={() => {
                                if (link.category) {
                                  onSelectCategory(link.category);
                                  scrollToId('catalog');
                                } else if (link.targetId) {
                                  scrollToId(link.targetId);
                                }
                              }}
                              className="text-sm text-charcoal/75 hover:text-bronze transition-colors text-left cursor-pointer"
                            >
                              {link.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Direct Links */}
            <div className="pt-4 mt-4 border-t border-borderlight space-y-1">
              <button
                type="button"
                onClick={() => scrollToId('room-planner')}
                className="w-full flex items-center justify-between py-3 text-[15px] text-charcoal/85 hover:text-bronze cursor-pointer"
              >
                <span>2D Room &amp; Whole-House Planner</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId('catalog')}
                className="w-full flex items-center justify-between py-3 text-[15px] text-charcoal/85 hover:text-bronze cursor-pointer"
              >
                <span>Modular Systems Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId('contact-us')}
                className="w-full flex items-center justify-between py-3 text-[15px] text-charcoal/85 hover:text-bronze cursor-pointer"
              >
                <span>Request Factory BOQ</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToId('location-card')}
                className="w-full flex items-center justify-between py-3 text-[15px] text-charcoal/85 hover:text-bronze cursor-pointer"
              >
                <span>Find a Showroom</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenVrShowroom();
                }}
                className="w-full flex items-center justify-between py-3 text-[15px] font-medium text-bronze-dark hover:text-charcoal cursor-pointer"
              >
                <span>Launch 360° VR Showroom Tour</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenCallbackModal('Schedule Site Measurement');
                }}
                className="w-full flex items-center justify-between py-3 text-[15px] text-charcoal/85 hover:text-bronze cursor-pointer"
              >
                <span>{s.bookSiteVisit}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenStudioPortal();
                }}
                className="w-full flex items-center justify-between py-3 text-[15px] font-semibold text-bronze-dark hover:text-charcoal cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{s.navStudioPortal} &amp; Client BOQ</span>
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
