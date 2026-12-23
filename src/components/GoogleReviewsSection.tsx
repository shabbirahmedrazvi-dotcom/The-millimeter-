/// <reference types="google.maps" />
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Clock,
  ExternalLink,
  MapPin,
  RefreshCw,
  Star,
  User,
} from 'lucide-react';
import type { LanguageCode } from '../data/catalogData';

interface GoogleReviewsSectionProps {
  language: LanguageCode;
}

type StudioLocationKey = 'bangalore' | 'gulbarga';

interface StudioProfileQuery {
  key: StudioLocationKey;
  cityLabel: string;
  studioRole: string;
  searchQuery: string;
  knownAddress: string;
  shortMapsUrl: string;
  biasCenter: { lat: number; lng: number };
}

const STUDIO_LOCATIONS: StudioProfileQuery[] = [
  {
    key: 'bangalore',
    cityLabel: 'Bengaluru (HSR Layout)',
    studioRole: 'Design Studio & CNC Factory',
    searchQuery:
      'Razvi interior, 27, cross 15 main, ITI Layout, 7th Sector, HSR Layout, Bengaluru, Karnataka 560068',
    knownAddress:
      '27, Cross 15 Main, ITI Layout, 7th Sector, HSR Layout, Bengaluru, Karnataka 560068',
    shortMapsUrl: 'https://maps.app.goo.gl/n6bnL4BTWHZav3QK8',
    biasCenter: { lat: 12.9081, lng: 77.6476 },
  },
  {
    key: 'gulbarga',
    cityLabel: 'Gulbarga (Kalaburagi)',
    studioRole: 'Experience Center & Showroom',
    searchQuery:
      'Razvi Interior, Plot no 231, Ring Rd, Taj Nagar, Taj Nagar Colony, Nizampur, Kalaburagi, Karnataka 585104',
    knownAddress:
      'Plot No 231, Ring Rd, Taj Nagar Colony, Nizampur, Kalaburagi, Karnataka 585104',
    shortMapsUrl: 'https://maps.app.goo.gl/Dzpfc4cWywF85JLRA',
    biasCenter: { lat: 17.3297, lng: 76.8343 },
  },
];

interface LiveReviewItem {
  rating?: number | null;
  text?: string | null;
  relativePublishTimeDescription?: string | null;
  authorName: string;
  authorUri?: string | null;
  authorPhotoUri?: string | null;
}

interface LivePlaceSnapshot {
  id: string;
  displayName?: string | null;
  formattedAddress?: string | null;
  location?: { lat: number; lng: number } | null;
  rating?: number | null;
  userRatingCount?: number | null;
  googleMapsUri?: string | null;
  weekdayDescriptions?: string[];
  reviews: LiveReviewItem[];
}

interface LocationFetchState {
  loading: boolean;
  error: string | null;
  data: LivePlaceSnapshot | null;
}

const SECTION_COPY: Record<
  LanguageCode,
  {
    kicker: string;
    heading: string;
    subheading: string;
    openProfile: string;
    loadingText: string;
    noReviewsText: string;
    missingKeyText: string;
    retryLabel: string;
  }
