import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  BrandFilter,
  CATALOG_ITEMS,
  CatalogItem,
  CategoryId,
  LanguageCode,
  UploadedFloorPlan,
} from './data/catalogData';
import { APP_STRINGS } from './data/i18n';
import { HeaderAndDrawer } from './components/HeaderAndDrawer';
import { HeroAndFilterStrip } from './components/HeroAndFilterStrip';
import { CatalogGrid } from './components/CatalogGrid';
import { CatalogBrochureAndFactory } from './components/CatalogBrochureAndFactory';
import { ShowroomAndContact } from './components/ShowroomAndContact';
import { RoomLayoutVisualizer } from './components/RoomLayoutVisualizer';
import { CaseStudiesAndProof } from './components/CaseStudiesAndProof';
import { RecentProjectSamplesSection } from './components/RecentProjectSamplesSection';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { KitchenCatalogueSection } from './components/KitchenCatalogueSection';
import { SeoLandingPage } from './components/SeoLandingPage';

const ProductDetailModal = lazy(() =>
  import('./components/ProductDetailModal').then((m) => ({
    default: m.ProductDetailModal,
  }))
);
const MaterialComparisonModal = lazy(() =>
  import('./components/MaterialComparisonModal').then((m) => ({
    default: m.MaterialComparisonModal,
  }))
);
const VrShowroomModal = lazy(() =>
  import('./components/VrShowroomModal').then((m) => ({
    default: m.VrShowroomModal,
  }))
);
const StudioAdminModal = lazy(() =>
  import('./components/StudioAdminModal').then((m) => ({
    default: m.StudioAdminModal,
  }))
);
const RazviTurnkeyPage = lazy(() =>
  import('./components/RazviTurnkeyPage').then((m) => ({
    default: m.RazviTurnkeyPage,
  }))
);
const MillimeterCabinetPage = lazy(() =>
  import('./components/MillimeterCabinetPage').then((m) => ({
    default: m.MillimeterCabinetPage,
  }))
);
import { getSeoPageByPath, normalizePathname } from './data/seoPages';
import { applyRouteSeo } from './utils/seo';
import { trackGtagEvent } from './utils/analytics';
import {
  createFloorPlanThumbnail,
  loadSharedLayoutFromFirestore,
  SharedLayoutRecord,
} from './services/studioDb';
import type { ShowroomZoneId } from './components/vrShowroomScene';
import {
  CallbackModal,
  EstimateDrawer,
  EstimateLineItem,
} from './components/EstimateAndCallbackModals';

