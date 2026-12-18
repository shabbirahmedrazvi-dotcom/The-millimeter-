import type { LanguageCode } from './catalogData';

export interface AppStrings {
  navDualHome: string;
  navRazviTurnkey: string;
  navMillimeterCnc: string;
  navProjectSamples: string;
  navGoogleReviews: string;
  nav2dPlanner: string;
  navVrTour: string;
  navShowroom: string;
  navStudioPortal: string;
  estimateBtn: string;
  heroVrBtn: string;
  openRazviBtn: string;
  openMillimeterBtn: string;
  razviEntryTitle: string;
  millimeterEntryTitle: string;
  caseKicker: string;
  caseHeading: string;
  caseSubheading: string;
  timelineKicker: string;
  timelineHeading: string;
  breakdownHeading: string;
  tradeTitle: string;
  tradeCta: string;
  plannerKicker: string;
  plannerHeading: string;
  plannerSubheading: string;
  bookSiteVisit: string;
  turnkeyKicker: string;
  turnkeyTitle: string;
  turnkeyCta: string;
  millimeterKicker: string;
  millimeterTitle: string;
  millimeterCta: string;
  vrHeaderTitle: string;
  vrBookTour: string;
  visitInPersonKicker: string;
  projectConsultationKicker: string;
  requestFactoryBoqBtn: string;
}

