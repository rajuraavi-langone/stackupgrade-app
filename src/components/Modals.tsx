import { useEffect, useState } from 'react';
import { X, CheckCircle2, Star, ArrowRight } from 'lucide-react';
import { COURSES, FEATURED_ARTICLE, Testimonial } from '../data/instituteData';
import { ApiSubmissionError, submitEnquiry, submitReview } from '../utils/apiClient';
import {
  validateCallbackForm,
  validateReviewForm,
} from '../utils/validation';

interface EnquireModalProps {
  isOpen: boolean;
  defaultCourse?: string;
  onClose: () => void;
}

export function EnquireModal({ isOpen, defaultCourse, onClose }: EnquireModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState(defaultCourse || COURSES[0].title);
  const [batchPreference, setBatchPreference] = useState('Weekday Batch');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (defaultCourse) {
      setCourse(defaultCourse);
    }
  }, [defaultCourse]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateCallbackForm({ name, phone, email, course }, true);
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
        phone,
        email,
        course,
        batchPreference,
        source: 'enquire_modal',
      });
      setSubmittedRef(response.referenceCode);
    } catch (err) {
      if (err instanceof ApiSubmissionError && err.fieldErrors) {
        setErrors(err.fieldErrors);
      }
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit enquiry right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmittedRef(null);
    setErrors({});
    setSubmitError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquire-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl relative max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          aria-label="Close enquiry modal"
          onClick={handleClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg text-slate-500 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pr-8 pb-4 border-b border-slate-100">
          <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-medium">
            Course Syllabus &amp; Callback
          </p>
          <h2 id="enquire-modal-title" className="font-display text-2xl font-bold text-[#0F172A] mt-1">
            Enquire &amp; Request Syllabus
          </h2>
        </div>

        {submittedRef ? (
          <div className="py-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 inline-flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-[#0F172A]">Request Confirmed</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Thank you, <span className="font-semibold text-[#0F172A]">{name}</span>. Our coordinator
              will share the detailed syllabus and <span className="font-semibold">{batchPreference}</span>{' '}
              schedule for <span className="font-semibold">{course}</span>.
            </p>
            <div className="bg-[#F7F9FC] border border-slate-200 rounded-xl p-3.5 text-xs font-mono text-slate-600">
              Reference ID: <span className="font-semibold text-[#0F172A]">{submittedRef}</span>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label htmlFor="modal-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white"
              />
              {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="modal-phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 90528 16385"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white"
                />
                {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="modal-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white"
                />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="modal-course" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Program *
                </label>
                <select
                  id="modal-course"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white"
                >
                  {COURSES.map((c) => (
                    <option key={c.slug} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="modal-batch" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Preferred Schedule
                </label>
                <select
                  id="modal-batch"
                  value={batchPreference}
                  onChange={(e) => setBatchPreference(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white"
                >
                  <option value="Weekday Batch">Weekday Batch</option>
                  <option value="Weekend Batch">Weekend Batch</option>
                  <option value="Corporate Group">Corporate Group</option>
                </select>
              </div>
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
              {isSubmitting ? 'Submitting...' : 'Send Syllabus & Request Callback'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReview: (review: Testimonial) => void;
}

export function ReviewModal({ isOpen, onClose, onAddReview }: ReviewModalProps) {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('AWS');
  const [role, setRole] = useState('Student');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateReviewForm({ name, course, role, rating, quote });
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      const response = await submitReview({
        name: name.trim(),
        course: course.trim(),
        role: role.trim() || 'Student',
        rating,
        quote: quote.trim(),
      });
      onAddReview(response.review);
      setName('');
      setQuote('');
      setErrors({});
      onClose();
    } catch (err) {
      if (err instanceof ApiSubmissionError && err.fieldErrors) {
        setErrors(err.fieldErrors);
      }
      setSubmitError(err instanceof Error ? err.message : 'Unable to publish review right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl relative max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          aria-label="Close review modal"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg text-slate-500 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pr-8 pb-4 border-b border-slate-100">
          <p className="text-xs font-mono uppercase tracking-wider text-[#0F766E] font-medium">
            Learner Feedback
          </p>
          <h2 id="review-modal-title" className="font-display text-2xl font-bold text-[#0F172A] mt-1">
            Write a Review
          </h2>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rev-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                Your Name *
              </label>
              <input
                id="rev-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Verma"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white"
              />
              {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="rev-course" className="block text-xs font-medium text-slate-700 mb-1.5">
                Course Completed *
              </label>
              <select
                id="rev-course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white"
              >
                <option value="AWS">AWS</option>
                <option value="AWS & DevOps">AWS &amp; DevOps</option>
                <option value="DevOps">DevOps</option>
                <option value="Java">Java</option>
                <option value="Azure">Azure</option>
                <option value="Full Stack">Full Stack</option>
                <option value="Python">Python</option>
                <option value="SAP ABAP">SAP ABAP</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div>
              <label htmlFor="rev-role" className="block text-xs font-medium text-slate-700 mb-1.5">
                Current Role
              </label>
              <input
                id="rev-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Cloud Engineer"
                className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700 mb-1.5">Rating *</span>
              <div className="flex items-center gap-1.5 py-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`${star} stars`}
                    onClick={() => setRating(star)}
                    className={`p-1 rounded transition-colors cursor-pointer ${
                      star <= rating ? 'text-amber-500' : 'text-slate-300'
                    }`}
                  >
                    <Star className="w-5 h-5 fill-current" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="rev-quote" className="block text-xs font-medium text-slate-700 mb-1.5">
              Your Experience *
            </label>
            <textarea
              id="rev-quote"
              rows={4}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="Share how StackSoul live batches, diagrams, projects, or interview prep helped you..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#F7F9FC] border border-slate-200 rounded-lg focus:outline-none focus:border-[#0F766E] focus:bg-white resize-none"
            />
            {errors.quote && <p className="text-xs text-red-600 mt-1">{errors.quote}</p>}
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
            {isSubmitting ? 'Publishing...' : 'Publish Review'}
          </button>
        </form>
      </div>
    </div>
  );
}

interface ArticleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreAws: () => void;
}

export function ArticleModal({ isOpen, onClose, onExploreAws }: ArticleModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="article-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl relative max-h-[90vh] overflow-y-auto space-y-5"
      >
        <button
          type="button"
          aria-label="Close article reader"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg text-slate-500 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-2 pr-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#0F766E]">
            <span>{FEATURED_ARTICLE.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>{FEATURED_ARTICLE.date}</span>
            <span aria-hidden="true">·</span>
            <span>{FEATURED_ARTICLE.regionCode}</span>
          </div>
          <h2 id="article-modal-title" className="font-display text-2xl font-bold text-[#0F172A] leading-snug">
            {FEATURED_ARTICLE.title}
          </h2>
        </div>

        <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
          {FEATURED_ARTICLE.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#0F172A] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onExploreAws();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg transition-colors cursor-pointer"
          >
            <span>Explore AWS Training</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

interface TestimonialDetailModalProps {
  testimonial: Testimonial | null;
  onClose: () => void;
}

export function TestimonialDetailModal({ testimonial, onClose }: TestimonialDetailModalProps) {
  useEffect(() => {
    if (!testimonial) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [testimonial, onClose]);

  if (!testimonial) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="testimonial-modal-name"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl relative space-y-5"
      >
        <button
          type="button"
          aria-label="Close testimonial"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg text-slate-500 hover:bg-slate-100 inline-flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3.5 pr-8">
          <span
            aria-hidden="true"
            className="w-11 h-11 rounded-xl bg-[#0F172A] text-white font-mono text-sm font-semibold inline-flex items-center justify-center shrink-0"
          >
            {testimonial.initials}
          </span>
          <div>
            <h3 id="testimonial-modal-name" className="font-display text-lg font-bold text-[#0F172A]">
              {testimonial.name}
            </h3>
            <p className="text-xs font-mono text-slate-500">
              {testimonial.role} <span aria-hidden="true">·</span> {testimonial.course}
            </p>
          </div>
        </div>

        <p className="text-base text-slate-700 leading-relaxed">“{testimonial.quote}”</p>
      </div>
    </div>
  );
}
