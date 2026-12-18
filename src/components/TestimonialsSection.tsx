import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Star, MessageSquarePlus, PhoneCall, ArrowUpRight } from 'lucide-react';
import { Testimonial } from '../data/instituteData';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  onOpenWriteReview: () => void;
  onOpenEnquire: () => void;
  onSelectTestimonial: (testimonial: Testimonial) => void;
}

const REVIEW_FILTERS = [
  'All Reviews',
  'Cloud, DevOps & SRE',
  'Data, BI & Analytics',
  'AI & Fullstack',
  'Networking & Linux',
] as const;
type ReviewFilter = (typeof REVIEW_FILTERS)[number];

export function TestimonialsSection({
  testimonials,
  onOpenWriteReview,
  onOpenEnquire,
  onSelectTestimonial,
}: TestimonialsSectionProps) {
  const [filter, setFilter] = useState<ReviewFilter>('All Reviews');

  const filtered = testimonials.filter((item) => {
    const courseLower = item.course.toLowerCase();
    if (filter === 'All Reviews') return true;
    if (filter === 'Cloud, DevOps & SRE') {
      return (
        courseLower.includes('devops') ||
        courseLower.includes('sre') ||
        courseLower.includes('kubops') ||
        courseLower.includes('finops')
      );
    }
    if (filter === 'Data, BI & Analytics') {
      return (
        courseLower.includes('data') ||
        courseLower.includes('snowflake') ||
        courseLower.includes('power bi') ||
        courseLower.includes('analytics')
      );
    }
    if (filter === 'AI & Fullstack') {
      return (
        courseLower.includes('claude') ||
        courseLower.includes('gen-ai') ||
        courseLower.includes('fullstack') ||
        courseLower.includes('java') ||
        courseLower.includes('python')
      );
    }
    return (
      courseLower.includes('ccna') ||
      courseLower.includes('ccnp') ||
      courseLower.includes('hardware') ||
      courseLower.includes('linux')
    );
  });

  const avgRating =
    testimonials.length > 0
      ? (testimonials.reduce((acc, item) => acc + item.rating, 0) / testimonials.length).toFixed(1)
      : '5.0';

  return (
    <section id="testimonials" className="py-20 bg-[#F7F9FC] border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 lg:max-w-md">
            <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
              Students Speak · Testimonials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] text-balance">
              What are our students saying?
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-600">
              <span className="inline-flex items-center gap-1 text-amber-500">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="font-bold text-[#0F172A] tabular-nums">{avgRating} / 5.0</span>
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="tabular-nums">{testimonials.length} Verified Student Reviews</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>2,000+ Placed</span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter student testimonials"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-slate-200/80 rounded-lg shrink-0 max-w-full"
          >
            {REVIEW_FILTERS.map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'bg-[#0F766E] text-white shadow-xs' : 'text-slate-700 hover:text-[#0F172A]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.24, delay: (idx % 3) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onSelectTestimonial(item)}
                className="text-left bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between gap-5 hover:-translate-y-1 hover:shadow-lg hover:border-teal-300 transition-all duration-200 cursor-pointer group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono text-slate-500 truncate">
                      {item.highlightFocus || 'Verified'} <span aria-hidden="true">·</span> {item.course}
                    </span>
                    <div
                      className="flex items-center gap-0.5 text-amber-500"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed line-clamp-5 group-hover:text-[#0F172A]">
                    “{item.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-9 h-9 rounded-lg bg-[#0F1E3D] group-hover:bg-[#0F766E] text-white font-mono text-xs font-semibold inline-flex items-center justify-center shrink-0 transition-colors"
                    >
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#0F172A] truncate">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {item.role} <span aria-hidden="true">·</span> {item.course}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F766E] shrink-0 transition-colors" />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-10 bg-[#0F1E3D] text-white border border-slate-900 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h3 className="font-display text-xl font-bold text-white">
              Want to write a review?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Your reviews help our new students confirm their credibility to join us and learn
              skills to carve out their future.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenEnquire}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Request a Callback</span>
            </button>
            <button
              type="button"
              onClick={onOpenWriteReview}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#0F766E] to-[#0D9488] hover:from-[#115E59] hover:to-[#0F766E] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Write a Review</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