export const APP_STRINGS: Record<LanguageCode, AppStrings> = {
  en: {
    navDualHome: 'Dual Home',
    navRazviTurnkey: 'Razvi Turnkey',
    navMillimeterCnc: 'the Millimeter CNC',
    navProjectSamples: 'Project Samples',
    navGoogleReviews: 'Google Reviews',
    nav2dPlanner: '2D Planner',
    navVrTour: '360° VR Tour',
    navShowroom: 'Showroom',
    navStudioPortal: 'Studio Portal',
    estimateBtn: 'Estimate',
    heroVrBtn: '360° VR Showroom',
    openRazviBtn: 'Open Razvi Turnkey Page',
    openMillimeterBtn: 'Open Millimeter Cabinet Page',
    razviEntryTitle: 'Razvi Interior — End-to-End Turnkey Projects',
    millimeterEntryTitle: 'the Millimeter — Precision CNC Cabinet Service',
    caseKicker: 'Verified Residence Deliveries',
    caseHeading: 'Completed Homes Across Bangalore & Gulbarga',
    caseSubheading:
      'Every project is executed below ₹1,200/sq.ft indicative base with fixed BOQs finalized privately after laser site inspection.',
    timelineKicker: '45-Day Turnkey Track',
    timelineHeading: 'Interactive 45-Day Execution Timeline',
    breakdownHeading: 'Room-by-Room Indicative Cost & Quality Split',
    tradeTitle: 'Architects & Interior Contractors — B2B Cut-List & CNC OEM Desk',
    tradeCta: 'Submit Trade Cut-List',
    plannerKicker: 'Interactive 2D CAD Floorplan Studio',
    plannerHeading: '2D Room & Whole-House Modular Visualizer',
    plannerSubheading:
      'Upload your floor plan, calibrate wall scale, drag cabinets, preview in 3D, or export CNC Cut-List CSV & PDF BOQ.',
    bookSiteVisit: 'Book Site Visit',
    turnkeyKicker: 'End-to-End Turnkey Execution',
    turnkeyTitle: 'Complete Homes Designed, Built & Handed Over in 45 Days',
    turnkeyCta: 'Book Free Design & Site Audit',
    millimeterKicker: 'OEM & Retail Modular Cabinet Manufacturing',
    millimeterTitle: 'Precision CNC Cabinet Boxes, Shutters & Cut-to-Size Systems',
    millimeterCta: 'Configure Cabinet Order',
    vrHeaderTitle: 'Razvi Interior × the Millimeter — 360° VR Showroom',
    vrBookTour: 'Book Guided Showroom Visit',
    visitInPersonKicker: 'Visit Us In Person',
    projectConsultationKicker: 'Project Consultation',
    requestFactoryBoqBtn: 'Request Factory BOQ',
  },
  kn: {
    navDualHome: 'ಡ್ಯುಯಲ್ ಹೋಮ್',
    navRazviTurnkey: 'ರಜ್ವಿ ಟರ್ನ್‌ಕೀ',
    navMillimeterCnc: 'ದಿ ಮಿಲಿಮೀಟರ್ CNC',
    navProjectSamples: 'ಪ್ರಾಜೆಕ್ಟ್ ಸ್ಯಾಂಪಲ್',
    navGoogleReviews: 'Google ವಿಮರ್ಶೆಗಳು',
    nav2dPlanner: '2D ಪ್ಲಾನರ್',
    navVrTour: '360° VR ಟೂರ್',
    navShowroom: 'ಶೋರೂಮ್',
    navStudioPortal: 'ಸ್ಟುಡಿಯೋ ಪೋರ್ಟಲ್',
    estimateBtn: 'ಅಂದಾಜು',
    heroVrBtn: '360° VR ಶೋರೂಮ್',
    openRazviBtn: 'ರಜ್ವಿ ಟರ್ನ್‌ಕೀ ಪುಟ ತೆರೆಯಿರಿ',
    openMillimeterBtn: 'ಮಿಲಿಮೀಟರ್ ಕ್ಯಾಬಿನೆಟ್ ಪುಟ ತೆರೆಯಿರಿ',
    razviEntryTitle: 'ರಜ್ವಿ ಇಂಟೀರಿಯರ್ — ಸಂಪೂರ್ಣ ಟರ್ನ್‌ಕೀ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು',
    millimeterEntryTitle: 'ದಿ ಮಿಲಿಮೀಟರ್ — ನಿಖರ CNC ಕ್ಯಾಬಿನೆಟ್ ಸೇವೆ',
    caseKicker: 'ಪೂರ್ಣಗೊಂಡ ಮನೆ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು',
    caseHeading: 'ಬೆಂಗಳೂರು ಮತ್ತು ಗುಲ್ಬರ್ಗಾದಲ್ಲಿ ಪೂರ್ಣಗೊಂಡ ನಿವಾಸಗಳು',
    caseSubheading:
      '₹1,200/sq.ft ಒಳಗಿನ ಪ್ರಾರಂಭಿಕ ದರದೊಂದಿಗೆ ಸೈಟ್ ಭೇಟಿ ನಂತರ ಖಾಸಗಿಯಾಗಿ ಅಂತಿಮ ದರ ನಿಗದಿಪಡಿಸಲಾಗುತ್ತದೆ.',
    timelineKicker: '45 ದಿನಗಳ ಟರ್ನ್‌ಕೀ ವೇಳಾಪಟ್ಟಿ',
    timelineHeading: '45-ದಿನದ ಹಂತ ಹಂತದ ಅನುಷ್ಠಾನ ಟ್ರ್ಯಾಕರ್',
    breakdownHeading: 'ಕೋಣೆ-ವಾರು ಅಂದಾಜು ವೆಚ್ಚ ಮತ್ತು ಗುಣಮಟ್ಟ ವಿಭಜನೆ',
    tradeTitle: 'ಆರ್ಕಿಟೆಕ್ಟ್‌ಗಳು ಮತ್ತು ಕಂಟ್ರಾಕ್ಟರ್‌ಗಳಿಗೆ B2B CNC ಕಟ್-ಲಿಸ್ಟ್ ಡೆಸ್ಕ್',
    tradeCta: 'ಟ್ರೇಡ್ ಕಟ್-ಲಿಸ್ಟ್ ಕಳುಹಿಸಿ',
    plannerKicker: 'ಇಂಟರಾಕ್ಟಿವ್ 2D CAD ಫ್ಲೋರ್‌ಪ್ಲಾನ್ ಸ್ಟುಡಿಯೋ',
    plannerHeading: '2D ರೂಮ್ ಮತ್ತು ಸಂಪೂರ್ಣ ಮನೆ ಮಾಡ್ಯುಲರ್ ವಿಶುವಲೈಸರ್',
    plannerSubheading:
      'ಫ್ಲೋರ್ ಪ್ಲಾನ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಸ್ಕೇಲ್ ಹೊಂದಿಸಿ, ಕ್ಯಾಬಿನೆಟ್‌ಗಳನ್ನು ಇರಿಸಿ, 3D ಯಲ್ಲಿ ನೋಡಿ ಮತ್ತು CSV/PDF BOQ ಪಡೆಯಿರಿ.',
    bookSiteVisit: 'ಸೈಟ್ ಭೇಟಿ ಬುಕ್ ಮಾಡಿ',
    turnkeyKicker: 'ಸಂಪೂರ್ಣ ಟರ್ನ್‌ಕೀ ಅನುಷ್ಠಾನ',
    turnkeyTitle: '45 ದಿನಗಳಲ್ಲಿ ವಿನ್ಯಾಸ, ನಿರ್ಮಾಣ ಮತ್ತು ಸಂಪೂರ್ಣ ಮನೆ ಹಸ್ತಾಂತರ',
    turnkeyCta: 'ಉಚಿತ ಸೈಟ್ ಮಾಪನ ಬುಕ್ ಮಾಡಿ',
    millimeterKicker: 'OEM ಮತ್ತು ರೀಟೇಲ್ ಮಾಡ್ಯುಲರ್ ಕ್ಯಾಬಿನೆಟ್ ತಯಾರಿಕೆ',
    millimeterTitle: 'ನಿಖರ CNC ಕ್ಯಾಬಿನೆಟ್ ಬಾಕ್ಸ್‌ಗಳು, ಶಟರ್‌ಗಳು ಮತ್ತು ಕಟ್-ಟು-ಸೈಜ್ ಸಿಸ್ಟಮ್‌ಗಳು',
    millimeterCta: 'ಕ್ಯಾಬಿನೆಟ್ ಆರ್ಡರ್ ಕಾನ್ಫಿಗರ್ ಮಾಡಿ',
    vrHeaderTitle: 'ರಜ್ವಿ ಇಂಟೀರಿಯರ್ × ದಿ ಮಿಲಿಮೀಟರ್ — 360° VR ಶೋರೂಮ್',
    vrBookTour: 'ಶೋರೂಮ್ ಭೇಟಿ ಬುಕ್ ಮಾಡಿ',
    visitInPersonKicker: 'ನೇರವಾಗಿ ಭೇಟಿ ನೀಡಿ',
    projectConsultationKicker: 'ಪ್ರಾಜೆಕ್ಟ್ ಸಮಾಲೋಚನೆ',
    requestFactoryBoqBtn: 'ಫ್ಯಾಕ್ಟರಿ BOQ ವಿನಂತಿಸಿ',
  },
  hi: {
    navDualHome: 'डुअल होम',
    navRazviTurnkey: 'रज़वी टर्नकी',
    navMillimeterCnc: 'द मिलीमीटर CNC',
    navProjectSamples: 'प्रोजेक्ट सैंपल्स',
    navGoogleReviews: 'Google रिव्यू',
    nav2dPlanner: '2D प्लानर',
    navVrTour: '360° VR टूर',
    navShowroom: 'शोरूम',
    navStudioPortal: 'स्टूडियो पोर्टल',
    estimateBtn: 'एस्टीमेट',
    heroVrBtn: '360° VR शोरूम',
    openRazviBtn: 'रज़वी टर्नकी पेज खोलें',
    openMillimeterBtn: 'मिलीमीटर कैबिनेट पेज खोलें',
    razviEntryTitle: 'रज़वी इंटीरियर — एंड-टू-एंड टर्नकी प्रोजेक्ट्स',
    millimeterEntryTitle: 'द मिलीमीटर — प्रिसिजन CNC कैबिनेट सेवा',
    caseKicker: 'पूर्ण आवासीय प्रोजेक्ट्स',
    caseHeading: 'बेंगलुरु और गुलबर्गा में पूरे किए गए घर',
    caseSubheading:
      'सभी शुरुआती दरें ₹1,200/sq.ft से कम हैं; साइट विज़िट और चर्चा के बाद निजी तौर पर अंतिम मूल्य तय किया जाता है।',
    timelineKicker: '45-दिन टर्नकी शेड्यूल',
    timelineHeading: 'इंटरैक्टिव 45-दिन कार्य प्रगति टाइमलाइन',
    breakdownHeading: 'कमरे-वार अनुमानित लागत और गुणवत्ता तुलना',
    tradeTitle: 'आर्किटेक्ट्स और कॉन्ट्रैक्टर्स — B2B कट-लिस्ट और CNC डेस्क',
    tradeCta: 'ट्रेड कट-लिस्ट भेजें',
    plannerKicker: 'इंटरैक्टिव 2D CAD फ्लोरप्लान स्टूडियो',
    plannerHeading: '2D रूम और होल-हाउस मॉड्यूलर विज़ुअलाइज़र',
    plannerSubheading:
      'अपना फ्लोर प्लान अपलोड करें, स्केल कैलिब्रेट करें, कैबिनेट रखें, 3D में देखें और CSV / PDF BOQ डाउनलोड करें।',
    bookSiteVisit: 'साइट विज़िट बुक करें',
    turnkeyKicker: 'एंड-टू-एंड टर्नकी निष्पादन',
    turnkeyTitle: '45 दिनों में डिज़ाइन, निर्माण और संपूर्ण घर हैंडओवर',
    turnkeyCta: 'मुफ़्त डिज़ाइन और साइट ऑडिट बुक करें',
    millimeterKicker: 'OEM और रिटेल मॉड्यूलर कैबिनेट निर्माण',
    millimeterTitle: 'प्रिसिजन CNC कैबिनेट बॉक्स, शटर और कट-टू-साइज़ सिस्टम',
    millimeterCta: 'कैबिनेट ऑर्डर कॉन्फ़िगर करें',
    vrHeaderTitle: 'रज़वी इंटीरियर × द मिलीमीटर — 360° VR शोरूम',
    vrBookTour: 'गाइडेड शोरूम विज़िट बुक करें',
    visitInPersonKicker: 'स्टूडियो में मिलें',
    projectConsultationKicker: 'प्रोजेक्ट परामर्श',
    requestFactoryBoqBtn: 'फैक्ट्री BOQ प्राप्त करें',
  },
};
