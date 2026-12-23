import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Compass, ShieldCheck } from 'lucide-react';
import type { LanguageCode } from '../data/catalogData';
import { APP_STRINGS } from '../data/i18n';
import { ResponsiveImage } from './ResponsiveImage';

interface CaseStudiesAndProofProps {
  language: LanguageCode;
  onOpenCallbackModal: (subject: string) => void;
  onLaunchVrZone: (zone: 'kitchen' | 'wardrobe') => void;
}

const CASE_STUDIES = [
  {
    id: 'blr-whitefield',
    city: 'Bengaluru · Whitefield',
    title: '3 BHK Monolith Residence — Turnkey + CNC Millwork',
    area: '1,620 sq.ft',
    handover: '43 Days Actual',
    rate: '₹1,140 / sq.ft avg',
    image: '/src/assets/images/hero_modular_kitchen_1797566557472.jpg',
    vrZone: 'kitchen' as const,
    quote:
      'Laser audit on Day 3, flat-pack IS 710 cabinets landed on Day 32, and deep-clean handover cleared 2 days ahead of schedule.',
    client: 'Rohan & Meera Kulkarni',
  },
  {
    id: 'glb-sedam',
    city: 'Gulbarga · Sedam Road',
    title: 'Duplex Walk-In Wardrobe & Dressing Villa',
    area: '2,280 sq.ft',
    handover: '45 Days Actual',
    rate: '₹1,110 / sq.ft avg',
    image: '/src/assets/images/wardrobe_walkin_system_1797566558834.jpg',
    vrZone: 'wardrobe' as const,
    quote:
      'Smoked bronze aluminum wardrobe doors and recessed 3000K motion lighting arrived factory-bored with zero site carpentry mess.',
    client: 'Dr. Imran & Farah Siddiqui',
  },
  {
    id: 'blr-indiranagar',
    city: 'Bengaluru · Indiranagar',
    title: 'Fluted Oak Media & Marine Bath Suite',
    area: '1,340 sq.ft',
    handover: '39 Days Actual',
    rate: '₹1,160 / sq.ft avg',
    image: '/src/assets/images/vanity_fluted_bath_1797566558374.jpg',
    vrZone: 'kitchen' as const,
    quote:
      'Final quotation was discussed privately after laser inspection with full transparency on Blum hardware serials and PUR edge bands.',
    client: 'Ananya & Karthik Hegde',
  },
];

const MILESTONES = [
  {
    phase: 'Days 1–10',
    title: 'Laser Site Audit & 3D VR Sign-Off',
    razvi: 'Civil/MEP GFC drawings, false ceiling levels & plumbing points locked.',
    millimeter: '±0.1 mm room envelope digitized into CNC parametric cut-lists.',
  },
  {
    phase: 'Days 11–24',
    title: 'Civil, False Ceiling & CNC Nesting',
    razvi: 'Site electrical wiring, gypsum coves, and wall prep finish concurrently.',
    millimeter: 'IS 710 BWP & HDHMR boards cut, 0.8 mm PUR sealed, and 35 mm cup-bored.',
  },
  {
    phase: 'Days 25–36',
    title: 'Stone Cladding & Factory QC Dispatch',
    razvi: 'Travertine, quartz counters, and primer coats completed on site.',
    millimeter: 'Barcoded flat-pack pallets checked under optical inspection.',
  },
  {
    phase: 'Days 37–45',
    title: 'Zero-Dust Assembly & 120-Point Handover',
    razvi: 'Soft-furnishing placement, final lighting focus & deep clean.',
    millimeter: 'Blum/Hettich soft-close alignment & 10-year warranty activation.',
  },
];

const ROOM_BREAKDOWN = [
  { room: 'Modular Kitchen (IS 710 BWP)', share: 28, rate: '₹1,040–₹1,180 / sf' },
  { room: 'Master & Guest Wardrobes', share: 32, rate: '₹990–₹1,150 / sf' },
  { room: 'Living Media & Fluted Walls', share: 16, rate: '₹950–₹1,100 / sf' },
  { room: 'False Ceiling, Lighting & MEP', share: 14, rate: 'Turnkey Scope' },
  { room: 'Marine Vanities & Finishing', share: 10, rate: '₹1,100–₹1,190 / sf' },
];

