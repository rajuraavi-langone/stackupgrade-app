import { useState } from 'react';
import { Phone, Mail, MapPin, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import { CITY_BRANCHES, COURSES, HYDERABAD_BRANCHES, INSTITUTE_CONTACT } from '../data/instituteData';
import { ApiSubmissionError, submitEnquiry } from '../utils/apiClient';
import { validateCallbackForm } from '../utils/validation';
import { StackSoulLogo } from './StackSoulLogo';

interface ContactAndCtaSectionProps {
  onOpenEnquire: () => void;
}

export function ContactAndCtaSection({ onOpenEnquire }: ContactAndCtaSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('Select a course');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [activeCityId, setActiveCityId] = useState<string>('hyderabad');

  const activeBranch =
    CITY_BRANCHES.find((branch) => branch.id === activeCityId) || CITY_BRANCHES[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateCallbackForm({ name, email, phone, course, message }, true);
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
        course,
        message,
        source: 'contact_form',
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

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setEmail('');
    setPhone('');
    setCourse('Select a course');
    setMessage('');
    setErrors({});
    setSubmitError(null);
  };

  return (
    <>
      <section id="contact" className="py-20 bg-white border-b border-slate-900/[0.08]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
                  Contact &amp; Enquiry
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] text-balance">
                  Start Your Learning Journey Today
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Have questions about upcoming online batches, course details, or job &amp;
                  interview assistance? Send us an enquiry and our team will get back to you.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={INSTITUTE_CONTACT.phoneHref}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F7F9FC] border border-slate-200/80 hover:border-teal-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0F766E] mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500">Phone / WhatsApp</div>
                    <div className="font-mono text-sm font-semibold text-[#0F172A]">
                      {INSTITUTE_CONTACT.phoneDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={INSTITUTE_CONTACT.emailHref}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F7F9FC] border border-slate-200/80 hover:border-teal-300 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0F766E] mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500">Email</div>
                    <div className="font-mono text-sm font-semibold text-[#0F172A]">
                      {INSTITUTE_CONTACT.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F7F9FC] border border-slate-200/80">
                  <MapPin className="w-4 h-4 text-[#0F766E] mt-1 shrink-0" />
                  <div>
                    <div className="text-xs text-slate-500">Corporate Office &amp; Branches</div>
                    <div className="text-sm font-semibold text-[#0F172A]">
                      {INSTITUTE_CONTACT.headquarters}
                    </div>
                    <div className="text-xs text-slate-600 mt-1">
                      Branches: Mumbai · Bengaluru · Chennai · Hyderabad · Pune
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-xs font-mono text-slate-500 pt-2 border-t border-slate-100">
                {INSTITUTE_CONTACT.trainedStat} <span aria-hidden="true">·</span> Online classes with batches
              </div>
            </div>

            <div className="lg:col-span-7 flex">
              <div className="w-full bg-[#F7F9FC] border border-slate-900/[0.08] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-slate-200/80">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                        Course Enquiry Form
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Fill in your details and select the course you are interested in.
                      </p>
                    </div>
                    <span className="text-xs font-mono text-slate-500 whitespace-nowrap shrink-0">
                      24/7 Support
                    </span>
                  </div>

                  {submittedRef ? (
                    <div className="py-12 space-y-4">
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 inline-flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h4 className="font-display text-xl font-bold text-[#0F172A]">
                        Course Enquiry Submitted
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Thanks, <span className="font-semibold text-[#0F172A]">{name}</span>. We
                        have logged your enquiry for{' '}
                        <span className="font-semibold text-[#0F172A]">{course}</span> and will
                        reach out with upcoming batch timings and syllabus details.
                      </p>
                      <div className="bg-white border border-slate-200 rounded-xl p-3.5 text-xs font-mono text-slate-600">
                        Reference ID: <span className="text-[#0F172A] font-semibold">{submittedRef}</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="w-full py-2.5 px-4 text-sm font-semibold text-[#0F172A] bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                            Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] transition-colors"
                          />
                          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                        </div>

                        <div>
                          <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                            Email *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] transition-colors"
                          />
                          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                            Phone number *
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 90528 16385"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] transition-colors"
                          />
                          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                        </div>

                        <div>
                          <label htmlFor="contact-course" className="block text-xs font-medium text-slate-700 mb-1.5">
                            Course *
                          </label>
                          <select
                            id="contact-course"
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] transition-colors"
                          >
                            <option value="Select a course">Select a course</option>
                            {COURSES.map((c) => (
                              <option key={c.slug} value={c.title}>
                                {c.title}
                              </option>
                            ))}
                          </select>
                          {errors.course && <p className="text-xs text-red-600 mt-1">{errors.course}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-msg" className="block text-xs font-medium text-slate-700 mb-1.5">
                          Message
                        </label>
                        <textarea
                          id="contact-msg"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share your preferred batch timing or questions about the course..."
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] transition-colors resize-none"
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
          </div>

          <div id="branches" className="mt-16 pt-14 border-t border-slate-200/80 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
                  Pan-India Presence · Branches
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] text-balance">
                  5 India Cities &amp; Dedicated Centers in Hyderabad
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Train with us online across India or visit our Hyderabad hubs anchored by our
                  Corporate Office in Miyapur.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter StackUpgrade city branches"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-lg max-w-full"
              >
                {CITY_BRANCHES.map((branch) => {
                  const selected = branch.id === activeCityId;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCityId(branch.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-[#0F766E] text-white shadow-xs'
                          : 'text-slate-700 hover:text-[#0F172A]'
                      }`}
                    >
                      {branch.city}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 bg-[#0F1E3D] text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#2DD4BF]">
                    <span>{activeBranch.tag}</span>
                    <span>Branch Active</span>
                  </div>
                  <h4 className="font-display text-2xl font-bold text-white">
                    StackUpgrade {activeBranch.city}
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeBranch.addressNote}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  <div className="text-xs font-mono text-slate-400">Branch Highlights</div>
                  <ul className="space-y-2 text-xs text-slate-200">
                    {activeBranch.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#F7F9FC] border border-slate-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200/80">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
                      Branches in Hyderabad
                    </div>
                    <h4 className="font-display text-xl font-bold text-[#0F172A] mt-0.5">
                      Hyderabad Training Centers &amp; Corporate Office
                    </h4>
                  </div>
                  <span className="text-xs font-mono text-slate-500">
                    4 Hyderabad Locations
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {HYDERABAD_BRANCHES.map((center, index) => (
                    <div
                      key={center.id}
                      className={`rounded-xl p-4 border transition-colors ${
                        index === 0
                          ? 'bg-white border-teal-300'
                          : 'bg-white border-slate-200/90'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#0F766E] mb-1">
                        <span>{center.role}</span>
                        <span className="text-slate-400 tabular-nums">0{index + 1}</span>
                      </div>
                      <div className="font-display text-base font-bold text-[#0F172A]">
                        {center.name}
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {center.areaNote}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
                  <span>
                    All 5 City Branches: Mumbai · Bengaluru · Chennai · Hyderabad · Pune
                  </span>
                  <button
                    type="button"
                    onClick={onOpenEnquire}
                    className="font-semibold text-[#0F766E] hover:text-[#115E59] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Book Campus Visit / Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#0B1528] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                Learn from Industry Experts.{' '}
                <span className="bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#2DD4BF] bg-clip-text text-transparent">
                  Master Your Passion.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                We don&apos;t settle or let you settle for nothing less than the BEST. Join online
                classes with batches, real-time partner projects, 24/7 support, and interview
                assistance.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={onOpenEnquire}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0F766E] to-[#0D9488] hover:from-[#115E59] hover:to-[#0F766E] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Request a Callback</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={INSTITUTE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white border border-white/20 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {INSTITUTE_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white text-[#0F172A] border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="space-y-2.5">
                <StackSoulLogo size="cta" />
                <div className="text-xs font-mono font-semibold text-[#0F766E]">
                  {INSTITUTE_CONTACT.trainedStat}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200 text-xs font-medium text-slate-600">
                <div>Online classes with batches</div>
                <div>24/7 Live Support</div>
                <div>Real time projects</div>
                <div>Interviews &amp; Job Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
