import type { InquirySource } from '../services/studioDb';

interface AnalyticsWindow extends Window {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
}

export function trackGtagEvent(
  eventName: string,
  params: Record<string, unknown>
): void {
  if (typeof window === 'undefined') return;
  const w = window as AnalyticsWindow;
  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, params);
  }
}

/**
 * Push a privacy-safe GA4 lead conversion event into window.dataLayer and window.gtag.
 * Call ONLY after saveInquiryToFirestore() resolves successfully.
 *
 * Intentionally excludes all PII and free-text inputs (name, phone, email,
 * typed city/locality, uploaded filenames, reference codes, and query strings).
 */
export function trackLeadSubmission(params: {
  formSource: InquirySource;
  hasFloorPlan: boolean;
  pagePath?: string;
}): void {
  if (typeof window === 'undefined') return;
  const rawPath = (params.pagePath ?? window.location.pathname).replace(/\/+$/, '');
  const pagePath = rawPath === '' ? '/' : `${rawPath}/`;
  const w = window as AnalyticsWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: 'generate_lead',
    form_source: params.formSource,
    has_floor_plan: params.hasFloorPlan,
    page_path: pagePath,
  });
  trackGtagEvent('generate_lead', {
    currency: 'INR',
    value: 0,
    lead_source: 'website_form',
  });
}
