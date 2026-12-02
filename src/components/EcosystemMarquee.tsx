import {
  HIRING_PARTNERS_ROW_1,
  HIRING_PARTNERS_ROW_2,
  HIRING_PARTNERS_ROW_3,
} from '../data/instituteData';
import { PartnerLogoTile } from './PartnerLogoTile';

interface EcosystemMarqueeProps {
  onNavigateCourse: (slug: string) => void;
  onJumpToSection: (sectionId: string) => void;
}

const PROCESS_LINKS = [
  { label: 'Online Classes With Batches', target: 'trending-courses' },
  { label: 'Live Projects With Partners', target: 'why-choose' },
  { label: '24/7 Live Support', target: 'contact' },
  { label: 'Job & Interview Assistance', target: 'why-choose' },
  { label: 'Corporate Training', target: 'corporate-training' },
];

export function EcosystemMarquee({ onJumpToSection }: EcosystemMarqueeProps) {
  return (
    <section className="py-16 bg-[#F7F9FC] border-b border-slate-200/80 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
          Our Hiring Partners · Industry-Aligned Placements
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] text-balance mt-2">
          <span className="text-[#0F766E] tabular-nums">3000+</span> Trained and{' '}
          <span className="text-[#0F766E] tabular-nums">2000+</span> Got Better Jobs
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto mt-3">
          Our hiring partners are dedicated to fostering cloud, DevOps, and software engineering
          talent and helping StackSoul learners launch rewarding IT careers.
        </p>
      </div>

      {/* Continuous Moving Corporate Logo Tracks (One After Another) */}
      <div className="relative space-y-4 marquee-track">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 bg-gradient-to-r from-[#F7F9FC] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 bg-gradient-to-l from-[#F7F9FC] to-transparent z-10"
        />

        {/* Row 1: Moving Left */}
        <div className="flex w-max animate-marquee-left gap-4 pr-4">
          {[...HIRING_PARTNERS_ROW_1, ...HIRING_PARTNERS_ROW_1].map((partner, idx) => (
            <PartnerLogoTile key={`r1-${partner.id}-${idx}`} partner={partner} />
          ))}
        </div>

        {/* Row 2: Moving Right */}
        <div className="flex w-max animate-marquee-right gap-4 pr-4">
          {[...HIRING_PARTNERS_ROW_2, ...HIRING_PARTNERS_ROW_2].map((partner, idx) => (
            <PartnerLogoTile key={`r2-${partner.id}-${idx}`} partner={partner} />
          ))}
        </div>

        {/* Row 3: Moving Left (Staggered Speed) */}
        <div className="flex w-max animate-marquee-left-slow gap-4 pr-4">
          {[...HIRING_PARTNERS_ROW_3, ...HIRING_PARTNERS_ROW_3].map((partner, idx) => (
            <PartnerLogoTile key={`r3-${partner.id}-${idx}`} partner={partner} />
          ))}
        </div>
      </div>

      {/* Quick Process Links */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-9">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
          {PROCESS_LINKS.map((item, idx) => (
            <span key={item.label} className="inline-flex items-center gap-5">
              <button
                type="button"
                onClick={() => onJumpToSection(item.target)}
                className="hover:text-[#0F766E] transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
              {idx < PROCESS_LINKS.length - 1 && (
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
