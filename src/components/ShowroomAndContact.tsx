import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Compass,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {
  BrandFilter,
  COPY_BY_LANG,
  LanguageCode,
  UploadedFloorPlan,
} from '../data/catalogData';
import { APP_STRINGS } from '../data/i18n';
import { saveInquiryToFirestore } from '../services/studioDb';
import { trackLeadSubmission } from '../utils/analytics';
import { buildWhatsAppQuoteUrl, downloadPdfBoq } from '../utils/boqGenerator';
import type { EstimateLineItem } from './EstimateAndCallbackModals';
import { MillimeterLogo, RazviLogo } from './BrandLogos';
import { SEO_PAGES } from '../data/seoPages';

interface ShowroomAndContactProps {
  language: LanguageCode;
  estimateItems: EstimateLineItem[];
  uploadedFloorPlan: UploadedFloorPlan | null;
  sharedLayoutId: string | null;
  onUploadFloorPlan: (file: File) => void;
  onClearFloorPlan: () => void;
  onOpenCallbackModal: (presetSubject?: string) => void;
  onOpenVrShowroom: () => void;
  onOpenStudioPortal: () => void;
  onNavigateBrand: (brand: BrandFilter) => void;
  onNavigatePath?: (path: string) => void;
  onNavigateToSection?: (sectionId: string) => void;
  onShowToast: (message: string) => void;
}

