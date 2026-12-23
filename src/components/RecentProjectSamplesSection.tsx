import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import type { LanguageCode } from '../data/catalogData';
import { buildWhatsAppQuoteUrl } from '../utils/boqGenerator';
import { ResponsiveImage } from './ResponsiveImage';

interface RecentProjectSamplesSectionProps {
  language: LanguageCode;
  onOpenCallbackModal: (presetSubject?: string) => void;
  onShowToast: (message: string) => void;
}

type SampleFilter = 'all' | 'videos' | 'photos' | 'Bangalore' | 'Gulbarga';

interface VideoChapter {
  timeSec: number;
  label: string;
  caption: string;
  image: string;
}

interface ProjectVideoSample {
  id: string;
  title: string;
  city: 'Bangalore' | 'Gulbarga';
  locality: string;
  durationLabel: string;
  durationSec: number;
  scopeSummary: string;
  poster: string;
  chapters: VideoChapter[];
}

interface ProjectPhotoSample {
  id: string;
  title: string;
  city: 'Bangalore' | 'Gulbarga';
  locality: string;
  roomType: string;
  completionNote: string;
  image: string;
  alt: string;
}

const PROJECT_VIDEOS: ProjectVideoSample[] = [
  {
    id: 'vid-hsr-turnkey',
    title: 'HSR Layout 3 BHK — Full Kitchen & Wardrobe Walkthrough',
    city: 'Bangalore',
    locality: 'HSR Layout, Bengaluru',
    durationLabel: '0:24',
    durationSec: 24,
    scopeSummary: 'IS 710 BWP Kitchen · Bronze Glass Walk-In · 43-Day Handover',
    poster: '/src/assets/images/project_hsr_kitchen_sample_1797573543367.jpg',
    chapters: [
      {
        timeSec: 0,
        label: '01 · Island Kitchen',
        caption: 'Cashmere matte acrylic shutters with smoked walnut tall pantry units',
        image: '/src/assets/images/project_hsr_kitchen_sample_1797573543367.jpg',
      },
      {
        timeSec: 6,
        label: '02 · Walk-In Suite',
        caption: 'Tinted bronze aluminum glass sliders with warm 3000K recessed shelf LEDs',
        image: '/src/assets/images/project_glass_wardrobe_sample_1797573543404.jpg',
      },
      {
        timeSec: 12,
        label: '03 · Dining Crockery',
        caption: 'Reeded fluted glass vitrine shutters & honed travertine counter',
        image: '/src/assets/images/project_crockery_foyer_sample_1797573544021.jpg',
      },
      {
        timeSec: 18,
        label: '04 · Marine Vanity',
        caption: 'Moisture-sealed IS 710 fluted Burma teak bathroom cabinet',
        image: '/src/assets/images/vanity_fluted_bath_1797566558374.jpg',
      },
    ],
  },
  {
    id: 'vid-kalaburagi-villa',
    title: 'Ring Road Duplex Villa — Living, TV Wall & Suite Tour',
    city: 'Gulbarga',
    locality: 'Ring Road, Kalaburagi',
    durationLabel: '0:20',
    durationSec: 20,
    scopeSummary: 'Fluted White Oak Living · Limestone Cladding · 45-Day Delivery',
    poster: '/src/assets/images/project_kalaburagi_villa_living_1797573543207.jpg',
    chapters: [
      {
        timeSec: 0,
        label: '01 · Double-Height Living',
        caption: 'Cantilevered fluted white oak TV console & cove ceiling millwork',
        image: '/src/assets/images/project_kalaburagi_villa_living_1797573543207.jpg',
      },
      {
        timeSec: 7,
        label: '02 · Master Dressing',
        caption: '18 mm HDHMR organizer drawers & Hettich soft-close hinges',
        image: '/src/assets/images/wardrobe_walkin_system_1797566558834.jpg',
      },
      {
        timeSec: 14,
        label: '03 · Foyer & Bar Console',
        caption: 'Warm taupe PU lacquer cabinetry with brushed bronze hardware',
        image: '/src/assets/images/project_crockery_foyer_sample_1797573544021.jpg',
      },
    ],
  },
  {
    id: 'vid-cnc-factory-reel',
    title: 'the Millimeter CNC Factory — 0.1 mm Cutting & PUR Edge Sealing',
    city: 'Bangalore',
    locality: 'CNC Production Floor, Bengaluru',
    durationLabel: '0:18',
    durationSec: 18,
    scopeSummary: '5-Axis CNC Nesting · 0.8 mm German PUR · Zero Site Dust',
    poster: '/src/assets/images/cnc_modular_factory_1797566557566.jpg',
    chapters: [
      {
        timeSec: 0,
        label: '01 · CNC Board Nesting',
        caption: 'Calibrated IS 710 & HDHMR boards machined to ±0.1 mm tolerance',
        image: '/src/assets/images/cnc_modular_factory_1797566557566.jpg',
      },
      {
        timeSec: 6,
        label: '02 · Monolith Island QC',
        caption: 'Pre-fitted Blum Legrabox drawers dry-checked before site dispatch',
        image: '/src/assets/images/hero_modular_kitchen_1797566557472.jpg',
      },
      {
        timeSec: 12,
        label: '03 · Living Media Finish',
        caption: '45-degree mitered charcoal PU joints installed cleanly on site',
        image: '/src/assets/images/living_tv_console_1797566557790.jpg',
      },
    ],
  },
];

