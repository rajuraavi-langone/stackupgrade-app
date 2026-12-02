import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { COURSES, CourseCategory, CourseProgram } from '../data/instituteData';
import { CourseArtwork } from './CourseArtwork';

interface CoursesSectionProps {
  onNavigateCourse: (slug: string) => void;
  onOpenEnquire: (defaultCourse?: string) => void;
  onConnectClick: () => void;
}

const FILTERS: { id: 'all' | CourseCategory; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'cloud-devops', label: 'Cloud & DevOps' },
  { id: 'software-fullstack', label: 'Software & Full Stack' },
  { id: 'enterprise-erp', label: 'Enterprise ERP' },
];

export function CoursesSection({
  onNavigateCourse,
  onOpenEnquire,
  onConnectClick,
}: CoursesSectionProps) {
  const [filter, setFilter] = useState<'all' | CourseCategory>('all');

  const visibleCourses =
    filter === 'all' ? COURSES : COURSES.filter((course) => course.category === filter);

  return (
    <section id="trending-courses" className="py-20 bg-[#F7F9FC] border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 lg:max-w-xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
              <span>Trending Courses</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-slate-500 tabular-nums">
                {visibleCourses.length} {visibleCourses.length === 1 ? 'Program' : 'Programs'}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] text-balance">
              Widely Researched, Cherry Picked &amp; Industry Approved Courses
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter training programs"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-slate-200/80 rounded-lg shrink-0 max-w-full"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F766E] text-white shadow-xs'
                      : 'text-slate-700 hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleCourses.map((course: CourseProgram, idx) => {
              const isSpotlightLast = filter === 'all' && idx === visibleCourses.length - 1;
              return (
                <motion.article
                  key={course.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.24, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                  className={`group bg-white border border-slate-200/90 hover:border-teal-300 rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/[0.06] ${
                    isSpotlightLast ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div
                    className={
                      isSpotlightLast
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center'
                        : 'space-y-4'
                    }
                  >
                    <div className={isSpotlightLast ? 'lg:col-span-4' : ''}>
                      <CourseArtwork
                        slug={course.slug}
                        shortName={course.shortName}
                        vendorLabel={course.vendorLabel}
                      />
                    </div>

                    <div className={isSpotlightLast ? 'lg:col-span-5 space-y-3' : 'space-y-4'}>
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-mono text-slate-500">
                        <span className="whitespace-nowrap shrink-0 text-[#0F766E] font-semibold">
                          {course.duration}
                        </span>
                        <span className="text-slate-500">{course.level}</span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="font-display text-xl font-bold text-[#0F172A] group-hover:text-[#0F766E] transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{course.tagline}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-slate-500 pt-1">
                        {course.tools.slice(0, 4).map((tool, tIdx) => (
                          <span key={tool} className="inline-flex items-center gap-2">
                            <span className="text-slate-700">{tool}</span>
                            {tIdx < 3 && (
                              <span aria-hidden="true" className="text-slate-300">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    {isSpotlightLast ? (
                      <div className="lg:col-span-3 flex flex-col justify-between gap-4 lg:border-l lg:border-slate-100 lg:pl-6">
                        <ul className="space-y-2">
                          {course.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                              <Check className="w-3.5 h-3.5 text-[#0F766E] mt-0.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                          <button
                            type="button"
                            onClick={() => onNavigateCourse(course.slug)}
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-white bg-[#0F1E3D] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <span>Go to Program</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenEnquire(course.title)}
                            className="px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] bg-teal-50 hover:bg-teal-100 border border-teal-200/70 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Enquire / Syllabus
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {!isSpotlightLast && (
                    <div className="space-y-4 mt-4">
                      <ul className="space-y-1.5 pt-3 border-t border-slate-100">
                        {course.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                            <Check className="w-3.5 h-3.5 text-[#0F766E] mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-slate-100 flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onNavigateCourse(course.slug)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-white bg-[#0F1E3D] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <span>Go to Program</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenEnquire(course.title)}
                          className="px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] bg-teal-50 hover:bg-teal-100 border border-teal-200/70 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Enquire / Syllabus
                        </button>
                      </div>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Guidance Row */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-200/80">
          <p className="text-sm text-slate-600">
            Not sure which track aligns best with your background? Speak directly with an academic counselor.
          </p>
          <button
            type="button"
            onClick={onConnectClick}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F766E] hover:text-[#115E59] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Connect With Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
