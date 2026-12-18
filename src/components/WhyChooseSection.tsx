import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { COURSES, INITIAL_TESTIMONIALS, WHY_CHOOSE_PILLARS } from '../data/instituteData';

interface WhyChooseSectionProps {
  onOpenEnquire: () => void;
  onJumpToTestimonials: () => void;
  onNavigateCourse: (slug: string) => void;
  onOpenBrandDeck: () => void;
}

export function WhyChooseSection({
  onOpenEnquire,
  onJumpToTestimonials,
  onNavigateCourse,
  onOpenBrandDeck,
}: WhyChooseSectionProps) {
  return (
    <section id="why-choose" className="bg-[#F7F9FC] border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
              Why Choose StackUpgrade
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] text-balance">
              Everything You Need to Succeed
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-sm">
            Designed around live 1-on-1 mentorship, industry partner projects, and continuous interview preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
            const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
            const isDarkSpotlight = idx === 0;
            const isWarmHighlight = idx === 3;

            return (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.28, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`${spanClass} rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 transition-transform duration-200 hover:-translate-y-0.5 ${
                  isDarkSpotlight
                    ? 'bg-[#0F1E3D] text-white border border-slate-900'
                    : isWarmHighlight
                      ? 'bg-teal-50/80 border border-teal-200 text-[#0F172A]'
                      : 'bg-white border border-slate-200/90 text-[#0F172A]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs font-mono">
                    <span
                      className={
                        isDarkSpotlight
                          ? 'text-[#FBBF24] font-semibold'
                          : isWarmHighlight
                            ? 'text-[#0F766E] font-semibold'
                            : 'text-slate-500'
                      }
                    >
                      {pillar.kicker}
                    </span>
                    <span className="tabular-nums font-semibold text-slate-400">
                      {pillar.index}
                    </span>
                  </div>
                  <h3
                    className={`font-display text-xl sm:text-2xl font-bold ${
                      isDarkSpotlight ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      isDarkSpotlight ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>

                {isDarkSpotlight && (
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-300">
                    <span>Practitioner Mentors</span>
                    <button
                      type="button"
                      onClick={onOpenEnquire}
                      className="text-[#FBBF24] hover:text-amber-300 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Meet Trainers</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="bg-white border-t border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
                  1-on-1 &amp; 24/7 Mentorship · Learner Impact
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] text-balance">
                  Dedicated Mentorship Until You Succeed
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  3000+ Trained and 2000+ Got Better Jobs. Discover how IT and non-IT professionals
                  built rock-solid fundamentals through interactive live sessions, 24/7 doubt
                  clearing, and mock interview guidance.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenEnquire}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg shadow-xs transition-colors cursor-pointer"
                >
                  Enquire Now
                </button>
                <button
                  type="button"
                  onClick={onJumpToTestimonials}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0F172A] bg-[#F7F9FC] hover:bg-teal-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Read success stories</span>
                  <ArrowRight className="w-4 h-4 text-[#0F766E]" />
                </button>
                <button
                  type="button"
                  onClick={onOpenBrandDeck}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#0F766E] bg-white hover:bg-teal-50 border border-teal-200 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Why StackUpgrade &amp; Logo PPT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F7F9FC] border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between">
              <div className="relative h-40 bg-slate-900 overflow-hidden">
                <img
                  src="/src/assets/images/hero_coaching_studio_1796195800546.jpg"
                  alt="Senior StackUpgrade trainer guiding learners on cloud architecture diagrams"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-white">
                  <span>Get Skilled Today</span>
                  <span className="text-[#FBBF24] font-semibold">2,000+ Placed</span>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="flex flex-wrap gap-2.5">
                  {INITIAL_TESTIMONIALS.map((learner) => (
                    <div key={learner.id} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-7 h-7 rounded-lg bg-[#0F1E3D] text-white font-mono text-[11px] font-semibold inline-flex items-center justify-center"
                      >
                        {learner.initials}
                      </span>
                      <span className="text-xs font-medium text-slate-700">
                        {learner.name.split(' ')[0]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-500">
                  {COURSES.slice(0, 12).map((c, idx) => (
                    <span key={c.slug} className="inline-flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigateCourse(c.slug)}
                        className="hover:text-[#0F766E] font-medium transition-colors cursor-pointer"
                      >
                        {c.shortName}
                      </button>
                      {idx < 11 && (
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
