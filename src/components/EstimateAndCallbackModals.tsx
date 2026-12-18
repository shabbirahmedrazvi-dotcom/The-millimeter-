import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CatalogItem, UploadedFloorPlan } from '../data/catalogData';
import { saveInquiryToFirestore } from '../services/studioDb';
import { buildWhatsAppQuoteUrl, downloadPdfBoq } from '../utils/boqGenerator';

export interface EstimateLineItem {
  item: CatalogItem;
  swatchIndex: number;
  areaSqFt: number;
}

interface EstimateDrawerProps {
  isOpen: boolean;
  items: EstimateLineItem[];
  uploadedFloorPlan: UploadedFloorPlan | null;
  sharedLayoutId?: string | null;
  onUploadFloorPlan: (file: File) => void;
  onClearFloorPlan: () => void;
  onClose: () => void;
  onUpdateArea: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearAll: () => void;
  onShowToast: (msg: string) => void;
}

export const EstimateDrawer: React.FC<EstimateDrawerProps> = ({
  isOpen,
  items,
  uploadedFloorPlan,
  sharedLayoutId,
  onUploadFloorPlan,
  onClearFloorPlan,
  onClose,
  onUpdateArea,
  onRemoveItem,
  onClearAll,
  onShowToast,
}) => {
  const [phone, setPhone] = useState('');
  const [clientName, setClientName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    items: EstimateLineItem[];
    subtotal: number;
    totalSqFt: number;
  } | null>(null);
  const drawerPlanInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, line) => sum + line.item.ratePerSqFt * line.areaSqFt,
    0
  );
  const totalSqFt = items.reduce((sum, line) => sum + line.areaSqFt, 0);

  const handleSubmitShortlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (clientName.trim().length < 2) {
      setError('Enter your name to generate the factory BOQ.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Enter a valid 10-digit phone number.');
      return;
    }
    setError(null);
    setSubmitting(true);
    const code = `BOQ-${Math.floor(10000 + Math.random() * 90000)}`;
    const snapshot = { items: [...items], subtotal, totalSqFt };

    try {
      await saveInquiryToFirestore({
        refCode: code,
        source: 'estimate-drawer',
        clientName: clientName.trim(),
        phone: phone.trim(),
        scope: 'Estimate Shortlist BOQ',
        indicativeTotal: subtotal,
        totalSqFt,
        floorPlanName: uploadedFloorPlan?.name,
        floorPlanSize: uploadedFloorPlan?.sizeLabel,
        floorPlanThumb: uploadedFloorPlan?.thumbDataUrl,
        sharedLayoutId: sharedLayoutId || undefined,
        itemSummary: items
          .map((l) => `${l.item.name} (${l.areaSqFt} sq.ft)`)
          .join('; '),
      });
      setSubmittedSnapshot(snapshot);
      setSubmittedCode(code);
      onShowToast(`Estimate ${code} saved — itemized BOQ will be shared shortly.`);
      onClearAll();
    } catch {
      setError('Unable to save estimate right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Project Estimate Shortlist"
    >
      <div className="bg-white w-full max-w-md h-full flex flex-col border-l border-borderlight shadow-2xl">
        <div className="px-5 py-4 border-b border-borderlight flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-charcoal">
              Project Estimate Shortlist
            </h3>
            <p className="text-xs text-charcoal/60">
              Indicative factory module pricing before site laser audit
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmittedCode(null);
              onClose();
            }}
            aria-label="Close estimate drawer"
            className="p-2 text-charcoal/70 hover:text-charcoal cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {submittedCode ? (
            <div className="bg-strip border border-borderlight rounded-[3px] p-5 space-y-3">
              <div className="flex items-center gap-2 text-charcoal font-semibold">
                <CheckCircle2 className="w-5 h-5 text-bronze-dark" />
                <span>Factory BOQ Request Confirmed ({submittedCode})</span>
              </div>
              <p className="text-sm text-charcoal/75 leading-relaxed">
                Your selected modules and finishes have been logged for{' '}
                <span className="font-medium">{clientName}</span>. Our estimating
                engineer will contact you at <span className="font-mono">{phone}</span>.
              </p>
              <div className="flex flex-wrap gap-2">
                {submittedSnapshot && (
                  <button
                    type="button"
                    onClick={() => {
                      downloadPdfBoq({
                        refCode: submittedCode,
                        clientName,
                        phone,
                        floorPlanName: uploadedFloorPlan?.name,
                        items: submittedSnapshot.items,
                      });
                      onShowToast('Downloaded PDF BOQ.');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-charcoal text-charcoal text-xs font-semibold rounded-[2px] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF BOQ</span>
                  </button>
                )}
                <a
                  href={buildWhatsAppQuoteUrl({
                    refCode: submittedCode,
                    clientName,
                    scope: 'Estimate Shortlist BOQ',
                    totalSqFt: submittedSnapshot?.totalSqFt,
                    indicativeTotal: submittedSnapshot?.subtotal,
                    floorPlanName: uploadedFloorPlan?.name,
                    sharedLayoutUrl: sharedLayoutId
                      ? `${window.location.origin}${window.location.pathname}?layout=${sharedLayoutId}`
                      : undefined,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#1F6E43] text-white text-xs font-semibold rounded-[2px]"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Quote</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedCode(null);
                    setSubmittedSnapshot(null);
                    onClose();
                  }}
                  className="px-4 py-2 bg-charcoal text-white text-xs font-semibold rounded-[2px] cursor-pointer"
                >
                  Return to Catalog
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12 space-y-2">
              <p className="text-sm font-medium text-charcoal">
                No modular systems in your estimate yet.
              </p>
              <p className="text-xs text-charcoal/60">
                Add kitchens, wardrobes, or CNC panel systems from the catalog to build an
                indicative project budget.
              </p>
            </div>
          ) : (
            items.map((line) => {
              const swatch =
                line.item.finishes[line.swatchIndex] || line.item.finishes[0];
              const lineTotal = line.item.ratePerSqFt * line.areaSqFt;
              return (
                <div
                  key={line.item.id}
                  className="border border-borderlight rounded-[3px] p-4 space-y-3 bg-white"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-bronze-dark">
                        {line.item.brand}
                      </div>
                      <h4 className="text-sm font-semibold text-charcoal truncate">
                        {line.item.name}
                      </h4>
                      <div className="flex items-center gap-1.5 text-xs text-charcoal/65 mt-0.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/20 inline-block"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>{swatch.name}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(line.item.id)}
                      aria-label={`Remove ${line.item.name}`}
                      className="p-1 text-charcoal/45 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-borderlight">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateArea(line.item.id, -10)}
                        aria-label="Decrease area by 10 sq.ft"
                        className="w-7 h-7 border border-borderlight rounded-[2px] flex items-center justify-center hover:border-charcoal cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-xs font-medium tabular-nums min-w-[64px] text-center">
                        {line.areaSqFt} sq.ft
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateArea(line.item.id, 10)}
                        aria-label="Increase area by 10 sq.ft"
                        className="w-7 h-7 border border-borderlight rounded-[2px] flex items-center justify-center hover:border-charcoal cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="font-mono text-sm font-semibold text-charcoal tabular-nums">
                      ₹{lineTotal.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && !submittedCode && (
          <form
            onSubmit={handleSubmitShortlist}
            className="p-5 border-t border-borderlight bg-strip space-y-3"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-charcoal/70">
                Indicative Estimate (Below ₹1,200/sq.ft)
              </span>
              <span className="font-mono text-xl font-bold text-charcoal tabular-nums">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-[11px] text-charcoal/60">
              Final price will be discussed and finalized privately after site visit.
            </p>

            <div className="grid grid-cols-1 gap-2">
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Your Name *"
                className="w-full bg-white border border-borderlight rounded-[2px] px-3 py-2 text-xs focus:outline-none focus:border-bronze"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 98000 00000 *"
                className="w-full bg-white border border-borderlight rounded-[2px] px-3 py-2 text-xs font-mono focus:outline-none focus:border-bronze"
              />

              <input
                ref={drawerPlanInputRef}
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,.dwg,.dxf"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUploadFloorPlan(file);
                  e.target.value = '';
                }}
                className="sr-only"
                aria-label="Attach floor plan to shortlist BOQ"
              />
              {uploadedFloorPlan ? (
                <div className="flex items-center justify-between gap-2 bg-white border border-bronze rounded-[2px] px-3 py-1.5 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-charcoal truncate">
                    <FileText className="w-3.5 h-3.5 text-bronze-dark shrink-0" />
                    <span className="truncate">{uploadedFloorPlan.name}</span>
                  </span>
                  <button
                    type="button"
                    onClick={onClearFloorPlan}
                    aria-label="Remove attached floor plan"
                    className="text-charcoal/55 hover:text-red-700 cursor-pointer shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => drawerPlanInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-1.5 py-2 bg-white border border-dashed border-charcoal/30 hover:border-bronze text-[11px] font-medium text-charcoal/80 rounded-[2px] cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-bronze-dark" />
                  <span>Attach Floor Plan (PDF / Image / CAD)</span>
                </button>
              )}
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  downloadPdfBoq({
                    clientName: clientName || undefined,
                    phone: phone || undefined,
                    floorPlanName: uploadedFloorPlan?.name,
                    items,
                  });
                  onShowToast('Downloaded PDF BOQ.');
                }}
                className="sm:col-span-1 py-2.5 bg-white border border-charcoal text-charcoal text-xs font-semibold rounded-[2px] hover:bg-white/70 inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF BOQ</span>
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="sm:col-span-2 py-2.5 bg-bronze hover:bg-bronze-dark disabled:opacity-60 text-white text-xs font-semibold rounded-[2px] transition-colors cursor-pointer"
              >
                {submitting ? 'Saving BOQ...' : 'Submit Shortlist for Factory BOQ'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

interface CallbackModalProps {
  subject: string | null;
  uploadedFloorPlan: UploadedFloorPlan | null;
  sharedLayoutId?: string | null;
  onUploadFloorPlan: (file: File) => void;
  onClearFloorPlan: () => void;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const CallbackModal: React.FC<CallbackModalProps> = ({
  subject,
  uploadedFloorPlan,
  sharedLayoutId,
  onUploadFloorPlan,
  onClearFloorPlan,
  onClose,
  onShowToast,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Morning (10:30 AM – 1:30 PM)');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [doneRef, setDoneRef] = useState<string | null>(null);
  const modalPlanInputRef = useRef<HTMLInputElement | null>(null);

  if (!subject) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError(null);
    setSubmitting(true);
    const refCode = `CBK-${Math.floor(1000 + Math.random() * 9000)}`;
    const isVr = subject.toLowerCase().includes('vr');

    try {
      await saveInquiryToFirestore({
        refCode,
        source: isVr ? 'vr-tour' : 'callback-modal',
        clientName: name.trim(),
        phone: phone.trim(),
        scope: subject,
        preferredSlot,
        floorPlanName: uploadedFloorPlan?.name,
        floorPlanSize: uploadedFloorPlan?.sizeLabel,
        floorPlanThumb: uploadedFloorPlan?.thumbDataUrl,
        sharedLayoutId: sharedLayoutId || undefined,
      });
      setDoneRef(refCode);
      onShowToast(`${subject} (${refCode}) confirmed — our studio coordinator will call you.`);
    } catch {
      setError('Could not save your booking right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setDoneRef(null);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={subject}
    >
      <div className="bg-white border border-borderlight rounded-[3px] max-w-md w-full p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="text-xs font-semibold text-bronze-dark uppercase tracking-wide">
              Razvi Interior × the Millimeter
            </div>
            <h3 className="text-lg font-bold text-charcoal mt-0.5">{subject}</h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="p-1.5 text-charcoal/65 hover:text-charcoal cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {doneRef ? (
          <div className="bg-strip border border-borderlight rounded-[3px] p-5 space-y-3">
            <div className="flex items-center gap-2 text-charcoal font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 text-bronze-dark" />
              <span>Booking Confirmed ({doneRef})</span>
            </div>
            <p className="text-xs text-charcoal/75 leading-relaxed">
              We have scheduled <span className="font-semibold">{subject}</span> for{' '}
              <span className="font-medium">{name}</span> ({preferredSlot}). Our studio
              coordinator will confirm on <span className="font-mono">{phone}</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <a
                href={buildWhatsAppQuoteUrl({
                  refCode: doneRef,
                  clientName: name,
                  scope: subject,
                  floorPlanName: uploadedFloorPlan?.name,
                  sharedLayoutUrl: sharedLayoutId
                    ? `${window.location.origin}${window.location.pathname}?layout=${sharedLayoutId}`
                    : undefined,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 bg-[#1F6E43] text-white text-xs font-semibold rounded-[2px] inline-flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Send via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="flex-1 py-2.5 bg-charcoal text-white text-xs font-semibold rounded-[2px] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="modal-name"
                className="block text-xs font-medium text-charcoal/80 mb-1"
              >
                Full Name *
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border border-borderlight rounded-[2px] px-3 py-2 text-sm focus:outline-none focus:border-bronze"
              />
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block text-xs font-medium text-charcoal/80 mb-1"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="modal-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98000 00000"
                className="w-full border border-borderlight rounded-[2px] px-3 py-2 text-sm font-mono focus:outline-none focus:border-bronze"
              />
            </div>

            <div>
              <label
                htmlFor="modal-slot"
                className="block text-xs font-medium text-charcoal/80 mb-1"
              >
                Preferred Time Slot
              </label>
              <select
                id="modal-slot"
                value={preferredSlot}
                onChange={(e) => setPreferredSlot(e.target.value)}
                className="w-full border border-borderlight rounded-[2px] px-3 py-2 text-sm bg-white focus:outline-none focus:border-bronze"
              >
                <option>Morning (10:30 AM – 1:30 PM)</option>
                <option>Afternoon (2:00 PM – 5:00 PM)</option>
                <option>Evening (5:00 PM – 8:00 PM)</option>
              </select>
            </div>

            <div>
              <div className="block text-xs font-medium text-charcoal/80 mb-1">
                Floor Plan Upload (Optional)
              </div>
              <input
                ref={modalPlanInputRef}
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,.dwg,.dxf"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUploadFloorPlan(file);
                  e.target.value = '';
                }}
                className="sr-only"
                aria-label="Upload floor plan for studio consultation"
              />
              {uploadedFloorPlan ? (
                <div className="flex items-center justify-between gap-2 border border-bronze bg-strip rounded-[2px] px-3 py-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-charcoal truncate">
                    <FileText className="w-3.5 h-3.5 text-bronze-dark shrink-0" />
                    <span className="truncate">{uploadedFloorPlan.name}</span>
                  </span>
                  <button
                    type="button"
                    onClick={onClearFloorPlan}
                    aria-label="Remove uploaded floor plan"
                    className="text-charcoal/55 hover:text-red-700 cursor-pointer shrink-0"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => modalPlanInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-1.5 py-2 border border-dashed border-charcoal/30 hover:border-bronze bg-strip/50 rounded-[2px] text-xs font-medium text-charcoal/80 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-bronze-dark" />
                  <span>Upload Floor Plan (PDF, Image, CAD)</span>
                </button>
              )}
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-bronze hover:bg-bronze-dark disabled:opacity-60 text-white text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
            >
              {submitting ? 'Confirming...' : 'Confirm Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
