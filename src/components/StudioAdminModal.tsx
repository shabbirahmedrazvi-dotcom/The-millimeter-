import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FileText,
  LogIn,
  LogOut,
  MessageCircle,
  Phone,
  RefreshCw,
  Shield,
  Trash2,
  X,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { ADMIN_EMAIL, auth, googleProvider } from '../firebase';
import {
  deleteInquiryRecord,
  InquiryRecord,
  InquiryStatus,
  listInquiries,
  updateInquiryStatus,
} from '../services/studioDb';

interface StudioAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoadSharedLayout: (layoutId: string) => void;
  onShowToast: (msg: string) => void;
}

const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: 'New Lead',
  visited: 'Site Visited',
  quoted: 'Private Quote Sent',
  closed: 'Closed',
};

export const StudioAdminModal: React.FC<StudioAdminModalProps> = ({
  isOpen,
  onClose,
  onLoadSharedLayout,
  onShowToast,
}) => {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [records, setRecords] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [statusDraft, setStatusDraft] = useState<InquiryStatus>('new');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isAdminUser = Boolean(
    user && user.emailVerified && user.email === ADMIN_EMAIL
  );

  const fetchRecords = async () => {
    if (!authReady || !user) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const list = await listInquiries(isAdminUser);
      setRecords(list);
      if (list.length > 0 && !selectedId) {
        setSelectedId(list[0].id);
        setStatusDraft(list[0].status);
        setNoteDraft(list[0].studioNotes ?? '');
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to fetch studio inquiries.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && authReady && user) {
      void fetchRecords();
    }
  }, [isOpen, authReady, user?.uid, isAdminUser]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const filtered = records.filter((r) =>
    statusFilter === 'all' ? true : r.status === statusFilter
  );

  useEffect(() => {
    if (filtered.length === 0) {
      setSelectedId(null);
      setStatusDraft('new');
      setNoteDraft('');
      return;
    }
    const stillVisible = filtered.find((r) => r.id === selectedId);
    if (!stillVisible) {
      const first = filtered[0];
      setSelectedId(first.id);
      setStatusDraft(first.status);
      setNoteDraft(first.studioNotes ?? '');
    }
  }, [statusFilter, records, selectedId]);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
      onShowToast('Signed in with Google.');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Google Sign-In failed or was cancelled.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setRecords([]);
    setSelectedId(null);
    setStatusFilter('all');
    setNoteDraft('');
    setStatusDraft('new');
    onShowToast('Signed out of Studio Portal.');
  };

  const selected = filtered.find((r) => r.id === selectedId) || null;

  const handleSaveUpdate = async () => {
    if (!selected || !isAdminUser) return;
    setSavingId(selected.id);
    setErrorMsg(null);
    try {
      await updateInquiryStatus(selected.id, statusDraft, noteDraft);
      setRecords((prev) =>
        prev.map((r) =>
          r.id === selected.id
            ? { ...r, status: statusDraft, studioNotes: noteDraft }
            : r
        )
      );
      onShowToast(`Updated ${selected.refCode} status to ${STATUS_LABELS[statusDraft]}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to update inquiry.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!isAdminUser) return;
    try {
      await deleteInquiryRecord(id);
      setRecords((prev) => prev.filter((r) => r.id !== id));
      if (selectedId === id) {
        setSelectedId(null);
        setNoteDraft('');
        setStatusDraft('new');
      }
      onShowToast('Deleted inquiry record.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-2.5 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Private Studio Lead & BOQ Dashboard"
    >
      <div className="bg-white border border-borderlight rounded-[3px] w-full max-w-5xl max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-borderlight bg-charcoal text-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <Shield className="w-5 h-5 text-bronze shrink-0" />
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold truncate">
                Studio Lead Dashboard &amp; Client BOQ Portal
              </h2>
              <p className="text-xs text-white/65 truncate">
                {user
                  ? `${user.email} · ${isAdminUser ? 'Studio Admin Access' : 'Client Account'}`
                  : 'Sign in with Google to view studio leads or your saved BOQs'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {user && (
              <>
                <button
                  type="button"
                  onClick={() => void fetchRecords()}
                  className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-[2px] cursor-pointer"
                  aria-label="Refresh leads"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-medium rounded-[2px] cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close studio portal"
              className="p-1.5 text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        {!user ? (
          <div className="p-8 sm:p-12 text-center space-y-5 bg-strip flex-1 flex flex-col items-center justify-center">
            <div className="max-w-md space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                Protected Workspace
              </div>
              <h3 className="text-xl font-bold text-charcoal">
                Sign In to Access Studio Leads &amp; Floor Plans
              </h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                Customer inquiries, phone numbers, and uploaded architectural floor plans are
                protected by strict PII security rules. Studio administrators ({ADMIN_EMAIL})
                can review and update all site leads; clients can view their own requests.
              </p>
            </div>
            {errorMsg && (
              <p role="alert" className="text-xs font-medium text-red-700 max-w-md">
                {errorMsg}
              </p>
            )}
            <button
              type="button"
              onClick={() => void handleSignIn()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#7D5A2E] hover:bg-[#664823] text-white text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In with Google</span>
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-hidden flex flex-col">
            {/* KPI + Filter Bar */}
            <div className="px-5 py-3 border-b border-borderlight bg-strip flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {(['all', 'new', 'visited', 'quoted', 'closed'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1 text-xs font-semibold rounded-[2px] border whitespace-nowrap cursor-pointer ${
                      statusFilter === st
                        ? 'bg-charcoal text-white border-charcoal'
                        : 'bg-white text-charcoal/75 border-borderlight hover:border-bronze'
                    }`}
                  >
                    {st === 'all' ? `All (${records.length})` : STATUS_LABELS[st]}
                  </button>
                ))}
              </div>
              <span className="font-mono text-xs text-charcoal/65 tabular-nums">
                Showing {filtered.length} records
              </span>
            </div>

            {errorMsg && (
              <div className="px-5 py-2 bg-red-50 border-b border-red-200 text-xs text-red-800">
                {errorMsg}
              </div>
            )}

            <div className="flex-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
              {/* Left Lead List */}
              <div
                className={`md:col-span-5 md:border-r border-borderlight overflow-y-auto divide-y divide-borderlight ${
                  mobileShowDetail && selected ? 'hidden md:block' : 'block'
                }`}
              >
                {filtered.length === 0 ? (
                  <div className="p-8 text-center text-sm text-charcoal/60">
                    {loading ? 'Loading records from Firestore...' : 'No saved inquiries found.'}
                  </div>
                ) : (
                  filtered.map((rec) => {
                    const active = rec.id === selectedId;
                    return (
                      <button
                        key={rec.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(rec.id);
                          setStatusDraft(rec.status);
                          setNoteDraft(rec.studioNotes ?? '');
                          setMobileShowDetail(true);
                        }}
                        className={`w-full text-left p-4 transition-colors cursor-pointer ${
                          active ? 'bg-strip' : 'bg-white hover:bg-strip/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-mono text-xs font-bold text-bronze-dark">
                            {rec.refCode}
                          </span>
                          <span className="text-[11px] font-medium text-charcoal/60">
                            {STATUS_LABELS[rec.status]}
                          </span>
                        </div>
                        <div className="text-sm font-semibold text-charcoal truncate">
                          {rec.clientName}
                        </div>
                        <div className="text-xs text-charcoal/65 truncate mt-0.5">
                          {rec.scope} {rec.city ? `· ${rec.city}` : ''}
                        </div>
                        {rec.floorPlanName && (
                          <div className="inline-flex items-center gap-1 text-[11px] text-bronze-dark mt-1.5">
                            <FileText className="w-3 h-3" />
                            <span className="truncate max-w-[200px]">{rec.floorPlanName}</span>
                          </div>
                        )}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Right Selected Lead Detail */}
              <div
                className={`md:col-span-7 overflow-y-auto p-4 sm:p-6 bg-white ${
                  mobileShowDetail && selected ? 'block' : 'hidden md:block'
                }`}
              >
                {selected ? (
                  <div className="space-y-5">
                    <button
                      type="button"
                      onClick={() => setMobileShowDetail(false)}
                      className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 bg-strip border border-borderlight rounded-[2px] text-xs font-semibold text-charcoal cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-bronze-dark" />
                      <span>Back to Leads ({filtered.length})</span>
                    </button>
                    <div className="flex items-start justify-between gap-4 pb-4 border-b border-borderlight">
                      <div>
                        <div className="font-mono text-xs text-bronze-dark font-semibold">
                          {selected.refCode} · {selected.source}
                        </div>
                        <h3 className="text-xl font-bold text-charcoal mt-0.5">
                          {selected.clientName}
                        </h3>
                        <div className="text-xs text-charcoal/70 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono">
                          <span>{selected.phone}</span>
                          {selected.email && <span className="font-sans">{selected.email}</span>}
                          {selected.city && <span className="font-sans">· {selected.city}</span>}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={`tel:${selected.phone.replace(/[^\d+]/g, '')}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-borderlight hover:border-charcoal text-xs font-medium text-charcoal rounded-[2px]"
                          title="Call lead"
                        >
                          <Phone className="w-3.5 h-3.5 text-bronze-dark" />
                          <span className="hidden sm:inline">Call</span>
                        </a>
                        {selected.phone.replace(/\D/g, '').length >= 10 && (
                          <a
                            href={`https://wa.me/${
                              selected.phone.replace(/\D/g, '').length === 10
                                ? `91${selected.phone.replace(/\D/g, '')}`
                                : selected.phone.replace(/\D/g, '')
                            }?text=${encodeURIComponent(
                              `Hello ${selected.clientName}, regarding your Razvi Interior x the Millimeter request (${selected.refCode} · ${selected.scope}) — when would you like to schedule your measurement / studio review?`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#1F6E43] hover:bg-[#185735] text-white text-xs font-semibold rounded-[2px]"
                            title="Follow up on WhatsApp"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">WhatsApp</span>
                          </a>
                        )}
                        {isAdminUser && (
                          <button
                            type="button"
                            onClick={() => void handleDelete(selected.id)}
                            aria-label="Delete inquiry"
                            className="p-2 text-charcoal/65 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                      <div className="bg-strip border border-borderlight p-3 rounded-[2px]">
                        <div className="text-charcoal/65">Scope</div>
                        <div className="font-semibold text-charcoal mt-0.5">
                          {selected.scope}
                        </div>
                      </div>
                      <div className="bg-strip border border-borderlight p-3 rounded-[2px]">
                        <div className="text-charcoal/65">Area / Indicative</div>
                        <div className="font-mono font-semibold text-charcoal mt-0.5 tabular-nums">
                          {selected.totalSqFt ? `${selected.totalSqFt} sf` : 'Custom'}{' '}
                          {selected.indicativeTotal
                            ? `· ₹${selected.indicativeTotal.toLocaleString('en-IN')}`
                            : ''}
                        </div>
                      </div>
                      <div className="bg-strip border border-borderlight p-3 rounded-[2px]">
                        <div className="text-charcoal/65">Slot / Date</div>
                        <div className="font-medium text-charcoal mt-0.5">
                          {selected.preferredSlot ||
                            selected.createdAt?.toLocaleDateString('en-IN') ||
                            'Logged'}
                        </div>
                      </div>
                    </div>

                    {selected.itemSummary && (
                      <div className="bg-strip border border-borderlight rounded-[2px] p-3.5 text-xs text-charcoal/80 whitespace-pre-line">
                        <div className="font-semibold text-charcoal mb-1">
                          Shortlisted Systems &amp; Specs
                        </div>
                        {selected.itemSummary}
                      </div>
                    )}

                    {selected.sharedLayoutId && (
                      <div className="flex items-center justify-between gap-3 border border-bronze/60 bg-strip rounded-[2px] px-3.5 py-2.5 text-xs">
                        <span>Shared 2D Layout Linked ({selected.sharedLayoutId})</span>
                        <button
                          type="button"
                          onClick={() => {
                            onLoadSharedLayout(selected.sharedLayoutId!);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 font-semibold text-bronze-dark hover:text-charcoal cursor-pointer"
                        >
                          <span>Open in 2D Planner</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {selected.floorPlanName && (
                      <div className="border border-borderlight rounded-[2px] p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-charcoal">
                            Floor Plan: {selected.floorPlanName}
                          </span>
                          {selected.floorPlanSize && (
                            <span className="font-mono text-charcoal/65">
                              {selected.floorPlanSize}
                            </span>
                          )}
                        </div>
                        {selected.floorPlanThumb && (
                          <img
                            src={selected.floorPlanThumb}
                            alt={selected.floorPlanName}
                            className="max-h-52 w-auto border border-borderlight rounded-[2px] bg-strip"
                          />
                        )}
                      </div>
                    )}

                    {isAdminUser && (
                      <div className="pt-3 border-t border-borderlight space-y-3">
                        <div className="text-xs font-semibold uppercase tracking-wide text-charcoal">
                          Studio Coordinator Status &amp; Private Notes
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {(['new', 'visited', 'quoted', 'closed'] as InquiryStatus[]).map(
                            (st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => setStatusDraft(st)}
                                className={`py-2 px-2.5 text-xs font-semibold rounded-[2px] border cursor-pointer ${
                                  statusDraft === st
                                    ? 'bg-charcoal text-white border-charcoal'
                                    : 'bg-white text-charcoal/75 border-borderlight'
                                }`}
                              >
                                {STATUS_LABELS[st]}
                              </button>
                            )
                          )}
                        </div>
                        <textarea
                          rows={3}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="Add private site measurement notes or finalized rate discussion..."
                          aria-label="Private site measurement notes"
                          className="w-full border border-borderlight rounded-[2px] p-2.5 text-xs focus:outline-none focus:border-bronze"
                        />
                        <button
                          type="button"
                          disabled={savingId === selected.id}
                          onClick={() => void handleSaveUpdate()}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>
                            {savingId === selected.id ? 'Saving...' : 'Save Lead Update'}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-sm text-charcoal/65">
                    Select an inquiry on the left to inspect floor plans and specs.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
