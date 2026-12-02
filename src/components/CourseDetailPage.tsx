import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Layers,
} from 'lucide-react';
import { COURSES, CourseProgram, JOURNEY_STEPS } from '../data/instituteData';
import { ApiSubmissionError, submitEnquiry } from '../utils/apiClient';
import { validateCallbackForm } from '../utils/validation';
import { CourseArtwork } from './CourseArtwork';

interface CourseDetailPageProps {
  course: CourseProgram;
  onBackHome: () => void;
  onNavigateCourse: (slug: string) => void;
  onOpenEnquire: (defaultCourse?: string) => void;
}

export function CourseDetailPage({
  course,
  onBackHome,
  onNavigateCourse,
  onOpenEnquire,
}: CourseDetailPageProps) {
  const [openModuleId, setOpenModuleId] = useState<string>(course.curriculum[0]?.id ?? '');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(course.title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setSelectedCourse(course.title);
    setOpenModuleId(course.curriculum[0]?.id ?? '');
    setSubmittedRef(null);
    setErrors({});
    setSubmitError(null);
  }, [course]);

  const otherCourses = COURSES.filter((c) => c.slug !== course.slug).slice(0, 3);
  const includedItems = JOURNEY_STEPS.filter((s) =>
    ['01', '03', '04', '05'].includes(s.stepNumber)
  );

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateCallbackForm(
      { name, email, phone, course: selectedCourse, message },
      true
    );
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const response = await submitEnquiry({
        name,
        email,
        phone,
        course: selectedCourse,
        message,
        source: 'course_page',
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

  const handleResetEnquiry = () => {
    setSubmittedRef(null);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmitError(null);
  };

  return (
    <div className="bg-[#F7F9FC]">
      <section className="bg-[#0B1528] text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-[#2DD4BF] transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Courses</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#2DD4BF] uppercase tracking-wider">
                  <span>{course.vendorLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{course.level}</span>
                </div>
                <h1 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold tracking-tight text-white leading-[1.08] text-balance">
                  {course.title}
                </h1>
                <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                  {course.overview}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-slate-300 pt-2 border-t border-white/10">
                <span>Online Live Batches</span>
                <span aria-hidden="true">·</span>
                <span>Weekday &amp; Weekend Batches</span>
                <span aria-hidden="true">·</span>
                <span>{course.duration}</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="w-full bg-white/[0.05] backdrop-blur-xs border border-white/15 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
                <CourseArtwork
                  slug={course.slug}
                  shortName={course.shortName}
                  vendorLabel={course.vendorLabel}
                />

                <div className="space-y-3">
                  <h2 className="font-display text-lg font-bold text-white">Program Highlights</h2>
                  <ul className="space-y-2.5">
                    <li className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Check className="w-4 h-4 text-[#2DD4BF] mt-0.5 shrink-0" />
                      <span>Real time projects, Interviews and Job Support</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Check className="w-4 h-4 text-[#2DD4BF] mt-0.5 shrink-0" />
                      <span>Online classes with batches</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Check className="w-4 h-4 text-[#2DD4BF] mt-0.5 shrink-0" />
                      <span>Interactive live sessions with diagrams and hands-on examples</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenEnquire(course.title)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0F766E] to-[#0D9488] hover:from-[#115E59] hover:to-[#0F766E] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Enquire for {course.shortName}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-10">
            <div className="bg-white border border-slate-900/[0.08] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#0F766E] uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Course Curriculum &amp; Batch Schedule</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  Interactive Syllabus Breakdown
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Detailed module breakdowns and upcoming online batch timings for{' '}
                  <strong className="font-semibold text-[#0F172A]">{course.title}</strong> are
                  tailored by our training coordinators to match your current skill level and career
                  goals.
                </p>
              </div>

              <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {course.curriculum.map((mod) => {
                  const isOpen = openModuleId === mod.id;
                  return (
                    <div key={mod.id} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenModuleId(isOpen ? '' : mod.id)}
                        className="w-full text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div>
                          <div className="font-display text-base font-semibold text-[#0F172A]">
                            {mod.title}
                          </div>
                          <div className="text-xs font-mono text-slate-500 mt-0.5">{mod.duration}</div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 transition-transform duration-200 shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <ul className="mt-3 space-y-2 pl-1">
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2.5 text-sm text-slate-600"
                            >
                              <Check className="w-3.5 h-3.5 text-[#0F766E] mt-1 shrink-0" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <div className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">
                    Core Stack Covered
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#0F172A]">
                    {course.tools.map((tool, idx) => (
                      <span key={tool} className="inline-flex items-center gap-3">
                        <span>{tool}</span>
                        {idx < course.tools.length - 1 && (
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F7F9FC] border border-slate-200/80 rounded-xl p-5 space-y-1.5">
                  <div className="text-xs font-mono text-[#0F766E] uppercase tracking-wider">
                    Partner Capstone Project
                  </div>
                  <div className="font-display text-base font-bold text-[#0F172A]">
                    {course.liveProject.title}
                  </div>
                  <p className="text-xs text-slate-600">{course.liveProject.partnerContext}</p>
                  <p className="text-xs font-medium text-slate-700 pt-1">
                    Deliverable: {course.liveProject.deliverable}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-900/[0.08] rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#0F766E] uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>Upcoming Live Batches</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.batches.map((batch) => (
                  <div
                    key={batch.id}
                    className="bg-[#F7F9FC] border border-slate-200/80 rounded-xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="font-display text-base font-bold text-[#0F172A]">
                        {batch.track}
                      </div>
                      <div className="text-xs font-mono text-slate-600 tabular-nums">
                        {batch.days} <span aria-hidden="true">·</span> {batch.timing}
                      </div>
                      <div className="text-xs text-slate-500">
                        Starts: <span className="font-medium text-[#0F172A]">{batch.startDate}</span>{' '}
                        <span aria-hidden="true">·</span> {batch.seatsRemaining} seats open
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenEnquire(course.title)}
                      className="w-full py-2 px-3 text-xs font-semibold text-[#0F172A] bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                    >
                      Reserve Batch Seat
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                What&apos;s Included With Your Training
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {includedItems.map((item) => (
                  <div
                    key={item.stepNumber}
                    className="bg-white border border-slate-900/[0.08] rounded-2xl p-5 space-y-2"
                  >
                    <div className="text-xs font-mono text-slate-400 tabular-nums">
                      {item.stepNumber}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0F172A]">{item.label}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white border border-slate-900/[0.08] rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="pb-5 border-b border-slate-100">
                <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                  Enquire About {course.shortName}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Request batch schedules, fee details, or curriculum information.
                </p>
              </div>

              {submittedRef ? (
                <div className="py-10 space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 inline-flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0F172A]">
                    Program Enquiry Confirmed
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Thank you, <span className="font-semibold text-[#0F172A]">{name}</span>. We will
                    send the complete <span className="font-semibold">{selectedCourse}</span> syllabus
                    and upcoming batch invite shortly.
                  </p>
                  <div className="bg-[#F7F9FC] border border-slate-200 rounded-xl p-3.5 text-xs font-mono text-slate-600">
                    Reference ID: <span className="font-semibold text-[#0F172A]">{submittedRef}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetEnquiry}
                    className="w-full py-2.5 px-4 text-sm font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prog-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Name *
                      </label>
                      <input
                        id="prog-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white transition-colors"
                      />
                      {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="prog-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Email *
                      </label>
                      <input
                        id="prog-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white transition-colors"
                      />
                      {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prog-phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Phone number *
                      </label>
                      <input
                        id="prog-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 90528 16385"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white transition-colors"
                      />
                      {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="prog-course" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Course *
                      </label>
                      <select
                        id="prog-course"
                        value={selectedCourse}
                        onChange={(e) => setSelectedCourse(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white transition-colors"
                      >
                        {COURSES.map((c) => (
                          <option key={c.slug} value={c.title}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="prog-msg" className="block text-xs font-medium text-slate-700 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="prog-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your preferred batch timing or questions about the course..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white transition-colors resize-none"
                    />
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
                    className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-slate-200/80">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-6">
            Explore Other Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherCourses.map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onNavigateCourse(other.slug)}
                className="text-left bg-white border border-slate-200/90 hover:border-teal-300 rounded-2xl p-6 flex flex-col justify-between gap-4 transition-all cursor-pointer group"
              >
                <div className="space-y-2">
                  <div className="text-xs font-mono text-slate-500">{other.vendorLabel}</div>
                  <h3 className="font-display text-lg font-bold text-[#0F172A] group-hover:text-[#0F766E] transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{other.tagline}</p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                  <span>View Program</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