export const CaseStudiesAndProof: React.FC<CaseStudiesAndProofProps> = ({
  language,
  onOpenCallbackModal,
  onLaunchVrZone,
}) => {
  const s = APP_STRINGS[language];
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(0);
  const currentMilestone = MILESTONES[activeMilestoneIdx];

  return (
    <section
      id="case-studies"
      className="bg-white border-t border-borderlight py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Completed Residences */}
        <div>
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1.5">
              {s.caseKicker}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal mb-2">
              {s.caseHeading}
            </h2>
            <p className="text-sm text-charcoal/70">{s.caseSubheading}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.id}
                className="border border-borderlight bg-strip rounded-[3px] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] bg-charcoal overflow-hidden relative">
                    <ResponsiveImage
                      src={cs.image}
                      alt={cs.title}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent px-4 py-2.5 flex items-center justify-between text-[11px] text-white font-mono">
                      <span>{cs.city}</span>
                      <span className="text-bronze">{cs.handover}</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-charcoal/65">
                      <span>{cs.area}</span>
                      <span className="font-semibold text-bronze-dark">{cs.rate}</span>
                    </div>
                    <h3 className="text-base font-bold text-charcoal leading-snug">
                      {cs.title}
                    </h3>
                    <p className="text-xs text-charcoal/75 leading-relaxed italic">
                      “{cs.quote}”
                    </p>
                    <div className="text-[11px] font-semibold text-charcoal/65">
                      — {cs.client}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-1 border-t border-borderlight bg-white flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onLaunchVrZone(cs.vrZone)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-[32px] py-1.5 text-xs font-semibold text-bronze-dark hover:text-charcoal cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Inspect in 3D VR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCallbackModal(`Case Study Inquiry — ${cs.title}`)}
                    className="inline-flex items-center min-h-[40px] sm:min-h-[32px] py-1.5 text-xs font-medium text-charcoal hover:text-bronze cursor-pointer"
                  >
                    Book Similar Audit →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Interactive 45-Day Timeline + Room Cost Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 border border-borderlight rounded-[3px] p-6 bg-strip flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-bronze-dark mb-1">
                {s.timelineKicker}
              </p>
              <h3 className="text-xl font-bold text-charcoal mb-4">{s.timelineHeading}</h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
                {MILESTONES.map((m, idx) => (
                  <button
                    key={m.phase}
                    type="button"
                    onClick={() => setActiveMilestoneIdx(idx)}
                    className={`px-3 py-2 text-left rounded-[2px] border transition-colors cursor-pointer ${
                      activeMilestoneIdx === idx
                        ? 'bg-charcoal text-white border-charcoal'
                        : 'bg-white text-charcoal/80 border-borderlight hover:border-bronze'
                    }`}
                  >
                    <div
                      className={`font-mono text-[11px] font-bold ${
                        activeMilestoneIdx === idx ? 'text-bronze' : 'text-bronze-dark'
                      }`}
                    >
                      {m.phase}
                    </div>
                    <div className="text-xs font-medium truncate mt-0.5">{m.title}</div>
                  </button>
                ))}
              </div>

              <div className="bg-white border border-borderlight rounded-[2px] p-4 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-charcoal">
                  <Clock className="w-4 h-4 text-bronze-dark shrink-0" />
                  <span>
                    {currentMilestone.phase} — {currentMilestone.title}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-strip rounded-[2px]">
                    <div className="font-semibold text-charcoal mb-1">
                      Razvi Interior (Site Turnkey)
                    </div>
                    <p className="text-charcoal/75 leading-relaxed">{currentMilestone.razvi}</p>
                  </div>
                  <div className="p-3 bg-charcoal text-white rounded-[2px]">
                    <div className="font-semibold text-bronze mb-1">
                      the Millimeter (CNC Factory)
                    </div>
                    <p className="text-white/80 leading-relaxed">{currentMilestone.millimeter}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-charcoal/65">
              <ShieldCheck className="w-4 h-4 text-bronze-dark shrink-0" />
              <span>Tracked digitally from Day 1 laser audit to 120-point key handover.</span>
            </div>
          </div>

          {/* Room-by-Room Budget Split & B2B Trade CTA */}
          <div className="lg:col-span-5 border border-borderlight rounded-[3px] p-6 bg-white flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-charcoal">{s.breakdownHeading}</h3>
              <div className="space-y-3">
                {ROOM_BREAKDOWN.map((row) => (
                  <div key={row.room} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-charcoal">{row.room}</span>
                      <span className="font-mono text-charcoal/70 tabular-nums">
                        {row.share}% · {row.rate}
                      </span>
                    </div>
                    <div className="h-2 bg-strip rounded-[1px] overflow-hidden">
                      <div
                        className="h-full bg-bronze"
                        style={{ width: `${row.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-charcoal text-white rounded-[2px] p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-bronze">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Architect &amp; Contractor Trade Program</span>
              </div>
              <p className="text-xs text-white/75 leading-relaxed">{s.tradeTitle}</p>
              <button
                type="button"
                onClick={() =>
                  onOpenCallbackModal('Architect / Contractor B2B Cut-List Account')
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#7D5A2E] hover:bg-[#664823] text-white text-xs font-semibold rounded-[2px] transition-colors cursor-pointer"
              >
                <span>{s.tradeCta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