const PROJECT_PHOTOS: ProjectPhotoSample[] = [
  {
    id: 'photo-hsr-kitchen',
    title: 'Monolith Travertine & Walnut Island Kitchen',
    city: 'Bangalore',
    locality: 'HSR Layout, Bengaluru',
    roomType: 'Modular Kitchen',
    completionNote: 'IS 710 BWP · 42 Days · Below ₹1,200/sq.ft',
    image: '/src/assets/images/project_hsr_kitchen_sample_1797573543367.jpg',
    alt: 'Completed modular island kitchen in HSR Layout Bengaluru with walnut pantry units',
  },
  {
    id: 'photo-kalaburagi-living',
    title: 'Fluted White Oak Living & Cove Ceiling Suite',
    city: 'Gulbarga',
    locality: 'Ring Road, Kalaburagi',
    roomType: 'Living & Media',
    completionNote: 'Full Turnkey · 45 Days · Custom Millwork',
    image: '/src/assets/images/project_kalaburagi_villa_living_1797573543207.jpg',
    alt: 'Completed duplex living room in Kalaburagi with fluted white oak TV wall',
  },
  {
    id: 'photo-glass-wardrobe',
    title: 'Bronze Smoked Glass Master Walk-In Closet',
    city: 'Bangalore',
    locality: 'Indiranagar, Bengaluru',
    roomType: 'Wardrobes',
    completionNote: '18 mm HDHMR Pro · 3000K Sensor Strip LED',
    image: '/src/assets/images/project_glass_wardrobe_sample_1797573543404.jpg',
    alt: 'Walk-in glass wardrobe with warm strip lighting and walnut drawers',
  },
  {
    id: 'photo-crockery-foyer',
    title: 'Reeded Glass Crockery & Foyer Sideboard',
    city: 'Gulbarga',
    locality: 'Sedam Road, Kalaburagi',
    roomType: 'Dining & Foyer',
    completionNote: 'Matte Taupe PU · Brushed Bronze Hardware',
    image: '/src/assets/images/project_crockery_foyer_sample_1797573544021.jpg',
    alt: 'Dining crockery unit with fluted glass doors and matte taupe finish',
  },
  {
    id: 'photo-vanity-marine',
    title: 'Waterproof Fluted Teak Floating Bath Vanity',
    city: 'Bangalore',
    locality: 'Whitefield, Bengaluru',
    roomType: 'Bath Vanity',
    completionNote: 'IS 710 Marine Ply · Dual Moisture Seal',
    image: '/src/assets/images/vanity_fluted_bath_1797566558374.jpg',
    alt: 'Fluted Burma teak floating bathroom vanity in Whitefield Bengaluru',
  },
  {
    id: 'photo-cnc-floor',
    title: '5-Axis CNC Panel Nesting & PUR Sealing Line',
    city: 'Bangalore',
    locality: 'CNC Production Floor, Bengaluru',
    roomType: 'Factory Line',
    completionNote: 'the Millimeter · ±0.1 mm Accuracy',
    image: '/src/assets/images/cnc_modular_factory_1797566557566.jpg',
    alt: 'the Millimeter automated CNC wood cutting and edge-banding factory line',
  },
];

