import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { FEATURED_ARTICLE } from '../data/instituteData';
import { ApiSubmissionError, submitCorporateRequest } from '../utils/apiClient';
import { validateCorporateForm } from '../utils/validation';

interface CorporateAndInsightSectionProps {
  onOpenArticle: () => void;
  onNavigateCourse: (slug: string) => void;
}

export function CorporateAndInsightSection({
  onOpenArticle,
  onNavigateCourse,
}: CorporateAndInsightSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [requirement, setRequirement] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateCorporateForm({ name, email, phone, company, requirement });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const response = await submitCorporateRequest({
        name,
        email,
        phone,
        company,
        requirement,
      });
      setSubmittedRef(response.referenceCode);
    } catch (err) {
      if (err instanceof ApiSubmissionError && err.fieldErrors) {
        setErrors(err.fieldErrors);
      }
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit request right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setRequirement('');
    setErrors({});
    setSubmitError(null);
  };

  return (
    <>
      {/* Corporate Training Section */}
      <section id="corporate-training" className="py-20 bg-white border-b border-slate-900/[0.08]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left Editorial Narrative + Studio Image */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
                  Corporate Training
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] text-balance">
                  Upskill Your Workforce With Tailored Enterprise Training
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Stay ahead in this competitive world, have your employees and leaders upskilled.
                  Feel free to contact us. We will ensure that your team is upskilled in line with
                  your specific needs.
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-900/[0.08] bg-slate-100 aspect-[16/9]">
                <img
                  src="/src/assets/images/corporate_workshop_1796195799911.jpg"
                  alt="Enterprise engineering team workshop in a bright glass-walled studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-[#F7F9FC] border border-slate-900/[0.08] rounded-2xl p-6 space-y-2">
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  Tailored to Your Team&apos;s Needs
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Interactive virtual classrooms, hands-on architecture sessions, and role-specific
                  upskilling for engineering teams and leaders.
                </p>
              </div>
            </div>

            {/* Right Column: Corporate Training Request Form */}
            <div className="lg:col-span-6 flex">
              <div className="w-full bg-[#F7F9FC] border border-slate-200/90 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xs">
                <div>
                  <div className="pb-5 border-b border-slate-200/80">
                    <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                      Corporate Training Request
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Share your team&apos;s training goals and we will get back to you.
                    </p>
                  </div>

                  {submittedRef ? (
                    <div className="py-12 space-y-4">
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 inline-flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h4 className="font-display text-xl font-bold text-[#0F172A]">
                        Corporate Proposal Request Logged
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Thank you, <span className="font-semibold text-[#0F172A]">{name}</span>. Our
                        enterprise curriculum leads will prepare a custom training outline for{' '}
                        <span className="font-semibold text-[#0F172A]">{company}</span>.
                      </p>
                      <div className="bg-white border border-slate-200 rounded-xl p-3.5 text-xs font-mono text-slate-600">
                        Reference ID: <span className="text-[#0F172A] font-semibold">{submittedRef}</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="w-full py-2.5 px-4 text-sm font-semibold text-[#0F172A] bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                      >
                        Send Another Corporate Request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="corp-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                            Name *
                          </label>
                          <input
                            id="corp-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] transition-colors"
                          />
                          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                        </div>

                        <div>
                          <label htmlFor="corp-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                            Email *
                          </label>
                          <input
                            id="corp-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] transition-colors"
                          />
                          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="corp-phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                            Phone *
                          </label>
                          <input
                            id="corp-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 90528 16385"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] transition-colors"
                          />
                          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                        </div>

                        <div>
                          <label htmlFor="corp-company" className="block text-xs font-medium text-slate-700 mb-1.5">
                            Company name *
                          </label>
                          <input
                            id="corp-company"
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Your organization"
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] transition-colors"
                          />
                          {errors.company && <p className="text-xs text-red-600 mt-1">{errors.company}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="corp-req" className="block text-xs font-medium text-slate-700 mb-1.5">
                          Training requirement *
                        </label>
                        <textarea
                          id="corp-req"
                          rows={4}
                          value={requirement}
                          onChange={(e) => setRequirement(e.target.value)}
                          placeholder="Technologies (e.g. AWS, DevOps, Azure, Java, Python), team size, and goals..."
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] transition-colors resize-none"
                        />
                        {errors.requirement && (
                          <p className="text-xs text-red-600 mt-1">{errors.requirement}</p>
                        )}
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
                        className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0F1E3D] hover:bg-[#0F766E] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Request'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cloud Infrastructure Milestone & Featured Article */}
      <section className="py-20 bg-[#F7F9FC] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-10 shadow-xs">
            {/* Left: Architectural Hyderabad AWS Infrastructure Visual */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="relative rounded-xl overflow-hidden border border-slate-200 aspect-[4/3]">
                <img
                  src="/src/assets/images/hyderabad_tech_hub_1796195800660.jpg"
                  alt="Modern Hyderabad cloud technology campus at golden hour"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-[#2DD4BF]">
                    <span>Cloud Infrastructure Milestone</span>
                    <span>{FEATURED_ARTICLE.regionCode}</span>
                  </div>
                  <div className="font-display text-lg font-bold">
                    {FEATURED_ARTICLE.regionName}
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-1 text-xs font-mono">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg px-2.5 py-1.5 border border-white/15">
                      <div className="font-semibold">AZ-1</div>
                      <div className="text-emerald-300 text-[11px]">Active</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg px-2.5 py-1.5 border border-white/15">
                      <div className="font-semibold">AZ-2</div>
                      <div className="text-emerald-300 text-[11px]">Active</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg px-2.5 py-1.5 border border-white/15">
                      <div className="font-semibold">AZ-3</div>
                      <div className="text-emerald-300 text-[11px]">Active</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-1">
                <div className="bg-[#F7F9FC] border border-slate-200/80 rounded-xl p-4">
                  <div className="font-display text-xl font-bold text-[#0F172A] tabular-nums">
                    {FEATURED_ARTICLE.investment}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">Planned investment by 2030</div>
                </div>
                <div className="bg-[#F7F9FC] border border-slate-200/80 rounded-xl p-4">
                  <div className="font-display text-xl font-bold text-[#0F172A] tabular-nums">
                    {FEATURED_ARTICLE.availabilityZones}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">High-availability zones</div>
                </div>
              </div>
            </div>

            {/* Right: Article Narrative & Actions */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
                  <span className="text-[#0F766E] font-semibold">{FEATURED_ARTICLE.kicker}</span>
                  <span aria-hidden="true">·</span>
                  <span>{FEATURED_ARTICLE.date}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance leading-snug">
                  {FEATURED_ARTICLE.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {FEATURED_ARTICLE.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenArticle}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F1E3D] hover:bg-[#0F766E] rounded-lg transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Read Article</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateCourse('aws')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F766E] bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Explore AWS Training</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
