import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone, CheckCircle2, ShieldCheck } from 'lucide-react';
import { COURSES, HERO_SLIDES, INSTITUTE_CONTACT } from '../data/instituteData';
import { ApiSubmissionError, submitEnquiry } from '../utils/apiClient';
import { validateCallbackForm } from '../utils/validation';

interface HeroSectionProps {
  onExploreCourses: () => void;
  onNavigateCourse: (slug: string) => void;
  onOpenEnquire: (defaultCourse?: string) => void;
}

export function HeroSection({
  onExploreCourses,
  onNavigateCourse,
  onOpenEnquire,
}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Callback form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState(COURSES[0].title);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[slideIndex];

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateCallbackForm({ name, phone, email, course }, true);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const response = await submitEnquiry({
        name,
        phone,
        email,
        course,
        source: 'hero_callback',
      });
      setSubmittedRef(response.referenceCode);
    } catch (err) {
      if (err instanceof ApiSubmissionError && err.fieldErrors) {
        setErrors(err.fieldErrors);
      }
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetCallback = () => {
    setSubmittedRef(null);
    setName('');
    setPhone('');
    setEmail('');
    setCourse(COURSES[0].title);
    setErrors({});
    setSubmitError(null);
  };

  return (
    <section className="relative bg-[#0B1528] text-white overflow-hidden">
      {/* Full-Bleed Hero Stage with Mentor Cohort Photography + Dark Readable Scrim */}
      <div className="relative min-h-[580px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeSlide.imageUrl}
            src={activeSlide.imageUrl}
            alt={activeSlide.imageAlt}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0.35, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full object-cover object-top brightness-110"
          />
        </AnimatePresence>

        {/* Measured Layered Scrims Ensuring High Text Contrast Over Real Studio Photography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#081224]/90 via-[#0B172E]/70 to-[#0B172E]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081224]/80 via-transparent to-[#081224]/40"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 7 Columns: Energetic Coaching Headline, Value & Controls */}
            <div
              className="lg:col-span-7 flex flex-col justify-between gap-6"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <p className="text-xs sm:text-sm font-mono font-semibold tracking-wider uppercase text-[#2DD4BF]">
                    {activeSlide.kicker}
                  </p>
                  <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-extrabold tracking-tight leading-[1.06] text-white text-balance">
                    {activeSlide.headlinePrimary}{' '}
                    <span className="bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#2DD4BF] bg-clip-text text-transparent">
                      {activeSlide.headlineAccent}
                    </span>
                  </h1>
                  <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                    {activeSlide.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Primary Career Teal CTA & Crisp Secondary Outline CTA */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onExploreCourses}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#0F766E] to-[#0D9488] hover:from-[#115E59] hover:to-[#0F766E] rounded-lg shadow-lg shadow-slate-950/40 transition-all cursor-pointer"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenEnquire()}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-xs rounded-lg transition-colors cursor-pointer"
                >
                  <span>Enquire Now</span>
                </button>
              </div>

              {/* Active Slide Proof Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {activeSlide.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="bg-white/[0.08] backdrop-blur-md rounded-xl px-4 py-3 border border-white/15"
                  >
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <div className="text-xs text-slate-300 mt-0.5">{item.subtitle}</div>
                  </div>
                ))}
              </div>

              {/* Track Quick Jump + Slide Pagination */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/15">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-300">
                  {COURSES.map((c, idx) => (
                    <span key={c.slug} className="inline-flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onNavigateCourse(c.slug)}
                        className="text-slate-200 hover:text-[#FBBF24] font-medium transition-colors cursor-pointer"
                      >
                        {c.shortName}
                      </button>
                      {idx < COURSES.length - 1 && (
                        <span aria-hidden="true" className="text-slate-500">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous slide"
                      onClick={handlePrevSlide}
                      className="w-8 h-8 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next slide"
                      onClick={handleNextSlide}
                      className="w-8 h-8 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div role="tablist" aria-label="Hero slides" className="flex items-center gap-1.5">
                    {HERO_SLIDES.map((s, idx) => {
                      const selected = idx === slideIndex;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          aria-label={`Slide ${idx + 1}`}
                          onClick={() => setSlideIndex(idx)}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            selected ? 'w-7 bg-[#2DD4BF]' : 'w-2 bg-white/35 hover:bg-white/60'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Crisp White Request a Callback Lead Form Card */}
            <div className="lg:col-span-5 flex">
              <div className="w-full bg-white text-[#0F172A] border border-white/20 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xl shadow-black/45">
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-100">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
                        Free Career Guidance
                      </p>
                      <h2 className="font-display text-2xl font-bold text-[#0F172A] mt-1">
                        Request a Callback
                      </h2>
                    </div>
                    <span className="text-xs font-mono font-medium text-slate-500 whitespace-nowrap shrink-0">
                      Live Batches
                    </span>
                  </div>

                  {submittedRef ? (
                    <div className="py-10 space-y-4">
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 inline-flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0F172A]">
                        Callback Request Received
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Thank you, <span className="font-semibold text-[#0F172A]">{name}</span>. Our
                        training advisor will call you shortly regarding{' '}
                        <span className="font-semibold text-[#0F172A]">{course}</span>.
                      </p>
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs font-mono text-slate-600">
                        Reference ID:{' '}
                        <span className="text-[#0F172A] font-semibold">{submittedRef}</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleResetCallback}
                        className="w-full py-2.5 px-4 text-sm font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleCallbackSubmit} noValidate className="mt-5 space-y-3.5">
                      <div>
                        <label htmlFor="hero-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="hero-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white transition-colors"
                        />
                        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label htmlFor="hero-phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                            Phone Number *
                          </label>
                          <input
                            id="hero-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 90528 16385"
                            className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white transition-colors"
                          />
                          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                        </div>

                        <div>
                          <label htmlFor="hero-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                            Email Address *
                          </label>
                          <input
                            id="hero-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white transition-colors"
                          />
                          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="hero-course" className="block text-xs font-medium text-slate-700 mb-1.5">
                          Interested Course *
                        </label>
                        <select
                          id="hero-course"
                          value={course}
                          onChange={(e) => setCourse(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white transition-colors"
                        >
                          {COURSES.map((c) => (
                            <option key={c.slug} value={c.title}>
                              {c.title}
                            </option>
                          ))}
                        </select>
                        {errors.course && <p className="text-xs text-red-600 mt-1">{errors.course}</p>}
                      </div>

                      {submitError && (
                        <div
                          role="alert"
                          className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"
                        >
                          {submitError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-60 rounded-lg shadow-sm transition-colors cursor-pointer"
                      >
                        {isSubmitting ? 'Submitting...' : 'Request a Callback'}
                      </button>

                      <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                        <span>Includes free syllabus overview &amp; upcoming batch timing consultation.</span>
                      </div>
                    </form>
                  )}
                </div>

                <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Or call directly</span>
                  <a
                    href={INSTITUTE_CONTACT.phoneHref}
                    className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#0F172A] hover:text-[#0F766E] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#0F766E]" />
                    <span>{INSTITUTE_CONTACT.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Academic Indigo-to-Teal Outcome Strip Immediately Beneath Hero */}
      <div className="relative z-10 bg-gradient-to-r from-[#1E3A8A] via-[#0E7490] to-[#0F766E] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-white/25">
            <div className="lg:pr-6 space-y-0.5">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                3,000+
              </div>
              <div className="text-xs sm:text-sm font-medium text-teal-50">Students Trained</div>
            </div>
            <div className="lg:px-6 space-y-0.5">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#FDE68A] tabular-nums">
                2,000+
              </div>
              <div className="text-xs sm:text-sm font-medium text-teal-50">Got Better Jobs</div>
            </div>
            <div className="lg:px-6 space-y-0.5">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Live Batches
              </div>
              <div className="text-xs sm:text-sm font-medium text-teal-50">
                Interactive Online Classes
              </div>
            </div>
            <div className="lg:pl-6 space-y-0.5">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                24/7 Support
              </div>
              <div className="text-xs sm:text-sm font-medium text-teal-50">
                Projects &amp; Interview Help
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