const COPY_TEXT: Record<
  LanguageCode,
  {
    kicker: string;
    heading: string;
    subheading: string;
    uploadBtn: string;
    allTab: string;
    videosTab: string;
    photosTab: string;
    blrTab: string;
    glbTab: string;
    watchVideo: string;
    viewPhoto: string;
    videosHeading: string;
    photosHeading: string;
  }
> = {
  en: {
    kicker: 'Recent Handover Showcase · Videos & Photos',
    heading: 'Recent Project Samples (Videos & Completed Photos)',
    subheading:
      'Watch real handover walkthroughs and browse finished kitchens, wardrobes, and living rooms delivered across Bengaluru and Gulbarga.',
    uploadBtn: 'Preview Local Video / Photo',
    allTab: 'All Samples',
    videosTab: 'Walkthrough Videos (3)',
    photosTab: 'Completed Photos (6)',
    blrTab: 'Bangalore',
    glbTab: 'Gulbarga',
    watchVideo: 'Play Video Reel',
    viewPhoto: 'Open Full Photo',
    videosHeading: 'Site & Factory Walkthrough Videos',
    photosHeading: 'Recent Completed Project Photos',
  },
  kn: {
    kicker: 'ಇತ್ತೀಚಿನ ಪ್ರಾಜೆಕ್ಟ್ ಸ್ಯಾಂಪಲ್‌ಗಳು · ವಿಡಿಯೋ & ಫೋಟೋ',
    heading: 'ಇತ್ತೀಚಿನ ಪ್ರಾಜೆಕ್ಟ್ ಸ್ಯಾಂಪಲ್‌ಗಳು (ವಿಡಿಯೋ ಮತ್ತು ಫೋಟೋಗಳು)',
    subheading:
      'ಬೆಂಗಳೂರು ಮತ್ತು ಗುಲ್ಬರ್ಗಾದಲ್ಲಿ ಪೂರ್ಣಗೊಂಡ ಕಿಚನ್, ವಾರ್ಡ್‌ರೋಬ್ ಮತ್ತು ಲಿವಿಂಗ್ ರೂಮ್ ವಾಕ್‌ಥ್ರೂ ವಿಡಿಯೋಗಳು ಮತ್ತು ಫೋಟೋಗಳನ್ನು ವೀಕ್ಷಿಸಿ.',
    uploadBtn: 'ಸ್ಥಳೀಯ ವಿಡಿಯೋ / ಫೋಟೋ ನೋಡಿ',
    allTab: 'ಎಲ್ಲಾ ಸ್ಯಾಂಪಲ್‌ಗಳು',
    videosTab: 'ವಾಕ್‌ಥ್ರೂ ವಿಡಿಯೋ (3)',
    photosTab: 'ಪೂರ್ಣಗೊಂಡ ಫೋಟೋ (6)',
    blrTab: 'ಬೆಂಗಳೂರು',
    glbTab: 'ಗುಲ್ಬರ್ಗಾ',
    watchVideo: 'ವಿಡಿಯೋ ಪ್ಲೇ ಮಾಡಿ',
    viewPhoto: 'ಪೂರ್ಣ ಫೋಟೋ ನೋಡಿ',
    videosHeading: 'ಸೈಟ್ ಮತ್ತು ಫ್ಯಾಕ್ಟರಿ ವಾಕ್‌ಥ್ರೂ ವಿಡಿಯೋಗಳು',
    photosHeading: 'ಪೂರ್ಣಗೊಂಡ ಮನೆಗಳ ಫೋಟೋಗಳು',
  },
  hi: {
    kicker: 'नए प्रोजेक्ट सैंपल्स · वीडियो और फोटो',
    heading: 'हाल के प्रोजेक्ट सैंपल्स (वीडियो और पूरी हुई तस्वीरें)',
    subheading:
      'बेंगलुरु और गुलबर्गा में पूरे किए गए किचन, वॉर्डरोब और लिविंग रूम के वॉकथ्रू वीडियो और असली तस्वीरें देखें।',
    uploadBtn: 'अपना वीडियो / फोटो प्रीव्यू करें',
    allTab: 'सभी सैंपल्स',
    videosTab: 'वॉकथ्रू वीडियो (3)',
    photosTab: 'प्रोजेक्ट फोटो (6)',
    blrTab: 'बेंगलुरु',
    glbTab: 'गुलबर्गा',
    watchVideo: 'वीडियो चलाएं',
    viewPhoto: 'फुल फोटो देखें',
    videosHeading: 'साइट और फैक्ट्री वॉकथ्रू वीडियो',
    photosHeading: 'तैयार प्रोजेक्ट की तस्वीरें',
  },
};

function formatSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
}

export const RecentProjectSamplesSection: React.FC<RecentProjectSamplesSectionProps> = ({
  language,
  onOpenCallbackModal,
  onShowToast,
}) => {
  const t = COPY_TEXT[language];
  const [filter, setFilter] = useState<SampleFilter>('all');
  const [activeVideo, setActiveVideo] = useState<ProjectVideoSample | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [localMedia, setLocalMedia] = useState<{
    name: string;
    url: string;
    isVideo: boolean;
  } | null>(null);
  const localMediaUrlRef = useRef<string | null>(null);
  const mediaInputRef = useRef<HTMLInputElement | null>(null);

  // Interactive Canvas Video Player state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImgsRef = useRef<Record<string, HTMLImageElement>>({});
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    return () => {
      if (localMediaUrlRef.current) {
        URL.revokeObjectURL(localMediaUrlRef.current);
      }
    };
  }, []);

  const filteredVideos = useMemo(() => {
    if (filter === 'photos') return [];
    if (filter === 'Bangalore' || filter === 'Gulbarga') {
      return PROJECT_VIDEOS.filter((v) => v.city === filter);
    }
    return PROJECT_VIDEOS;
  }, [filter]);

  const filteredPhotos = useMemo(() => {
    if (filter === 'videos') return [];
    if (filter === 'Bangalore' || filter === 'Gulbarga') {
      return PROJECT_PHOTOS.filter((p) => p.city === filter);
    }
    return PROJECT_PHOTOS;
  }, [filter]);

  // Preload chapter images when a video reel is opened
  useEffect(() => {
    if (!activeVideo) return;
    setIsPlaying(true);
    setElapsedSec(0);
    activeVideo.chapters.forEach((ch) => {
      if (!loadedImgsRef.current[ch.image]) {
        const img = new Image();
        img.src = ch.image;
        loadedImgsRef.current[ch.image] = img;
      }
    });
  }, [activeVideo]);

  // Playback timer
  useEffect(() => {
    if (!activeVideo || !isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      setElapsedSec((prev) => {
        const next = prev + dt;
        return next >= activeVideo.durationSec ? 0 : next;
      });
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeVideo, isPlaying]);

  // Draw current architectural video frame onto canvas (smooth Ken Burns + crossfade + captions)
  useEffect(() => {
    if (!activeVideo || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = '#181715';
    ctx.fillRect(0, 0, w, h);

    const chapters = activeVideo.chapters;
    let idx = 0;
    for (let i = 0; i < chapters.length; i++) {
      if (elapsedSec >= chapters[i].timeSec) idx = i;
    }
    const curr = chapters[idx];
    const nextStart =
      idx + 1 < chapters.length ? chapters[idx + 1].timeSec : activeVideo.durationSec;
    const segDur = Math.max(1, nextStart - curr.timeSec);
    const localProgress = Math.min(1, Math.max(0, (elapsedSec - curr.timeSec) / segDur));

    const drawCovered = (img: HTMLImageElement | undefined, alpha: number, zoomBoost: number, panX: number) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = w / h;
      let baseW = w;
      let baseH = h;
      if (imgAspect > canvasAspect) {
        baseH = h;
        baseW = h * imgAspect;
      } else {
        baseW = w;
        baseH = w / imgAspect;
      }
      const scale = 1.04 + zoomBoost * 0.08;
      const drawW = baseW * scale;
      const drawH = baseH * scale;
      const dx = (w - drawW) / 2 + panX * 18;
      const dy = (h - drawH) / 2;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      ctx.restore();
    };

    const currImg = loadedImgsRef.current[curr.image];
    drawCovered(currImg, 1, localProgress, Math.sin(localProgress * Math.PI) * (idx % 2 === 0 ? 1 : -1));

    // Smooth crossfade to next chapter in the last 0.8s
    if (idx + 1 < chapters.length && nextStart - elapsedSec < 0.8) {
      const fadeAlpha = 1 - (nextStart - elapsedSec) / 0.8;
      const nextImg = loadedImgsRef.current[chapters[idx + 1].image];
      drawCovered(nextImg, Math.min(1, Math.max(0, fadeAlpha)), 0, 0);
    }

    // Bottom measured contrast scrim for crisp subtitle legibility
    const grad = ctx.createLinearGradient(0, h - 140, 0, h);
    grad.addColorStop(0, 'rgba(24, 23, 21, 0)');
    grad.addColorStop(0.55, 'rgba(24, 23, 21, 0.72)');
    grad.addColorStop(1, 'rgba(24, 23, 21, 0.94)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, h - 140, w, 140);

    // Editorial title & caption
    ctx.fillStyle = '#B58C52';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText(curr.label, 28, h - 56);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(curr.caption, 28, h - 26);
  }, [activeVideo, elapsedSec]);

  // Keyboard Escape handler for modals
  useEffect(() => {
    if (!activeVideo && activePhotoIndex === null && !localMedia) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
        setActivePhotoIndex(null);
        setLocalMedia(null);
      } else if (activePhotoIndex !== null && filteredPhotos.length > 0) {
        if (e.key === 'ArrowRight') {
          setActivePhotoIndex((prev) =>
            prev === null ? 0 : (prev + 1) % filteredPhotos.length
          );
        } else if (e.key === 'ArrowLeft') {
          setActivePhotoIndex((prev) =>
            prev === null ? 0 : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeVideo, activePhotoIndex, localMedia, filteredPhotos.length]);

  const handleUploadLocalSample = (file: File) => {
    const isVideo =
      file.type.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name);
    const isImage =
      file.type.startsWith('image/') || /\.(png|jpe?g|webp|gif)$/i.test(file.name);
    if (!isVideo && !isImage) {
      onShowToast('Please choose a video (MP4, WebM, MOV) or photo (JPG, PNG, WebP).');
      return;
    }
    if (localMediaUrlRef.current) {
      URL.revokeObjectURL(localMediaUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    localMediaUrlRef.current = url;
    setLocalMedia({ name: file.name, url, isVideo });
  };

  const activePhoto =
    activePhotoIndex !== null && filteredPhotos[activePhotoIndex]
      ? filteredPhotos[activePhotoIndex]
      : null;

  return (
    <section
      id="project-samples"
      className="bg-strip border-t border-borderlight py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1.5">
              {t.kicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-2">
              {t.heading}
            </h2>
            <p className="text-sm text-charcoal/70 leading-relaxed">{t.subheading}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={mediaInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime,image/*"
              aria-label="Upload project video or photo sample"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleUploadLocalSample(file);
                e.target.value = '';
              }}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => mediaInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-charcoal text-charcoal hover:bg-charcoal hover:text-white text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{t.uploadBtn}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {(
            [
              { id: 'all', label: t.allTab },
              { id: 'videos', label: t.videosTab },
              { id: 'photos', label: t.photosTab },
              { id: 'Bangalore', label: t.blrTab },
              { id: 'Gulbarga', label: t.glbTab },
            ] as { id: SampleFilter; label: string }[]
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-charcoal text-white'
                    : 'bg-white text-charcoal/80 border border-borderlight hover:border-bronze hover:text-charcoal'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Videos Grid */}
        {filteredVideos.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-charcoal">
              <Film className="w-4 h-4 text-bronze-dark" />
              <h3>{t.videosHeading}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((vid) => (
                <article
                  key={vid.id}
                  className="bg-white border border-borderlight rounded-[3px] overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className="relative w-full aspect-video bg-charcoal overflow-hidden block text-left cursor-pointer"
                    >
                      <ResponsiveImage
                        src={vid.poster}
                        alt={vid.title}
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                      {/* Centered Play Control */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-white/95 text-charcoal group-hover:bg-[#7D5A2E] group-hover:text-white flex items-center justify-center shadow-lg transition-colors">
                          <Play className="w-5 h-5 ml-0.5 fill-current" />
                        </span>
                      </div>

                      <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[11px] font-mono text-white">
                        <span>{vid.locality}</span>
                        <span className="tabular-nums text-bronze font-semibold">
                          HD Reel · {vid.durationLabel}
                        </span>
                      </div>
                    </button>

                    <div className="p-4 space-y-1.5">
                      <h4 className="text-sm sm:text-base font-bold text-charcoal leading-snug">
                        {vid.title}
                      </h4>
                      <p className="text-xs text-charcoal/65">{vid.scopeSummary}</p>
                    </div>
                  </div>

                  <div className="px-4 py-1 border-t border-borderlight bg-strip/60 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[32px] py-1.5 text-xs font-semibold text-bronze-dark hover:text-charcoal cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{t.watchVideo}</span>
                    </button>
                    <a
                      href={buildWhatsAppQuoteUrl({
                        scope: vid.title,
                        details: `Interested in project video sample: ${vid.locality}`,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 min-h-[40px] sm:min-h-[32px] py-1.5 text-xs font-semibold text-[#1F6E43] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Photos Grid */}
        {filteredPhotos.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-charcoal">
              <Camera className="w-4 h-4 text-bronze-dark" />
              <h3>{t.photosHeading}</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhotos.map((photo, idx) => (
                <article
                  key={photo.id}
                  className="bg-white border border-borderlight rounded-[3px] overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className="relative w-full aspect-[4/3] bg-charcoal overflow-hidden block cursor-pointer"
                    >
                      <ResponsiveImage
                        src={photo.image}
                        alt={photo.alt}
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 py-2.5 flex items-center justify-between text-[11px] font-mono text-white">
                        <span>{photo.locality}</span>
                        <span className="text-bronze">{photo.roomType}</span>
                      </div>
                    </button>

                    <div className="p-4 space-y-1.5">
                      <h4 className="text-sm sm:text-base font-bold text-charcoal leading-snug">
                        {photo.title}
                      </h4>
                      <p className="text-xs text-charcoal/65 font-mono">
                        {photo.completionNote}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-1 border-t border-borderlight bg-strip/60 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className="inline-flex items-center min-h-[40px] sm:min-h-[32px] py-1.5 text-xs font-semibold text-charcoal hover:text-bronze-dark cursor-pointer"
                    >
                      {t.viewPhoto} →
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCallbackModal(`Similar Finish Request — ${photo.title}`)
                      }
                      className="inline-flex items-center min-h-[40px] sm:min-h-[32px] py-1.5 text-xs font-medium text-bronze-dark hover:text-charcoal cursor-pointer"
                    >
                      Book Free Quote
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Video Reel Theater Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <div className="bg-[#181715] text-white w-full max-w-4xl rounded-[4px] overflow-hidden border border-white/15 shadow-2xl flex flex-col max-h-[92dvh]">
            <div className="px-4 sm:px-5 py-3.5 border-b border-white/12 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-bronze truncate">
                  {activeVideo.locality} · {activeVideo.scopeSummary}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-white truncate">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="p-2 text-white/75 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black aspect-video w-full overflow-hidden">
              <canvas
                ref={canvasRef}
                width={1280}
                height={720}
                className="w-full h-full object-contain block"
              />
            </div>

            {/* Scrubber & Chapter Controls */}
            <div className="p-4 sm:p-5 bg-[#201E1B] space-y-4 overflow-y-auto">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="px-3 py-1.5 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setElapsedSec(0);
                    setIsPlaying(true);
                  }}
                  aria-label="Restart video"
                  className="p-1.5 text-white/75 hover:text-white cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <input
                  type="range"
                  min={0}
                  max={activeVideo.durationSec}
                  step={0.1}
                  value={elapsedSec}
                  onChange={(e) => setElapsedSec(Number(e.target.value))}
                  aria-label="Seek video timeline"
                  className="flex-1 accent-[#B58C52] cursor-pointer"
                />

                <span className="font-mono text-xs text-white/80 tabular-nums shrink-0">
                  {formatSec(elapsedSec)} / {activeVideo.durationLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeVideo.chapters.map((ch, idx) => {
                  const nextTime =
                    idx + 1 < activeVideo.chapters.length
                      ? activeVideo.chapters[idx + 1].timeSec
                      : activeVideo.durationSec;
                  const isCurr = elapsedSec >= ch.timeSec && elapsedSec < nextTime;
                  return (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={() => setElapsedSec(ch.timeSec)}
                      className={`px-3 py-1.5 text-xs rounded-[2px] border transition-colors cursor-pointer ${
                        isCurr
                          ? 'bg-white text-charcoal border-white font-semibold'
                          : 'bg-white/5 text-white/80 border-white/15 hover:border-bronze'
                      }`}
                    >
                      {ch.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-white/70">
                  Final project pricing is discussed privately after laser measurement.
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={buildWhatsAppQuoteUrl({
                      scope: activeVideo.title,
                      details: `Requesting similar finish quote for ${activeVideo.locality}`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1F6E43] hover:bg-[#185735] text-white text-xs font-semibold rounded-[2px]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Discuss on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeVideo.title;
                      setActiveVideo(null);
                      onOpenCallbackModal(`Book Similar Project — ${title}`);
                    }}
                    className="px-4 py-2 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
                  >
                    Book Free Site Visit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Completed Project Photo Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div className="bg-white w-full max-w-4xl rounded-[4px] overflow-hidden border border-borderlight shadow-2xl flex flex-col max-h-[92dvh]">
            <div className="px-4 sm:px-5 py-3.5 border-b border-borderlight flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-bronze-dark truncate">
                  {activePhoto.locality} · {activePhoto.roomType} · {activePhoto.completionNote}
                </div>
                <h3 className="text-sm sm:text-base font-bold text-charcoal truncate">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePhotoIndex(null)}
                aria-label="Close photo lightbox"
                className="p-2 text-charcoal/70 hover:text-charcoal cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-charcoal aspect-[16/10] w-full overflow-hidden">
              <ResponsiveImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                sizes="(max-width: 1023px) 100vw, 1024px"
                priority
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
                      )
                    }
                    aria-label="Previous project photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-charcoal hover:bg-[#7D5A2E] hover:text-white flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % filteredPhotos.length
                      )
                    }
                    aria-label="Next project photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-charcoal hover:bg-[#7D5A2E] hover:text-white flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-4 sm:px-5 py-3.5 bg-strip border-t border-borderlight flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-charcoal/65 tabular-nums">
                Photo {(activePhotoIndex ?? 0) + 1} of {filteredPhotos.length}
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={buildWhatsAppQuoteUrl({
                    scope: activePhoto.title,
                    details: `Requesting similar ${activePhoto.roomType} sample (${activePhoto.locality})`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1F6E43] hover:bg-[#185735] text-white text-xs font-semibold rounded-[2px]"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Share via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const title = activePhoto.title;
                    setActivePhotoIndex(null);
                    onOpenCallbackModal(`Similar Sample Quote — ${title}`);
                  }}
                  className="px-4 py-2 bg-charcoal hover:bg-bronze-dark text-white text-xs font-semibold rounded-[2px] cursor-pointer"
                >
                  Request Free Estimate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* User Uploaded Local Video / Image Preview Modal */}
      {localMedia && (
        <div
          className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={localMedia.name}
        >
          <div className="bg-[#181715] text-white w-full max-w-3xl rounded-[4px] overflow-hidden border border-white/15 shadow-2xl">
            <div className="px-4 py-3 border-b border-white/12 flex items-center justify-between gap-3">
              <span className="text-sm font-semibold truncate">{localMedia.name}</span>
              <button
                type="button"
                onClick={() => setLocalMedia(null)}
                aria-label="Close local media preview"
                className="p-1.5 text-white/75 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black aspect-video w-full flex items-center justify-center">
              {localMedia.isVideo ? (
                <video
                  src={localMedia.url}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : (
                <img
                  src={localMedia.url}
                  alt={localMedia.name}
                  className="w-full h-full object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