export const ShowroomAndContact: React.FC<ShowroomAndContactProps> = ({
  language,
  estimateItems,
  uploadedFloorPlan,
  sharedLayoutId,
  onUploadFloorPlan,
  onClearFloorPlan,
  onOpenCallbackModal,
  onOpenVrShowroom,
  onOpenStudioPortal,
  onNavigateBrand,
  onNavigatePath,
  onNavigateToSection,
  onShowToast,
}) => {
  const floorPlanInputRef = useRef<HTMLInputElement | null>(null);
  const copy = COPY_BY_LANG[language];
  const s = APP_STRINGS[language];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [scope, setScope] = useState('Whole-House Turnkey');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    refCode: string;
    name: string;
    phone: string;
    city: string;
    scope: string;
    totalSqFt: number;
    indicativeTotal: number;
    floorPlanName?: string;
    sharedLayoutId?: string;
    items: EstimateLineItem[];
  } | null>(null);

  const resetForm = (clearFloorPlanToo = false) => {
    setName('');
    setPhone('');
    setEmail('');
    setCity('');
    setScope('Whole-House Turnkey');
    setError(null);
    if (clearFloorPlanToo && uploadedFloorPlan) {
      onClearFloorPlan();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitting(true);
    const refId = `RZM-${Math.floor(1000 + Math.random() * 9000)}`;
    const totalSqFt = estimateItems.reduce((sum, l) => sum + l.areaSqFt, 0);
    const indicativeTotal = estimateItems.reduce(
      (sum, l) => sum + l.item.ratePerSqFt * l.areaSqFt,
      0
    );
    const snapshot = {
      refCode: refId,
      name: name.trim(),
      phone: phone.trim(),
      city: city.trim(),
      scope,
      totalSqFt,
      indicativeTotal,
      floorPlanName: uploadedFloorPlan?.name,
      sharedLayoutId: sharedLayoutId || undefined,
      items: [...estimateItems],
    };

    try {
      await saveInquiryToFirestore({
        refCode: refId,
        source: 'boq-form',
        clientName: snapshot.name,
        phone: snapshot.phone,
        email: email.trim() || undefined,
        city: snapshot.city || undefined,
        scope: snapshot.scope,
        indicativeTotal: indicativeTotal > 0 ? indicativeTotal : undefined,
        totalSqFt: totalSqFt > 0 ? totalSqFt : undefined,
        floorPlanName: uploadedFloorPlan?.name,
        floorPlanSize: uploadedFloorPlan?.sizeLabel,
        floorPlanThumb: uploadedFloorPlan?.thumbDataUrl,
        sharedLayoutId: sharedLayoutId || undefined,
        itemSummary:
          estimateItems.length > 0
            ? estimateItems.map((l) => `${l.item.name} (${l.areaSqFt} sq.ft)`).join('; ')
            : undefined,
      });
      trackLeadSubmission({
        formSource: 'boq-form',
        hasFloorPlan: Boolean(uploadedFloorPlan),
      });
      resetForm(false);
      setSubmittedSnapshot(snapshot);
      onShowToast(`Request ${refId} saved — a project architect will call within 2 hours.`);
    } catch {
      setError(
        'Could not submit your inquiry right now. Please try again or reach us directly on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 7. SHOWROOM LOCATION CARD & LEAD CAPTURE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Experience Center Card */}
          <div
            id="location-card"
            className="lg:col-span-5 bg-strip border border-borderlight rounded-[3px] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1.5">
                  {s.visitInPersonKicker}
                </p>
                <h2 className="text-2xl font-bold text-charcoal">
                  {copy.showroomHeading}
                </h2>
              </div>

              <div className="space-y-4 text-sm text-charcoal/80 pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-charcoal">
                      Bangalore Location (Studio &amp; CNC Factory)
                    </div>
                    <p className="text-charcoal/70 leading-relaxed">
                      27, Cross 15 Main, ITI Layout, 7th Sector, HSR Layout, Bengaluru 560068
                    </p>
                    <a
                      href="https://maps.app.goo.gl/n6bnL4BTWHZav3QK8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-bronze-dark hover:text-charcoal mt-1 underline underline-offset-2"
                    >
                      <span>Open Bangalore Map</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Compass className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-charcoal">
                      Gulbarga Location (Experience Center)
                    </div>
                    <p className="text-charcoal/70 leading-relaxed">
                      Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur, Kalaburagi 585104
                    </p>
                    <a
                      href="https://maps.app.goo.gl/Dzpfc4cWywF85JLRA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-bronze-dark hover:text-charcoal mt-1 underline underline-offset-2"
                    >
                      <span>Open Gulbarga Map</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-charcoal">Hours</div>
                    <p className="text-charcoal/70">
                      Tue – Sun: 10:30 AM – 8:00 PM (Factory tours by appointment)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-semibold text-charcoal">Direct Contact</div>
                    <div className="flex flex-col gap-1 font-mono text-xs sm:text-sm tabular-nums">
                      <a
                        href="tel:+918431252002"
                        className="text-charcoal/85 hover:text-bronze-dark transition-colors"
                      >
                        +91 84312 52002
                      </a>
                      <a
                        href="mailto:info@themillimeter.in"
                        className="inline-flex items-center gap-1.5 text-charcoal/85 hover:text-bronze-dark transition-colors font-sans"
                      >
                        <Mail className="w-3.5 h-3.5 text-bronze-dark" />
                        <span>info@themillimeter.in</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-borderlight flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenVrShowroom}
                className="flex-1 px-4 py-2.5 bg-charcoal hover:bg-bronze-dark text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
              >
                Launch 360° VR Showroom
              </button>
              <button
                type="button"
                onClick={() => onOpenCallbackModal('Schedule Studio Visit & Site Discussion')}
                className="flex-1 px-4 py-2.5 bg-white border border-charcoal text-charcoal hover:bg-white/70 text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
              >
                Schedule Studio Visit
              </button>
            </div>
          </div>

          {/* Interactive BOQ & Site Visit Form */}
          <div
            id="contact-us"
            className="lg:col-span-7 bg-white border border-borderlight rounded-[3px] p-6 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1.5">
              {s.projectConsultationKicker}
            </p>
            <h2 className="text-2xl font-bold text-charcoal mb-2">
              {copy.contactHeading}
            </h2>
            <p className="text-sm text-charcoal/70 mb-6">
              Share your floor plan stage or modular requirement for an itemized CNC factory
              BOQ within 48 hours.
            </p>

            {submittedSnapshot ? (
              <div className="bg-strip border border-borderlight rounded-[3px] p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-charcoal font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-bronze-dark" />
                  <span>Consultation Scheduled ({submittedSnapshot.refCode})</span>
                </div>
                <p className="text-sm text-charcoal/75 leading-relaxed">
                  Thank you, {submittedSnapshot.name}. Our senior estimator for{' '}
                  <span className="font-medium">{submittedSnapshot.scope}</span> in{' '}
                  <span className="font-medium">
                    {submittedSnapshot.city || 'your area'}
                  </span>{' '}
                  will reach out at{' '}
                  <span className="font-mono">{submittedSnapshot.phone}</span> with material
                  swatches and site measurement slots
                  {submittedSnapshot.floorPlanName
                    ? ` (including floor plan "${submittedSnapshot.floorPlanName}").`
                    : '.'}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      downloadPdfBoq({
                        refCode: submittedSnapshot.refCode,
                        clientName: submittedSnapshot.name,
                        phone: submittedSnapshot.phone,
                        city: submittedSnapshot.city || 'Bangalore / Gulbarga',
                        floorPlanName: submittedSnapshot.floorPlanName,
                        items: submittedSnapshot.items,
                      });
                      onShowToast('Downloaded PDF BOQ summary.');
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-charcoal text-charcoal text-xs font-semibold rounded-[2px] hover:bg-strip cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF BOQ</span>
                  </button>
                  <a
                    href={buildWhatsAppQuoteUrl({
                      refCode: submittedSnapshot.refCode,
                      clientName: submittedSnapshot.name,
                      scope: submittedSnapshot.scope,
                      totalSqFt: submittedSnapshot.totalSqFt || undefined,
                      indicativeTotal: submittedSnapshot.indicativeTotal || undefined,
                      details: submittedSnapshot.city
                        ? `City / Locality: ${submittedSnapshot.city}`
                        : undefined,
                      floorPlanName: submittedSnapshot.floorPlanName,
                      sharedLayoutUrl: submittedSnapshot.sharedLayoutId
                        ? `${window.location.origin}${window.location.pathname}?layout=${submittedSnapshot.sharedLayoutId}`
                        : undefined,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1F6E43] hover:bg-[#185735] text-white text-xs font-semibold rounded-[2px] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedSnapshot(null);
                      resetForm(false);
                    }}
                    className="px-4 py-2 bg-charcoal text-white text-xs font-medium rounded-[2px] hover:bg-bronze-dark transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <div className="text-xs font-semibold text-charcoal uppercase tracking-wide mb-2.5">
                    Project Scope
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
                    {[
                      'Whole-House Turnkey',
                      'Modular Kitchen',
                      'Wardrobes & Storage',
                      'Trade / CNC Panels',
                    ].map((option) => (
                      <label
                        key={option}
                        className={`flex items-center gap-2 px-3 py-2.5 border rounded-[2px] text-xs cursor-pointer transition-colors ${
                          scope === option
                            ? 'border-charcoal bg-strip font-semibold text-charcoal'
                            : 'border-borderlight text-charcoal/75 hover:border-bronze'
                        }`}
                      >
                        <input
                          type="radio"
                          name="project-scope"
                          value={option}
                          checked={scope === option}
                          onChange={(e) => setScope(e.target.value)}
                          className="bronze-radio shrink-0"
                        />
                        <span className="leading-snug">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-xs font-medium text-charcoal/80 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Menon"
                      className="w-full border border-borderlight rounded-[2px] px-3 py-2 text-sm focus:outline-none focus:border-bronze"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-xs font-medium text-charcoal/80 mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98000 00000"
                      className="w-full border border-borderlight rounded-[2px] px-3 py-2 text-sm font-mono focus:outline-none focus:border-bronze"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-xs font-medium text-charcoal/80 mb-1.5"
                    >
                      Email (Optional, for PDF BOQ)
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className="w-full border border-borderlight rounded-[2px] px-3 py-2 text-sm focus:outline-none focus:border-bronze"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lead-city"
                      className="block text-xs font-medium text-charcoal/80 mb-1.5"
                    >
                      City / Project Locality
                    </label>
                    <input
                      id="lead-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Bangalore / Gulbarga"
                      className="w-full border border-borderlight rounded-[2px] px-3 py-2 text-sm focus:outline-none focus:border-bronze"
                    />
                  </div>
                </div>

                {/* Floor Plan Upload Field */}
                <div>
                  <label
                    htmlFor="lead-floorplan"
                    className="block text-xs font-medium text-charcoal/80 mb-1.5"
                  >
                    Floor Plan Upload (Optional · PDF, PNG, JPG, DWG, DXF)
                  </label>
                  <input
                    ref={floorPlanInputRef}
                    id="lead-floorplan"
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,.dwg,.dxf"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) onUploadFloorPlan(file);
                      e.target.value = '';
                    }}
                    className="sr-only"
                  />

                  {uploadedFloorPlan ? (
                    <div className="flex items-center justify-between gap-3 border border-bronze bg-strip rounded-[2px] px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText className="w-4 h-4 text-bronze-dark shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-charcoal truncate">
                            {uploadedFloorPlan.name}
                          </div>
                          <div className="font-mono text-[11px] text-charcoal/65 tabular-nums">
                            {uploadedFloorPlan.sizeLabel} · Ready for 2D CAD &amp; BOQ Review
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => floorPlanInputRef.current?.click()}
                          className="inline-flex items-center min-h-[36px] md:min-h-[32px] px-1.5 text-xs font-medium text-bronze-dark hover:text-charcoal cursor-pointer"
                        >
                          Replace
                        </button>
                        <button
                          type="button"
                          onClick={onClearFloorPlan}
                          aria-label="Remove uploaded floor plan"
                          className="p-2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-charcoal/65 hover:text-red-700 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => floorPlanInputRef.current?.click()}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const file = e.dataTransfer.files?.[0];
                        if (file) onUploadFloorPlan(file);
                      }}
                      className="w-full border border-dashed border-charcoal/30 hover:border-bronze bg-strip/55 hover:bg-strip rounded-[2px] px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Upload className="w-4 h-4 text-bronze-dark shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-charcoal">
                            Click to upload or drop your builder floor plan
                          </div>
                          <div className="text-[11px] text-charcoal/65">
                            Supports PDF, JPG, PNG, SVG, DWG &amp; DXF (up to 20 MB)
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 bg-white border border-borderlight rounded-[2px] text-[11px] font-semibold text-charcoal whitespace-nowrap shrink-0">
                        Browse File
                      </span>
                    </button>
                  )}
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-charcoal/60">
                    Includes laser site measurement &amp; 3D CAD layout preview.
                  </span>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        resetForm(true);
                        onShowToast('Lead capture form reset.');
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 border border-borderlight hover:border-charcoal text-charcoal/75 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Form</span>
                    </button>
                    <a
                      href={buildWhatsAppQuoteUrl({
                        clientName: name.trim() || undefined,
                        scope,
                        totalSqFt:
                          estimateItems.reduce((acc, l) => acc + l.areaSqFt, 0) || undefined,
                        indicativeTotal:
                          estimateItems.reduce(
                            (acc, l) => acc + l.item.ratePerSqFt * l.areaSqFt,
                            0
                          ) || undefined,
                        details: city.trim() ? `City / Locality: ${city.trim()}` : undefined,
                        floorPlanName: uploadedFloorPlan?.name,
                        sharedLayoutUrl: sharedLayoutId
                          ? `${window.location.origin}${window.location.pathname}?layout=${sharedLayoutId}`
                          : undefined,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#1F6E43] hover:bg-[#185735] text-white text-xs sm:text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Share via WhatsApp</span>
                    </a>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-6 py-2.5 bg-[#7D5A2E] hover:bg-[#664823] disabled:opacity-60 text-white text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {submitting ? 'Saving Request...' : s.requestFactoryBoqBtn}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 8. QUIET ARCHITECTURAL FOOTER */}
      <footer className="border-t border-borderlight bg-strip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-4 flex flex-wrap items-center gap-4">
              <RazviLogo className="h-7 w-auto" idSuffix="ftr" />
              <span className="h-5 w-px bg-borderlight" />
              <MillimeterLogo variant="light" className="h-7 w-auto" idSuffix="ftr" />
            </div>

            <div className="md:col-span-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-charcoal/75">
              <button
                type="button"
                onClick={() => {
                  onNavigateBrand('all');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 hover:text-charcoal cursor-pointer"
              >
                Dual Home
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigateBrand('Razvi Interior');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 hover:text-charcoal cursor-pointer"
              >
                Razvi Turnkey
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigateBrand('the Millimeter');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 hover:text-charcoal cursor-pointer"
              >
                the Millimeter CNC
              </button>
              <a
                href="/#project-samples"
                onClick={(e) => {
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
                  onNavigateToSection('project-samples');
                }}
                className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 hover:text-charcoal"
              >
                {s.navProjectSamples}
              </a>
              <a
                href="/#google-reviews"
                onClick={(e) => {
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
                  onNavigateToSection('google-reviews');
                }}
                className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 hover:text-charcoal"
              >
                {s.navGoogleReviews}
              </a>
              <a
                href="#location-card"
                onClick={(e) => {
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
                  onNavigateToSection('location-card');
                }}
                className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 hover:text-charcoal"
              >
                {s.navShowroom}
              </a>
              <button
                type="button"
                onClick={onOpenStudioPortal}
                className="inline-flex items-center gap-1 min-h-[44px] md:min-h-[32px] py-1 text-bronze-dark hover:text-charcoal font-semibold cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{s.navStudioPortal}</span>
              </button>
            </div>

            <div className="md:col-span-3 flex flex-wrap md:flex-col items-start md:items-end gap-x-5 gap-y-0.5 text-xs text-charcoal/75">
              <a
                href="tel:+918431252002"
                className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 font-mono hover:text-charcoal"
              >
                +91 84312 52002
              </a>
              <a
                href="mailto:info@themillimeter.in"
                className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 hover:text-charcoal"
              >
                info@themillimeter.in
              </a>
              <div className="flex items-center gap-4">
                <a
                  href="https://maps.app.goo.gl/n6bnL4BTWHZav3QK8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 hover:text-charcoal underline underline-offset-2"
                >
                  Bangalore Map
                </a>
                <a
                  href="https://maps.app.goo.gl/Dzpfc4cWywF85JLRA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 hover:text-charcoal underline underline-offset-2"
                >
                  Gulbarga Map
                </a>
              </div>
            </div>
          </div>

          <nav
            aria-label="Service Locations"
            className="pt-5 border-t border-borderlight/80 flex flex-wrap items-center gap-x-5 gap-y-0.5 text-xs text-charcoal/75"
          >
            <span className="font-semibold text-charcoal py-1">Service Areas:</span>
            {SEO_PAGES.map((page) => (
              <a
                key={page.slug}
                href={page.path}
                onClick={(e) => {
                  if (
                    !onNavigatePath ||
                    e.metaKey ||
                    e.ctrlKey ||
                    e.shiftKey ||
                    e.altKey ||
                    e.button !== 0
                  ) {
                    return;
                  }
                  e.preventDefault();
                  onNavigatePath(page.path);
                }}
                className="inline-flex items-center min-h-[44px] md:min-h-[32px] py-1 hover:text-charcoal hover:underline underline-offset-2"
              >
                {page.h1}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-borderlight/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-charcoal/65">
            <p>© 2026 Razvi Interior × the Millimeter. Precision in Millimetre.</p>
            <p>HSR Layout, Bengaluru · Ring Road, Kalaburagi (Gulbarga)</p>
          </div>
        </div>
      </footer>
    </>
  );
};
