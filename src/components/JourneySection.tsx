import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { JOURNEY_STEPS } from '../data/instituteData';

interface JourneySectionProps {
  onOpenEnquire: () => void;
}

export function JourneySection({ onOpenEnquire }: JourneySectionProps) {
  const [activeIndex, setActiveIndex] = useState(1);
  const currentStep = JOURNEY_STEPS[activeIndex];
  const progressPct = ((activeIndex + 1) / JOURNEY_STEPS.length) * 100;

  return (
    <section className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading Inspired by 10000coders Placement Process */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
            How StackSoul Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] text-balance">
            Your <span className="text-[#0F766E]">5-Step</span> Journey to Get Skilled &amp; Hired
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Interactive live online classes, real-time partner projects, 24/7 support, and interview
            assistance — structured clearly from Day 1 to offer letter.
          </p>
        </div>

        {/* Horizontal 5-Card Connected Pipeline */}
        <div className="relative mb-8">
          {/* Desktop Horizontal Connector Track */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[38px] left-[10%] right-[10%] h-0.5 bg-slate-200"
          >
            <div
              className="h-full bg-gradient-to-r from-[#1E3A8A] to-[#0D9488] transition-all duration-300"
              style={{ width: `${Math.max(0, (activeIndex / (JOURNEY_STEPS.length - 1)) * 100)}%` }}
            />
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {JOURNEY_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isPastOrActive = idx <= activeIndex;

              return (
                <button
                  key={step.stepNumber}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`group text-left rounded-2xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3 ${
                    isActive
                      ? 'bg-teal-50/80 border-[#0F766E] shadow-md shadow-slate-900/[0.06] -translate-y-0.5'
                      : 'bg-white border-slate-200 hover:border-teal-300 hover:bg-[#F7F9FC]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-9 h-9 rounded-xl font-mono text-xs font-bold tabular-nums inline-flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#0F766E] text-white'
                          : isPastOrActive
                            ? 'bg-teal-100 text-[#0F766E]'
                            : 'bg-slate-100 text-slate-600 group-hover:bg-teal-50 group-hover:text-[#0F766E]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      Step {idx + 1}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div
                      className={`font-display text-sm sm:text-base font-bold leading-snug ${
                        isActive ? 'text-[#0F172A]' : 'text-slate-800'
                      }`}
                    >
                      {step.label}
                    </div>
                    <div className="text-xs text-slate-500 line-clamp-2">{step.metricNote}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* High-Impact Academic Navy Detail Canvas Directly Beneath Timeline */}
        <div className="bg-[#0F1E3D] text-white rounded-2xl p-7 sm:p-10 shadow-xl shadow-slate-900/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.stepNumber}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                    <span className="text-xs font-mono text-[#FBBF24] uppercase tracking-wider font-semibold">
                      {currentStep.tag}
                    </span>
                    <span className="text-xs font-mono text-slate-300 tabular-nums">
                      Stage {activeIndex + 1} of {JOURNEY_STEPS.length} · {Math.round(progressPct)}%
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {currentStep.title}
                    </h3>
                    <p className="text-sm font-medium text-[#5EEAD4]">{currentStep.subtitle}</p>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed pt-1">
                      {currentStep.description}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    {currentStep.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 bg-white/[0.05] border border-white/10 rounded-xl p-3.5"
                      >
                        <span className="w-5 h-5 rounded-md bg-[#0D9488]/30 text-[#2DD4BF] inline-flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-8 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-300 uppercase tracking-wider">
                  Cohort Outcome
                </div>
                <div className="font-display text-xl font-bold text-white">
                  {currentStep.metricNote}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Join weekday morning, evening, or weekend batches with continuous mentor support
                  and live architecture reviews.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenEnquire}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0F766E] to-[#0D9488] hover:from-[#115E59] hover:to-[#0F766E] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
