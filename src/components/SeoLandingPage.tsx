import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
} from 'lucide-react';
import {
  SEO_PAGES,
  SEO_PAGES_BY_SLUG,
  SeoPageData,
  VERIFIED_BUSINESS,
} from '../data/seoPages';
import { buildWhatsAppQuoteUrl } from '../utils/boqGenerator';
import { ResponsiveImage } from './ResponsiveImage';

interface SeoLandingPageProps {
  page: SeoPageData;
  onNavigatePath: (path: string) => void;
  onOpenCallbackModal: (subject?: string) => void;
  onOpenVrShowroom: () => void;
}

export const SeoLandingPage: React.FC<SeoLandingPageProps> = ({
  page,
  onNavigatePath,
  onOpenCallbackModal,
  onOpenVrShowroom,
}) => {
  const centre = VERIFIED_BUSINESS.centres[page.city];
  const relatedPages = page.relatedSlugs
    .map((slug) => SEO_PAGES_BY_SLUG[slug])
    .filter((item): item is SeoPageData => Boolean(item));

  const handleInternalLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePath(path);
  };

  const whatsappUrl = buildWhatsAppQuoteUrl({
    scope: page.whatsappLabel,
    details: `Requesting site measurement and catalogue details for ${page.cityDisplay}`,
  });

  return (
    <article className="bg-white text-charcoal">
      {/* Breadcrumb Bar */}
      <div className="border-b border-borderlight bg-strip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal/75">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 min-w-0">
            <a
              href="/"
              onClick={(e) => handleInternalLink(e, '/')}
              className="hover:text-charcoal underline-offset-2 hover:underline shrink-0"
            >
              Home
            </a>
            <span aria-hidden="true" className="text-charcoal/40">/</span>
            <span className="text-charcoal font-medium truncate">{page.h1}</span>
          </nav>
          <a
            href="/"
            onClick={(e) => handleInternalLink(e, '/')}
            className="inline-flex items-center gap-1.5 text-bronze-dark hover:text-charcoal font-medium shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Full Catalogue</span>
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="border-b border-borderlight bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-bronze-dark">
              {page.cityBadge} · {VERIFIED_BUSINESS.tagline}
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.02em] leading-[1.12] text-charcoal">
              {page.h1}
            </h1>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed max-w-2xl">
              {page.heroLead}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenCallbackModal(page.presetInquirySubject)}
                className="min-h-[44px] px-6 py-2.5 bg-[#7D5A2E] hover:bg-[#664823] text-white text-sm font-semibold rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Ruler className="w-4 h-4" />
                <span>Book Free Site Visit</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 bg-[#1F6E43] hover:bg-[#185735] text-white text-sm font-semibold rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Share via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onOpenVrShowroom}
                className="min-h-[44px] px-5 py-2.5 border border-borderlight hover:border-charcoal bg-white text-charcoal text-sm font-medium rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Open 3D Showroom</span>
              </button>
            </div>

            <div className="pt-3 border-t border-borderlight grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-charcoal/75">
              <a
                href={`tel:${VERIFIED_BUSINESS.phoneE164}`}
                className="inline-flex items-center gap-2 hover:text-charcoal font-mono tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-bronze-dark shrink-0" />
                <span>{VERIFIED_BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${VERIFIED_BUSINESS.email}`}
                className="inline-flex items-center gap-2 hover:text-charcoal"
              >
                <Mail className="w-3.5 h-3.5 text-bronze-dark shrink-0" />
                <span>{VERIFIED_BUSINESS.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-borderlight bg-strip overflow-hidden rounded-[2px]">
              <ResponsiveImage
                src={page.heroImage}
                alt={page.heroImageAlt}
                sizes="(max-width: 1023px) 100vw, 50vw"
                priority
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/10] object-cover block"
              />
              <div className="px-4 py-3 border-t border-borderlight flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal/75">
                <span className="font-medium text-charcoal">{page.heroKicker}</span>
                <span className="font-mono tabular-nums">{VERIFIED_BUSINESS.hoursDisplay}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Context & Verified Experience Centre */}
      <section className="border-b border-borderlight bg-strip/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-heading text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.015em] text-charcoal">
              {page.localContextHeading}
            </h2>
            {page.localContextParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-charcoal/80 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
            <p className="text-xs sm:text-sm text-charcoal/70 pt-1">
              {page.serviceAreasNote}
            </p>
          </div>

          <aside className="lg:col-span-5 bg-white border border-borderlight rounded-[2px] p-5 sm:p-6 space-y-4">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-bronze-dark">
                Verified Experience Centre
              </p>
              <h3 className="font-heading text-lg font-semibold text-charcoal mt-1">
                {centre.shortCity === 'Kalaburagi'
                  ? 'Kalaburagi (Gulbarga) Studio'
                  : 'Bengaluru Studio & CNC Factory'}
              </h3>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-charcoal/80 border-t border-borderlight pt-4">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-bronze-dark shrink-0 mt-0.5" />
                <span>{centre.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-bronze-dark shrink-0" />
                <span className="font-mono tabular-nums">{centre.hoursDisplay}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-bronze-dark shrink-0" />
                <a
                  href={`tel:${VERIFIED_BUSINESS.phoneE164}`}
                  className="font-mono tabular-nums hover:text-charcoal underline-offset-2 hover:underline"
                >
                  {VERIFIED_BUSINESS.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-bronze-dark shrink-0" />
                <a
                  href={`mailto:${VERIFIED_BUSINESS.email}`}
                  className="hover:text-charcoal underline-offset-2 hover:underline"
                >
                  {VERIFIED_BUSINESS.email}
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href={centre.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[42px] px-4 py-2 border border-borderlight hover:border-charcoal bg-strip text-charcoal text-xs font-semibold rounded-[2px] inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => onOpenCallbackModal(page.presetInquirySubject)}
                className="flex-1 min-h-[42px] px-4 py-2 bg-charcoal hover:bg-bronze-dark text-white text-xs font-semibold rounded-[2px] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Request Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* Configurations / Highlights */}
      <section className="border-b border-borderlight bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-6">
          <h2 className="font-heading text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.015em] text-charcoal">
            {page.highlightsHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {page.highlights.map((item) => (
              <div
                key={item.title}
                className="border border-borderlight bg-strip/40 rounded-[2px] p-5 space-y-2"
              >
                <h3 className="font-heading text-base font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="text-sm text-charcoal/80 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications & Workflow */}
      <section className="border-b border-borderlight bg-strip/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-heading text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.015em] text-charcoal">
              {page.specsHeading}
            </h2>
            <div className="bg-white border border-borderlight rounded-[2px] overflow-hidden divide-y divide-borderlight">
              {page.specifications.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-4 sm:px-5 py-3.5 text-sm"
                >
                  <div className="sm:col-span-4 font-semibold text-charcoal">
                    {row.label}
                  </div>
                  <div className="sm:col-span-8 text-charcoal/80">{row.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-heading text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.015em] text-charcoal">
              How We Work
            </h2>
            <ol className="space-y-3">
              {page.processSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="bg-white border border-borderlight rounded-[2px] p-4 flex items-start gap-3.5"
                >
                  <span className="font-mono text-xs font-semibold text-bronze-dark bg-strip border border-borderlight px-2 py-1 rounded-[2px] shrink-0 tabular-nums">
                    0{index + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-charcoal">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-b border-borderlight bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-6">
          <h2 className="font-heading text-2xl sm:text-[1.75rem] font-semibold tracking-[-0.015em] text-charcoal">
            Frequently Asked Questions
          </h2>
          <div className="border border-borderlight rounded-[2px] divide-y divide-borderlight">
            {page.faq.map((entry, idx) => (
              <details
                key={entry.question}
                open={idx === 0}
                className="group bg-white"
              >
                <summary className="list-none cursor-pointer px-4 sm:px-5 py-4 flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-charcoal hover:bg-strip/50 transition-colors">
                  <span>{entry.question}</span>
                  <ChevronDown className="w-4 h-4 text-charcoal/60 shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-4 sm:px-5 pb-4 text-sm text-charcoal/80 leading-relaxed">
                  {entry.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Local Pages & Final Enquiry CTA */}
      <section className="bg-strip/70 border-b border-borderlight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
          <div className="bg-charcoal text-white rounded-[2px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-bronze">
                {VERIFIED_BUSINESS.brandName} · {page.cityDisplay}
              </p>
              <h2 className="font-heading text-2xl sm:text-[1.7rem] font-semibold tracking-[-0.015em]">
                Ready to plan your {page.serviceLabel.toLowerCase()} in {page.cityDisplay}?
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Share your floor plan or schedule a site measurement with our{' '}
                {centre.shortCity === 'Kalaburagi' ? 'Ring Road, Nizampur' : 'HSR Layout'}{' '}
                team. Call{' '}
                <a
                  href={`tel:${VERIFIED_BUSINESS.phoneE164}`}
                  className="font-mono underline underline-offset-2 text-white"
                >
                  {VERIFIED_BUSINESS.phoneDisplay}
                </a>{' '}
                or email{' '}
                <a
                  href={`mailto:${VERIFIED_BUSINESS.email}`}
                  className="underline underline-offset-2 text-white"
                >
                  {VERIFIED_BUSINESS.email}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenCallbackModal(page.presetInquirySubject)}
                className="min-h-[44px] px-6 py-2.5 bg-[#7D5A2E] hover:bg-[#664823] text-white text-sm font-semibold rounded-[2px] cursor-pointer whitespace-nowrap"
              >
                Book Site Measurement
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-5 py-2.5 border border-white/30 hover:border-white text-white text-sm font-semibold rounded-[2px] inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-lg font-semibold text-charcoal">
              Explore Related Services in Bengaluru &amp; Kalaburagi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedPages.map((rel) => (
                <a
                  key={rel.slug}
                  href={rel.path}
                  onClick={(e) => handleInternalLink(e, rel.path)}
                  className="group border border-borderlight bg-white hover:border-bronze rounded-[2px] p-4 flex flex-col justify-between gap-2 transition-colors"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-bronze-dark">
                      {rel.cityDisplay}
                    </span>
                    <h3 className="text-sm font-semibold text-charcoal group-hover:text-bronze-dark transition-colors">
                      {rel.h1}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-charcoal/70 group-hover:text-charcoal">
                    <span>View details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>

            <nav aria-label="All Service Pages" className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-charcoal/75">
              <a
                href="/"
                onClick={(e) => handleInternalLink(e, '/')}
                className="hover:text-charcoal underline underline-offset-2"
              >
                Homepage
              </a>
              {SEO_PAGES.map((item) => (
                <a
                  key={item.slug}
                  href={item.path}
                  onClick={(e) => handleInternalLink(e, item.path)}
                  className={
                    item.slug === page.slug
                      ? 'font-semibold text-charcoal'
                      : 'hover:text-charcoal underline-offset-2 hover:underline'
                  }
                >
                  {item.h1}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </article>
  );
};