> = {
  en: {
    kicker: 'Verified Google Maps & Google Business Profiles',
    heading: 'Customer Reviews from Bangalore & Gulbarga',
    subheading:
      'Live ratings, verified showroom locations, and customer feedback pulled directly from our Google Maps and Google Business profiles.',
    openProfile: 'Open Google Business Profile',
    loadingText: 'Fetching live reviews from Google Maps...',
    noReviewsText:
      'No individual review snippets were returned for this query. Open the Google Business Profile directly to read all client reviews and photos.',
    missingKeyText:
      'Google Maps API key is not configured yet. Use the verified profile links below to view live ratings and reviews on Google Maps.',
    retryLabel: 'Retry Live Sync',
  },
  kn: {
    kicker: 'ಪರಿಶೀಲಿತ Google Maps ಮತ್ತು ಬಿಸಿನೆಸ್ ಪ್ರೊಫೈಲ್‌ಗಳು',
    heading: 'ಬೆಂಗಳೂರು ಮತ್ತು ಗುಲ್ಬರ್ಗಾ ಗ್ರಾಹಕರ ವಿಮರ್ಶೆಗಳು',
    subheading:
      'ನಮ್ಮ ಎರಡೂ ಶೋರೂಮ್‌ಗಳ ನೇರ Google Maps ರೇಟಿಂಗ್‌ಗಳು ಮತ್ತು ಗ್ರಾಹಕರ ವಿಮರ್ಶೆಗಳನ್ನು ಇಲ್ಲಿ ವೀಕ್ಷಿಸಿ.',
    openProfile: 'Google ಬಿಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ತೆರೆಯಿರಿ',
    loadingText: 'Google Maps ನಿಂದ ನೇರ ವಿಮರ್ಶೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...',
    noReviewsText:
      'ಈ ಸ್ಥಳಕ್ಕೆ ವಿಮರ್ಶೆಗಳು ಲಭ್ಯವಿಲ್ಲ. ಎಲ್ಲಾ ಗ್ರಾಹಕರ ವಿಮರ್ಶೆಗಳನ್ನು ನೋಡಲು Google ಬಿಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ತೆರೆಯಿರಿ.',
    missingKeyText:
      'Google Maps API ಕೀ ಲಭ್ಯವಿಲ್ಲ. ನೇರ ರೇಟಿಂಗ್ ಮತ್ತು ವಿಮರ್ಶೆಗಳಿಗಾಗಿ ಕೆಳಗಿನ ಲಿಂಕ್‌ಗಳನ್ನು ಬಳಸಿ.',
    retryLabel: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  },
  hi: {
    kicker: 'वेरिफाइड Google Maps और Google Business प्रोफाइल',
    heading: 'बेंगलुरु और गुलबर्गा के ग्राहकों के Google रिव्यू',
    subheading:
      'हमारे दोनों स्टूडियो लोकेशन की लाइव Google Maps रेटिंग, पता और ग्राहकों की प्रतिक्रिया सीधे यहाँ देखें।',
    openProfile: 'Google बिज़नेस प्रोफाइल खोलें',
    loadingText: 'Google Maps से लाइव रिव्यू लोड हो रहे हैं...',
    noReviewsText:
      'इस लोकेशन के लिए अभी रिव्यू स्निपेट उपलब्ध नहीं हैं। सभी रिव्यू देखने के लिए Google बिज़नेस प्रोफाइल खोलें।',
    missingKeyText:
      'Google Maps API कुंजी उपलब्ध नहीं है। लाइव रेटिंग और रिव्यू देखने के लिए नीचे दिए प्रोफाइल लिंक खोलें।',
    retryLabel: 'दोबारा लोड करें',
  },
};

function renderStars(ratingValue: number) {
  const rounded = Math.round(ratingValue);
  return (
    <div
      className="inline-flex items-center gap-0.5 text-bronze"
      aria-label={`${ratingValue} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= rounded ? 'fill-bronze text-bronze' : 'text-charcoal/20'
          }`}
        />
      ))}
    </div>
  );
}

const MapCameraController: React.FC<{ center: { lat: number; lng: number } }> = ({
  center,
}) => {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    map.panTo({ lat: center.lat, lng: center.lng });
    map.setZoom(16);
  }, [map, center.lat, center.lng]);
  return null;
};

function checkQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  if (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('429') ||
    msg.includes('Quota')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    return true;
  }
  return false;
}