const STORAGE_KEY = 'razvi_millimeter_estimate_v1';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [brandFilter, setBrandFilter] = useState<BrandFilter>('all');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeSeoPage = useMemo(() => getSeoPageByPath(currentPath), [currentPath]);

  const [inspectState, setInspectState] = useState<{
    item: CatalogItem;
    swatchIndex: number;
  } | null>(null);

  const [estimateOpen, setEstimateOpen] = useState(false);
  const [studioPortalOpen, setStudioPortalOpen] = useState(false);
  const [materialCompareOpen, setMaterialCompareOpen] = useState(false);
  const [pdfCatalogueOpen, setPdfCatalogueOpen] = useState(false);
  const [callbackSubject, setCallbackSubject] = useState<string | null>(null);
  const [vrTourState, setVrTourState] = useState<{
    open: boolean;
    zone: ShowroomZoneId;
  }>({ open: false, zone: 'overview' });
  const [uploadedFloorPlan, setUploadedFloorPlan] = useState<UploadedFloorPlan | null>(null);
  const [externalLayout, setExternalLayout] = useState<SharedLayoutRecord | null>(null);
  const [sharedLayoutId, setSharedLayoutId] = useState<string | null>(null);
  const floorPlanUrlRef = useRef<string | null>(null);
  const floorPlanUploadSeqRef = useRef(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);
  const s = APP_STRINGS[language];

  const [estimateItems, setEstimateItems] = useState<EstimateLineItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as {
        id: string;
        swatchIndex: number;
        areaSqFt: number;
        customName?: string;
        ratePerSqFt?: number;
      }[];
      return parsed
        .map((entry): EstimateLineItem | null => {
          const found = CATALOG_ITEMS.find((c) => c.id === entry.id);
          if (found) {
            return {
              item: found,
              swatchIndex: entry.swatchIndex,
              areaSqFt: entry.areaSqFt,
            };
          }
          if (entry.id.startsWith('layout-') && entry.customName) {
            return {
              item: {
                id: entry.id,
                brand: 'the Millimeter',
                category: 'Kitchens',
                name: entry.customName,
                coreMaterial: 'IS 710 BWP / HDHMR',
                hardware: 'Blum / Hettich Pre-Bored',
                tolerance: '±0.1 mm',
                edgeBanding: '0.8 mm German PUR',
                leadTimeDays: 21,
                ratePerSqFt: entry.ratePerSqFt ?? 1050,
                defaultAreaSqFt: entry.areaSqFt,
                summary: 'Saved 2D floorplan modular layout.',
                specs: {
                  carcass: '18 mm IS 710 BWP / HDHMR',
                  shutter: 'Selected 2D Visualizer Finishes',
                  fitting: 'Blum / Hettich Soft-Close',
                  warranty: '10-year structural factory warranty',
                },
                finishes: [
                  { name: 'Custom 2D Finish Mix', hex: '#D8CBB8', surface: 'Factory Finish' },
                ],
              },
              swatchIndex: 0,
              areaSqFt: entry.areaSqFt,
            };
          }
          return null;
        })
        .filter((x): x is EstimateLineItem => x !== null);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const compact = estimateItems.map((line) => ({
        id: line.item.id,
        swatchIndex: line.swatchIndex,
        areaSqFt: line.areaSqFt,
        customName: line.item.id.startsWith('layout-') ? line.item.name : undefined,
        ratePerSqFt: line.item.id.startsWith('layout-') ? line.item.ratePerSqFt : undefined,
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [estimateItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const onQuota = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const lastTrackedPagePathRef = useRef<string | null>(null);

  useEffect(() => {
    applyRouteSeo(activeSeoPage);
    if (typeof window === 'undefined') return;
    const pagePath = activeSeoPage ? activeSeoPage.path : normalizePathname(currentPath);
    if (lastTrackedPagePathRef.current === pagePath) return;
    lastTrackedPagePathRef.current = pagePath;
    const w = window as Window & { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: 'virtual_page_view',
      page_title: document.title,
      page_path: pagePath,
      page_location: `${window.location.origin}${pagePath}`,
    });
  }, [activeSeoPage, currentPath]);

  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target;
      const el =
        target instanceof Element
          ? target
          : target instanceof Node
            ? target.parentElement
            : null;
      const link = el?.closest('a[href]') as HTMLAnchorElement | null;
      if (!link) return;

      const rawHref = (link.getAttribute('href') || '').trim().toLowerCase();
      const resolvedHref = (link.href || '').toLowerCase();

      if (
        rawHref.includes('wa.me') ||
        rawHref.includes('whatsapp.com') ||
        resolvedHref.includes('wa.me') ||
        resolvedHref.includes('whatsapp.com')
      ) {
        trackGtagEvent('whatsapp_lead_click', { link_url: link.href });
      } else if (rawHref.startsWith('tel:') || resolvedHref.startsWith('tel:')) {
        trackGtagEvent('phone_click', { link_url: link.href });
      }
    };

    document.addEventListener('click', handleGlobalClick, { capture: true });
    return () => document.removeEventListener('click', handleGlobalClick, { capture: true });
  }, []);

  const navigateToPath = (path: string, resetBrand = true, scrollTop = true) => {
    const target = normalizePathname(path);
    const current = normalizePathname(window.location.pathname);
    if (current !== target) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    if (resetBrand) {
      setBrandFilter('all');
    }
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const pendingScrollIdRef = useRef<string | null>(null);

  useEffect(() => {
    const targetId = pendingScrollIdRef.current;
    if (!targetId || activeSeoPage || brandFilter !== 'all') return;
    let attempts = 0;
    let timer = 0;
    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (el) {
        pendingScrollIdRef.current = null;
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (attempts < 10) {
        attempts += 1;
        timer = window.setTimeout(tryScroll, 50);
      } else {
        pendingScrollIdRef.current = null;
      }
    };
    timer = window.setTimeout(tryScroll, 40);
    return () => window.clearTimeout(timer);
  }, [activeSeoPage, brandFilter]);

  const navigateToSection = (sectionId: string) => {
    const homeOnlySections = [
      'catalog',
      'factory-standards',
      'catalog-brochure',
      'kitchen-catalogue',
      'room-planner',
      'project-samples',
      'google-reviews',
      'case-studies',
    ];
    const needsHome =
      Boolean(activeSeoPage) ||
      (brandFilter !== 'all' && homeOnlySections.includes(sectionId));
    if (needsHome) {
      pendingScrollIdRef.current = sectionId;
      navigateToPath('/', true, false);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const layoutId = params.get('layout');
    if (!layoutId) return;
    let cancelled = false;
    loadSharedLayoutFromFirestore(layoutId)
      .then((rec) => {
        if (cancelled || !rec) return;
        setExternalLayout(rec);
        setSharedLayoutId(rec.id);
        showToast(`Loaded shared 2D floorplan layout "${rec.roomName}".`);
        window.setTimeout(() => {
          document.getElementById('room-planner')?.scrollIntoView({ behavior: 'smooth' });
        }, 250);
      })
      .catch(() => {
        // Ignore invalid/unavailable shared layout link on initial load
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (floorPlanUrlRef.current) {
        URL.revokeObjectURL(floorPlanUrlRef.current);
      }
    };
  }, []);

  const handleUploadFloorPlan = (file: File) => {
    const maxBytes = 20 * 1024 * 1024;
    if (file.size > maxBytes) {
      showToast('Floor plan file must be under 20 MB.');
      return;
    }
    const validExt = /\.(pdf|png|jpe?g|webp|svg|dwg|dxf)$/i.test(file.name);
    if (!validExt && !file.type.startsWith('image/') && file.type !== 'application/pdf') {
      showToast('Please upload a PDF, PNG, JPG, SVG, DWG, or DXF floor plan.');
      return;
    }

    if (floorPlanUrlRef.current) {
      URL.revokeObjectURL(floorPlanUrlRef.current);
      floorPlanUrlRef.current = null;
    }

    const isImage =
      file.type.startsWith('image/') || /\.(png|jpe?g|webp|svg)$/i.test(file.name);
    const previewUrl = isImage ? URL.createObjectURL(file) : null;
    if (previewUrl) {
      floorPlanUrlRef.current = previewUrl;
    }

    const sizeLabel =
      file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;

    const seq = ++floorPlanUploadSeqRef.current;
    setUploadedFloorPlan({
      name: file.name,
      sizeLabel,
      mimeType: file.type || 'application/octet-stream',
      isImage,
      previewUrl,
    });
    showToast(`Uploaded floor plan "${file.name}".`);

    if (isImage) {
      createFloorPlanThumbnail(file).then((thumbDataUrl) => {
        if (!thumbDataUrl || floorPlanUploadSeqRef.current !== seq) return;
        setUploadedFloorPlan((prev) => (prev ? { ...prev, thumbDataUrl } : prev));
      });
    }
  };

  const handleClearFloorPlan = () => {
    floorPlanUploadSeqRef.current += 1;
    if (floorPlanUrlRef.current) {
      URL.revokeObjectURL(floorPlanUrlRef.current);
      floorPlanUrlRef.current = null;
    }
    setUploadedFloorPlan(null);
    showToast('Removed uploaded floor plan.');
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      if (brandFilter !== 'all' && item.brand !== brandFilter) return false;
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.brand,
        item.category,
        item.coreMaterial,
        item.hardware,
        item.summary,
        item.specs.carcass,
        item.specs.shutter,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [brandFilter, activeCategory, searchQuery]);

  const shortlistedIds = useMemo(
    () => estimateItems.map((e) => e.item.id),
    [estimateItems]
  );

  const prevCountRef = useRef(estimateItems.length);
  const [mobileBadgePulsing, setMobileBadgePulsing] = useState(false);

  useEffect(() => {
    if (prevCountRef.current !== estimateItems.length) {
      prevCountRef.current = estimateItems.length;
      setMobileBadgePulsing(false);
      const raf = window.requestAnimationFrame(() => setMobileBadgePulsing(true));
      const timer = window.setTimeout(() => setMobileBadgePulsing(false), 620);
      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    }
  }, [estimateItems.length]);

  const handleToggleShortlist = (item: CatalogItem, swatchIndex: number) => {
    const exists = estimateItems.some((e) => e.item.id === item.id);
    if (exists) {
      setEstimateItems((prev) => prev.filter((e) => e.item.id !== item.id));
      showToast(`Removed "${item.name}" from estimate shortlist.`);
    } else {
      setEstimateItems((prev) => [
        ...prev,
        { item, swatchIndex, areaSqFt: item.defaultAreaSqFt },
      ]);
      showToast(`Added "${item.name}" (${item.defaultAreaSqFt} sq.ft) to estimate.`);
    }
  };

  const handleAddOrUpdateEstimate = (
    item: CatalogItem,
    swatchIndex: number,
    areaSqFt: number
  ) => {
    setEstimateItems((prev) => {
      const idx = prev.findIndex((e) => e.item.id === item.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { item, swatchIndex, areaSqFt };
        return next;
      }
      return [...prev, { item, swatchIndex, areaSqFt }];
    });
    showToast(`Saved "${item.name}" (${areaSqFt} sq.ft) to project estimate.`);
  };

  const handleUpdateArea = (itemId: string, delta: number) => {
    setEstimateItems((prev) =>
      prev.map((line) =>
        line.item.id === itemId
          ? { ...line, areaSqFt: Math.max(10, line.areaSqFt + delta) }
          : line
      )
    );
  };

  const handleSendLayoutToEstimate = (summary: {
    roomName: string;
    totalSqFt: number;
    indicativeAmount: number;
    moduleCount: number;
  }) => {
    const rate =
      summary.totalSqFt > 0
        ? Math.min(1190, Math.round(summary.indicativeAmount / summary.totalSqFt))
        : 1050;
    const customItem: CatalogItem = {
      id: `layout-${summary.roomName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      brand: 'the Millimeter',
      category: 'Kitchens',
      name: `2D Custom Layout — ${summary.roomName} (${summary.moduleCount} modules)`,
      coreMaterial: 'IS 710 BWP / HDHMR',
      hardware: 'Blum / Hettich Pre-Bored',
      tolerance: '±0.1 mm',
      edgeBanding: '0.8 mm German PUR',
      leadTimeDays: 21,
      ratePerSqFt: rate,
      defaultAreaSqFt: summary.totalSqFt,
      summary: `Custom 2D floorplan layout with ${summary.moduleCount} modular units.`,
      specs: {
        carcass: '18 mm IS 710 BWP / HDHMR',
        shutter: 'Selected 2D Visualizer Finishes',
        fitting: 'Blum / Hettich Soft-Close',
        warranty: '10-year structural factory warranty',
      },
      finishes: [{ name: 'Custom 2D Finish Mix', hex: '#D8CBB8', surface: 'Factory Finish' }],
    };

    setEstimateItems((prev) => {
      const idx = prev.findIndex((e) => e.item.id === customItem.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { item: customItem, swatchIndex: 0, areaSqFt: summary.totalSqFt };
        return next;
      }
      return [
        ...prev,
        { item: customItem, swatchIndex: 0, areaSqFt: summary.totalSqFt },
      ];
    });
    setEstimateOpen(true);
    showToast(`Added "${summary.roomName}" (${summary.totalSqFt} sq.ft) to project estimate.`);
  };

  const handleDownloadCatalog = () => {
    const lines = [
      'RAZVI INTERIOR × THE MILLIMETER — 2026 SPECIFICATION INDEX',
      '=========================================================',
      'Bangalore Location: https://maps.app.goo.gl/n6bnL4BTWHZav3QK8',
      'Gulbarga Location: https://maps.app.goo.gl/Dzpfc4cWywF85JLRA',
      'Mobile: +91 84312 52002 | Email: info@themillimeter.in',
      '',
      ...CATALOG_ITEMS.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.brand})\n` +
          `   Category: ${item.category} | Core: ${item.coreMaterial}\n` +
          `   Tolerance: ${item.tolerance} | Edge Banding: ${item.edgeBanding}\n` +
          `   Hardware: ${item.hardware}\n` +
          `   Indicative Rate: INR ${item.ratePerSqFt}/sq.ft | Lead Time: ${item.leadTimeDays} Days\n`
      ),
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Razvi-Millimeter-2026-Specification-Index.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Downloaded 2026 Specification Index.');
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-charcoal pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <HeaderAndDrawer
        language={language}
        brandFilter={brandFilter}
        isSeoPage={Boolean(activeSeoPage)}
        searchQuery={searchQuery}
        estimateCount={estimateItems.length}
        onLanguageChange={setLanguage}
        onBrandChange={(b) => {
          setBrandFilter(b);
          if (activeSeoPage) {
            navigateToPath('/', false);
          }
        }}
        onSearchChange={setSearchQuery}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          if (activeSeoPage) {
            pendingScrollIdRef.current = 'catalog';
            navigateToPath('/', true, false);
          }
        }}
        onNavigateToSection={navigateToSection}
        onOpenEstimateDrawer={() => setEstimateOpen(true)}
        onOpenCallbackModal={(subject) =>
          setCallbackSubject(subject || 'Schedule Site Measurement')
        }
        onOpenVrShowroom={() => setVrTourState({ open: true, zone: 'overview' })}
        onOpenStudioPortal={() => setStudioPortalOpen(true)}
        onOpenMaterialCompare={() => setMaterialCompareOpen(true)}
      />

      <main>
        {activeSeoPage ? (
          <SeoLandingPage
            page={activeSeoPage}
            onNavigatePath={(path) => navigateToPath(path)}
            onOpenCallbackModal={(subject) =>
              setCallbackSubject(subject || activeSeoPage.presetInquirySubject)
            }
            onOpenVrShowroom={() => setVrTourState({ open: true, zone: 'overview' })}
          />
        ) : (
          <>
        {brandFilter === 'Razvi Interior' ? (
          <Suspense fallback={null}>
            <RazviTurnkeyPage
              language={language}
              items={CATALOG_ITEMS.filter((i) => i.brand === 'Razvi Interior')}
              shortlistedIds={shortlistedIds}
              onInspectItem={(item, swatchIndex) =>
                setInspectState({ item, swatchIndex })
              }
              onToggleShortlist={handleToggleShortlist}
              onOpenCallbackModal={(subject) =>
                setCallbackSubject(subject || 'Schedule Razvi Turnkey Audit')
              }
              onSwitchToMillimeter={() => {
                setBrandFilter('the Millimeter');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </Suspense>
        ) : brandFilter === 'the Millimeter' ? (
          <Suspense fallback={null}>
            <MillimeterCabinetPage
              language={language}
              items={CATALOG_ITEMS.filter((i) => i.brand === 'the Millimeter')}
              shortlistedIds={shortlistedIds}
              onInspectItem={(item, swatchIndex) =>
                setInspectState({ item, swatchIndex })
              }
              onToggleShortlist={handleToggleShortlist}
              onOpenCallbackModal={(subject) =>
                setCallbackSubject(subject || 'Submit CNC Cabinet Cut-List')
              }
              onSwitchToRazvi={() => {
                setBrandFilter('Razvi Interior');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenMaterialCompare={() => setMaterialCompareOpen(true)}
            />
          </Suspense>
        ) : (
          <>
            <HeroAndFilterStrip
              language={language}
              activeCategory={activeCategory}
              brandFilter={brandFilter}
              searchQuery={searchQuery}
              totalMatching={filteredItems.length}
              onSelectCategory={setActiveCategory}
              onBrandChange={(b) => {
                setBrandFilter(b);
                if (b !== 'all') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              onSearchChange={setSearchQuery}
              onOpenCallbackModal={(subject) =>
                setCallbackSubject(subject || 'Schedule Site Measurement')
              }
              onOpenVrShowroom={(zone) =>
                setVrTourState({ open: true, zone: zone || 'overview' })
              }
            />

            <CatalogGrid
              language={language}
              items={filteredItems}
              shortlistedIds={shortlistedIds}
              onInspectItem={(item, swatchIndex) =>
                setInspectState({ item, swatchIndex })
              }
              onToggleShortlist={handleToggleShortlist}
              onResetFilters={() => {
                setBrandFilter('all');
                setActiveCategory('all');
                setSearchQuery('');
              }}
              onOpenMaterialCompare={() => setMaterialCompareOpen(true)}
            />

            <CatalogBrochureAndFactory
              language={language}
              onDownloadCatalog={handleDownloadCatalog}
              onOpenPdfCatalogue={() => setPdfCatalogueOpen(true)}
              onOpenCallbackModal={(subject) =>
                setCallbackSubject(subject || 'Request Sample Box')
              }
              onOpenMaterialCompare={() => setMaterialCompareOpen(true)}
            />
          </>
        )}

        <KitchenCatalogueSection
          language={language}
          pdfModalOpen={pdfCatalogueOpen}
          onOpenPdfModal={() => setPdfCatalogueOpen(true)}
          onClosePdfModal={() => setPdfCatalogueOpen(false)}
          onOpenCallbackModal={(subject) =>
            setCallbackSubject(subject || 'Kitchen Catalogue Inquiry')
          }
          onOpenMaterialCompare={() => setMaterialCompareOpen(true)}
          onShowToast={showToast}
        />

        <RoomLayoutVisualizer
          language={language}
          uploadedFloorPlan={uploadedFloorPlan}
          externalLayout={externalLayout}
          onUploadFloorPlan={handleUploadFloorPlan}
          onClearFloorPlan={handleClearFloorPlan}
          onSharedLayoutCreated={(id) => {
            setSharedLayoutId(id);
            if (!id && window.location.search.includes('layout=')) {
              const url = new URL(window.location.href);
              url.searchParams.delete('layout');
              window.history.replaceState({}, '', url.pathname + url.search + url.hash);
            }
          }}
          onShowToast={showToast}
          onSendLayoutToEstimate={handleSendLayoutToEstimate}
          onRequestCncQuote={(subject) => setCallbackSubject(subject)}
        />

        <RecentProjectSamplesSection
          language={language}
          onOpenCallbackModal={(subject) =>
            setCallbackSubject(subject || 'Schedule Site Measurement')
          }
          onShowToast={showToast}
        />

        <CaseStudiesAndProof
          language={language}
          onOpenCallbackModal={(subject) => setCallbackSubject(subject)}
          onLaunchVrZone={(zone) => setVrTourState({ open: true, zone })}
        />

        <GoogleReviewsSection language={language} />
          </>
        )}

        <ShowroomAndContact
          language={language}
          estimateItems={estimateItems}
          uploadedFloorPlan={uploadedFloorPlan}
          sharedLayoutId={sharedLayoutId}
          onUploadFloorPlan={handleUploadFloorPlan}
          onClearFloorPlan={handleClearFloorPlan}
          onOpenCallbackModal={(subject) =>
            setCallbackSubject(subject || 'Schedule Studio Visit & Site Discussion')
          }
          onOpenVrShowroom={() => setVrTourState({ open: true, zone: 'overview' })}
          onOpenStudioPortal={() => setStudioPortalOpen(true)}
          onNavigateBrand={(b) => {
            setBrandFilter(b);
            if (activeSeoPage) {
              navigateToPath('/', false);
            }
          }}
          onNavigatePath={(path) => navigateToPath(path)}
          onNavigateToSection={navigateToSection}
          onShowToast={showToast}
        />
      </main>

      {/* Mobile Bottom Action Bar (well within 15% mobile sticky cap) */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-30 bg-white/95 backdrop-blur-sm border-t border-borderlight px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center gap-2 shadow-[0_-4px_16px_rgba(28,27,25,0.06)]">
        <button
          type="button"
          onClick={() => setCallbackSubject('Schedule Site Measurement')}
          className="flex-1 min-h-[40px] py-2 bg-[#7D5A2E] text-white text-xs font-semibold rounded-[2px] whitespace-nowrap cursor-pointer"
        >
          {s.bookSiteVisit}
        </button>
        <button
          type="button"
          onClick={() => setEstimateOpen(true)}
          className={`min-h-[40px] px-3.5 py-2 bg-charcoal text-white text-xs font-medium rounded-[2px] inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-all duration-300 ${
            mobileBadgePulsing ? 'estimate-badge-pulse ring-1 ring-bronze' : ''
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span className="font-mono tabular-nums">({estimateItems.length})</span>
        </button>
      </div>

      {/* Modals & Drawers */}
      {inspectState && (
        <Suspense fallback={null}>
          <ProductDetailModal
            item={inspectState.item}
            initialSwatchIndex={inspectState.swatchIndex}
            isShortlisted={shortlistedIds.includes(inspectState.item.id)}
            onClose={() => setInspectState(null)}
            onAddOrUpdateEstimate={handleAddOrUpdateEstimate}
            onBookSampleBox={(subject) => setCallbackSubject(subject)}
            onOpenMaterialCompare={() => setMaterialCompareOpen(true)}
          />
        </Suspense>
      )}

      {materialCompareOpen && (
        <Suspense fallback={null}>
          <MaterialComparisonModal
            isOpen={materialCompareOpen}
            language={language}
            onClose={() => setMaterialCompareOpen(false)}
            onRequestSampleBox={(subject) => setCallbackSubject(subject)}
          />
        </Suspense>
      )}

      <EstimateDrawer
        isOpen={estimateOpen}
        items={estimateItems}
        uploadedFloorPlan={uploadedFloorPlan}
        sharedLayoutId={sharedLayoutId}
        onUploadFloorPlan={handleUploadFloorPlan}
        onClearFloorPlan={handleClearFloorPlan}
        onClose={() => setEstimateOpen(false)}
        onUpdateArea={handleUpdateArea}
        onRemoveItem={(id) =>
          setEstimateItems((prev) => prev.filter((e) => e.item.id !== id))
        }
        onClearAll={() => setEstimateItems([])}
        onShowToast={showToast}
      />

      <CallbackModal
        subject={callbackSubject}
        uploadedFloorPlan={uploadedFloorPlan}
        sharedLayoutId={sharedLayoutId}
        onUploadFloorPlan={handleUploadFloorPlan}
        onClearFloorPlan={handleClearFloorPlan}
        onClose={() => setCallbackSubject(null)}
        onShowToast={showToast}
      />

      {vrTourState.open && (
        <Suspense fallback={null}>
          <VrShowroomModal
            language={language}
            isOpen={vrTourState.open}
            initialZone={vrTourState.zone}
            shortlistedIds={shortlistedIds}
            onClose={() => setVrTourState((prev) => ({ ...prev, open: false }))}
            onAddToEstimate={(item) =>
              handleAddOrUpdateEstimate(item, 0, item.defaultAreaSqFt)
            }
            onBookGuidedTour={(subject) => {
              setVrTourState((prev) => ({ ...prev, open: false }));
              setCallbackSubject(subject);
            }}
          />
        </Suspense>
      )}

      {studioPortalOpen && (
        <Suspense fallback={null}>
          <StudioAdminModal
            isOpen={studioPortalOpen}
            onClose={() => setStudioPortalOpen(false)}
            onLoadSharedLayout={async (layoutId) => {
              const rec = await loadSharedLayoutFromFirestore(layoutId);
              if (rec) {
                setExternalLayout(rec);
                setSharedLayoutId(rec.id);
                setStudioPortalOpen(false);
                showToast(`Loaded shared layout "${rec.roomName}".`);
                window.setTimeout(() => {
                  document.getElementById('room-planner')?.scrollIntoView({ behavior: 'smooth' });
                }, 150);
              } else {
                showToast('Shared layout not found or unavailable.');
              }
            }}
            onShowToast={showToast}
          />
        </Suspense>
      )}

      {/* Non-blocking Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[calc(4.25rem+env(safe-area-inset-bottom))] md:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-charcoal text-white px-4 py-2.5 rounded-[2px] text-xs sm:text-sm font-medium shadow-lg border border-bronze/40 max-w-[92vw] text-center"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