const GoogleLocationsHub: React.FC<{ language: LanguageCode }> = ({ language }) => {
  const t = SECTION_COPY[language];
  const placesLib = useMapsLibrary('places');

  const [selectedKey, setSelectedKey] = useState<StudioLocationKey>('bangalore');
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerInstance, setMarkerInstance] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const markerRefCallback = useCallback(
    (m: google.maps.marker.AdvancedMarkerElement | null) => {
      setMarkerInstance(m);
    },
    []
  );

  const [locationStates, setLocationStates] = useState<
    Record<StudioLocationKey, LocationFetchState>
  >({
    bangalore: { loading: true, error: null, data: null },
    gulbarga: { loading: true, error: null, data: null },
  });

  // Deduplicate Places API requests across StrictMode remounts & prevent auto-retry loops
  const fetchedKeyRef = useRef<Record<string, boolean>>({});
  const inFlightPromisesRef = useRef<Record<string, Promise<void> | undefined>>({});
  const [retrySeed, setRetrySeed] = useState(0);

  useEffect(() => {
    if (!placesLib) return;
    let cancelled = false;

    STUDIO_LOCATIONS.forEach((loc) => {
      const requestKey = `${loc.key}:${language}:${retrySeed}`;
      if (fetchedKeyRef.current[requestKey]) return;

      const runFetch = async () => {
        try {
          const response = await placesLib.Place.searchByText({
            textQuery: loc.searchQuery,
            fields: [
              'id',
              'displayName',
              'formattedAddress',
              'location',
              'rating',
              'userRatingCount',
              'reviews',
              'googleMapsURI',
              'regularOpeningHours',
            ],
            locationBias: loc.biasCenter,
            region: 'IN',
            maxResultCount: 3,
          });

          if (cancelled) return;
          fetchedKeyRef.current[requestKey] = true;

          const matched = response.places?.[0];
          if (!matched) {
            setLocationStates((prev) => ({
              ...prev,
              [loc.key]: {
                loading: false,
                error: null,
                data: null,
              },
            }));
            return;
          }

          const lat = matched.location ? matched.location.lat() : loc.biasCenter.lat;
          const lng = matched.location ? matched.location.lng() : loc.biasCenter.lng;

          const reviews: LiveReviewItem[] = (matched.reviews ?? []).map((rev) => ({
            rating: rev.rating,
            text: rev.text,
            relativePublishTimeDescription: rev.relativePublishTimeDescription,
            authorName: rev.authorAttribution?.displayName || 'Google Reviewer',
            authorUri: rev.authorAttribution?.uri,
            authorPhotoUri: rev.authorAttribution?.photoURI,
          }));

          setLocationStates((prev) => ({
            ...prev,
            [loc.key]: {
              loading: false,
              error: null,
              data: {
                id: matched.id,
                displayName: matched.displayName,
                formattedAddress: matched.formattedAddress,
                location: { lat, lng },
                rating: matched.rating,
                userRatingCount: matched.userRatingCount,
                googleMapsUri: matched.googleMapsURI,
                weekdayDescriptions:
                  matched.regularOpeningHours?.weekdayDescriptions ?? undefined,
                reviews,
              },
            },
          }));
        } catch (err) {
          fetchedKeyRef.current[requestKey] = true;
          checkQuotaError(err);
          if (cancelled) return;
          setLocationStates((prev) => ({
            ...prev,
            [loc.key]: {
              loading: false,
              error:
                err instanceof Error
                  ? err.message
                  : 'Unable to load Google Maps profile details.',
              data: null,
            },
          }));
        } finally {
          delete inFlightPromisesRef.current[requestKey];
        }
      };

      if (!inFlightPromisesRef.current[requestKey]) {
        setLocationStates((prev) => ({
          ...prev,
          [loc.key]: { ...prev[loc.key], loading: true, error: null },
        }));
        inFlightPromisesRef.current[requestKey] = runFetch();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [placesLib, language, retrySeed]);

  const activeProfile =
    STUDIO_LOCATIONS.find((l) => l.key === selectedKey) ?? STUDIO_LOCATIONS[0];
  const activeState = locationStates[selectedKey];
  const activeCenter = activeState.data?.location ?? activeProfile.biasCenter;

  return (
    <div className="space-y-8">
      {/* Dual Location Business Profile Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {STUDIO_LOCATIONS.map((loc) => {
          const st = locationStates[loc.key];
          const isSelected = selectedKey === loc.key;
          const profileUrl = st.data?.googleMapsUri || loc.shortMapsUrl;

          return (
            <div
              key={loc.key}
              className={`rounded-[3px] border p-5 transition-colors flex flex-col justify-between gap-4 ${
                isSelected
                  ? 'bg-charcoal text-white border-charcoal'
                  : 'bg-strip text-charcoal border-borderlight'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div
                      className={`text-[11px] font-semibold uppercase tracking-wider ${
                        isSelected ? 'text-bronze' : 'text-bronze-dark'
                      }`}
                    >
                      {loc.studioRole}
                    </div>
                    <h3 className="text-lg font-bold mt-0.5">
                      {st.data?.displayName || `Razvi Interior — ${loc.cityLabel}`}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedKey(loc.key);
                      setInfoOpen(true);
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#7D5A2E] text-white'
                        : 'bg-white border border-charcoal text-charcoal hover:bg-charcoal hover:text-white'
                    }`}
                  >
                    {isSelected ? 'Viewing Reviews' : 'View Reviews & Map'}
                  </button>
                </div>

                <p
                  className={`text-xs leading-relaxed ${
                    isSelected ? 'text-white/75' : 'text-charcoal/70'
                  }`}
                >
                  {st.data?.formattedAddress || loc.knownAddress}
                </p>

                {/* Live Google Rating Summary */}
                <div className="pt-1 flex flex-wrap items-center gap-3 text-xs">
                  {st.loading ? (
                    <span className={isSelected ? 'text-white/60' : 'text-charcoal/65'}>
                      Loading live Google Business rating...
                    </span>
                  ) : st.data?.rating ? (
                    <>
                      <span className="font-mono text-base font-bold tabular-nums">
                        {st.data.rating.toFixed(1)}
                      </span>
                      {renderStars(st.data.rating)}
                      {typeof st.data.userRatingCount === 'number' && (
                        <span
                          className={`font-mono tabular-nums ${
                            isSelected ? 'text-white/75' : 'text-charcoal/65'
                          }`}
                        >
                          ({st.data.userRatingCount} Google reviews)
                        </span>
                      )}
                    </>
                  ) : (
                    <span className={isSelected ? 'text-white/70' : 'text-charcoal/65'}>
                      Verified Google Business Location
                    </span>
                  )}
                </div>
              </div>

              <div
                className={`pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs ${
                  isSelected ? 'border-white/15' : 'border-borderlight'
                }`}
              >
                <a
                  href={profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.openProfile} — ${loc.cityLabel}`}
                  className={`inline-flex items-center gap-1.5 min-h-[36px] md:min-h-[32px] py-1.5 font-semibold underline underline-offset-2 ${
                    isSelected
                      ? 'text-bronze hover:text-white'
                      : 'text-bronze-dark hover:text-charcoal'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t.openProfile}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <span
                  className={`font-mono text-[11px] ${
                    isSelected ? 'text-white/55' : 'text-charcoal/65'
                  }`}
                >
                  Google Business Profile
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Map Left + Live Customer Reviews Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Live Interactive Google Map */}
        <div className="lg:col-span-5 flex flex-col border border-borderlight rounded-[3px] overflow-hidden bg-strip">
          <div className="h-[280px] sm:h-[360px] lg:h-[420px] w-full relative">
            <GoogleMap
              defaultCenter={activeCenter}
              defaultZoom={16}
              mapId="DEMO_MAP_ID"
              gestureHandling="cooperative"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="w-full h-full"
            >
              <MapCameraController center={activeCenter} />
              <AdvancedMarker
                ref={markerRefCallback}
                position={activeCenter}
                title={activeState.data?.displayName || activeProfile.cityLabel}
                onClick={() => setInfoOpen(true)}
              >
                <Pin background="#B58C52" borderColor="#1C1B19" glyphColor="#FFFFFF" />
              </AdvancedMarker>

              {infoOpen && markerInstance && (
                <InfoWindow anchor={markerInstance} onCloseClick={() => setInfoOpen(false)}>
                  <div className="p-1 max-w-[230px] text-charcoal space-y-1">
                    <div className="font-bold text-xs">
                      {activeState.data?.displayName ||
                        `Razvi Interior — ${activeProfile.cityLabel}`}
                    </div>
                    {activeState.data?.rating && (
                      <div className="text-[11px] font-mono text-bronze-dark font-semibold">
                        ★ {activeState.data.rating.toFixed(1)} (
                        {activeState.data.userRatingCount ?? 0} reviews)
                      </div>
                    )}
                    <div className="text-[11px] text-charcoal/75 leading-snug">
                      {activeState.data?.formattedAddress || activeProfile.knownAddress}
                    </div>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          </div>

          <div className="p-4 bg-white border-t border-borderlight space-y-2 text-xs">
            <div className="font-semibold text-charcoal flex items-center justify-between gap-2">
              <span>{activeProfile.cityLabel}</span>
              <a
                href={activeState.data?.googleMapsUri || activeProfile.shortMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-bronze-dark hover:text-charcoal underline underline-offset-2 inline-flex items-center gap-1 min-h-[36px] md:min-h-[32px] py-1.5"
              >
                <span>Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            {activeState.data?.weekdayDescriptions &&
              activeState.data.weekdayDescriptions.length > 0 && (
                <div className="flex items-start gap-1.5 text-[11px] text-charcoal/65">
                  <Clock className="w-3.5 h-3.5 text-bronze-dark shrink-0 mt-0.5" />
                  <span>{activeState.data.weekdayDescriptions[0]}</span>
                </div>
              )}
          </div>
        </div>

        {/* Live Google Reviews Feed for Selected Location */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 border border-borderlight rounded-[3px] p-5 sm:p-6 bg-white">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-borderlight">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                  Google Maps Client Reviews · {activeProfile.cityLabel}
                </div>
                <div className="text-base font-bold text-charcoal mt-0.5">
                  {activeState.data?.displayName || `Razvi Interior — ${activeProfile.cityLabel}`}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {activeState.error && (
                  <button
                    type="button"
                    onClick={() => {
                      fetchedKeyRef.current = {};
                      setRetrySeed((n) => n + 1);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-borderlight rounded-[2px] text-xs font-medium text-charcoal hover:border-bronze cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{t.retryLabel}</span>
                  </button>
                )}
                <a
                  href={activeState.data?.googleMapsUri || activeProfile.shortMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-charcoal hover:bg-bronze-dark text-white text-xs font-semibold rounded-[2px] transition-colors"
                >
                  <span>Write / Read All on Google</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {activeState.loading ? (
              <div className="space-y-3 py-4">
                <p className="text-xs text-charcoal/60">{t.loadingText}</p>
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-24 rounded-[2px] bg-strip animate-pulse border border-borderlight"
                  />
                ))}
              </div>
            ) : activeState.data && activeState.data.reviews.length > 0 ? (
              <div className="space-y-3.5 max-h-[420px] overflow-y-auto pr-1">
                {activeState.data.reviews.map((rev, idx) => (
                  <article
                    key={`${rev.authorName}-${idx}`}
                    className="p-4 bg-strip border border-borderlight rounded-[2px] space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {rev.authorPhotoUri ? (
                          <img
                            src={rev.authorPhotoUri}
                            alt={rev.authorName}
                            width={32}
                            height={32}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-8 h-8 rounded-full object-cover border border-borderlight shrink-0"
                          />
                        ) : (
                          <span className="w-8 h-8 rounded-full bg-white border border-borderlight flex items-center justify-center shrink-0">
                            <User className="w-4 h-4 text-bronze-dark" />
                          </span>
                        )}
                        <div className="min-w-0">
                          {rev.authorUri ? (
                            <a
                              href={rev.authorUri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs sm:text-sm font-bold text-charcoal hover:text-bronze-dark underline underline-offset-2 truncate block py-1 min-h-[28px]"
                            >
                              {rev.authorName}
                            </a>
                          ) : (
                            <span className="text-xs sm:text-sm font-bold text-charcoal truncate block">
                              {rev.authorName}
                            </span>
                          )}
                          {rev.relativePublishTimeDescription && (
                            <span className="text-[11px] text-charcoal/65">
                              {rev.relativePublishTimeDescription} · Google Maps Review
                            </span>
                          )}
                        </div>
                      </div>

                      {typeof rev.rating === 'number' && renderStars(rev.rating)}
                    </div>

                    {rev.text && (
                      <p className="text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                        “{rev.text}”
                      </p>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="p-5 bg-strip border border-borderlight rounded-[2px] space-y-3">
                <p className="text-xs sm:text-sm text-charcoal/75 leading-relaxed">
                  {activeState.error ? activeState.error : t.noReviewsText}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={activeProfile.shortMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px]"
                  >
                    <span>Open {activeProfile.cityLabel} on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-borderlight flex flex-wrap items-center justify-between gap-2 text-[11px] text-charcoal/65">
            <span>Powered by Google · Live Maps &amp; Places Business Data</span>
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-charcoal"
            >
              Google Maps Terms
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const GoogleReviewsSection: React.FC<GoogleReviewsSectionProps> = ({
  language,
}) => {
  const t = SECTION_COPY[language];
  const mapsApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';
  const sectionRef = useRef<HTMLElement | null>(null);
  const [shouldLoadMaps, setShouldLoadMaps] = useState(false);

  useEffect(() => {
    if (!mapsApiKey || shouldLoadMaps) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadMaps(true);
      return;
    }
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMaps(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mapsApiKey, shouldLoadMaps]);

  return (
    <section
      ref={sectionRef}
      id="google-reviews"
      className="bg-white border-t border-borderlight py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1.5">
            {t.kicker}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-2">
            {t.heading}
          </h2>
          <p className="text-sm text-charcoal/70 leading-relaxed">{t.subheading}</p>
        </div>

        {mapsApiKey ? (
          shouldLoadMaps ? (
            <APIProvider
              apiKey={mapsApiKey}
              language={language}
              region="IN"
              libraries={['places', 'marker']}
            >
              <GoogleLocationsHub language={language} />
            </APIProvider>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {STUDIO_LOCATIONS.map((loc) => (
                <div
                  key={loc.key}
                  className="bg-strip border border-borderlight rounded-[3px] p-5 space-y-3"
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                    {loc.studioRole}
                  </div>
                  <h3 className="text-lg font-bold text-charcoal">
                    Razvi Interior — {loc.cityLabel}
                  </h3>
                  <p className="text-xs text-charcoal/70 leading-relaxed">
                    {loc.knownAddress}
                  </p>
                  <a
                    href={loc.shortMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.openProfile} — ${loc.cityLabel}`}
                    className="inline-flex items-center gap-1.5 min-h-[40px] md:min-h-[36px] px-4 py-2 bg-charcoal hover:bg-bronze-dark text-white text-xs font-semibold rounded-[2px]"
                  >
                    <span>{t.openProfile}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-charcoal/75">{t.missingKeyText}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {STUDIO_LOCATIONS.map((loc) => (
                <div
                  key={loc.key}
                  className="bg-strip border border-borderlight rounded-[3px] p-5 space-y-3"
                >
                  <div className="text-xs font-semibold uppercase tracking-wider text-bronze-dark">
                    {loc.studioRole}
                  </div>
                  <h3 className="text-lg font-bold text-charcoal">
                    Razvi Interior — {loc.cityLabel}
                  </h3>
                  <p className="text-xs text-charcoal/70 leading-relaxed">
                    {loc.knownAddress}
                  </p>
                  <a
                    href={loc.shortMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.openProfile} — ${loc.cityLabel}`}
                    className="inline-flex items-center gap-1.5 min-h-[40px] md:min-h-[36px] px-4 py-2 bg-charcoal hover:bg-bronze-dark text-white text-xs font-semibold rounded-[2px]"
                  >
                    <span>{t.openProfile}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
