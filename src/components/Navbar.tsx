import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { COURSES, CourseProgram } from '../data/instituteData';
import { StackSoulLogo } from './StackSoulLogo';

interface NavbarProps {
  activeSlug: string | null;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCourse: (slug: string) => void;
  onOpenEnquire: (defaultCourse?: string) => void;
}

export function Navbar({
  activeSlug,
  onNavigateHome,
  onNavigateCourse,
  onOpenEnquire,
}: NavbarProps) {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCoursesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCoursesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSelectCourse = (course: CourseProgram) => {
    setCoursesOpen(false);
    setMobileMenuOpen(false);
    onNavigateCourse(course.slug);
  };

  const handleSectionLink = (sectionId?: string) => {
    setCoursesOpen(false);
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="/"
          aria-label="StackSoul Home"
          onClick={(e) => {
            e.preventDefault();
            handleSectionLink();
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E]"
        >
          <StackSoulLogo size="header" />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={() => handleSectionLink()}
            className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
              activeSlug === null
                ? 'text-[#0F172A] border-[#0F766E]'
                : 'text-slate-600 border-transparent hover:text-[#0F766E]'
            }`}
          >
            Home
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={coursesOpen}
              aria-haspopup="true"
              onClick={() => setCoursesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                activeSlug !== null
                  ? 'text-[#0F766E] border-[#0F766E]'
                  : 'text-slate-600 border-transparent hover:text-[#0F766E]'
              }`}
            >
              <span>Courses</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  coursesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {coursesOpen && (
                <motion.div
                  role="menu"
                  aria-label="Training Programs"
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 mt-3 w-80 bg-white border border-slate-200 rounded-xl shadow-xl p-2 z-50"
                >
                  <div className="px-3 py-2 text-xs font-mono text-slate-500 border-b border-slate-100 mb-1">
                    All Training Programs
                  </div>
                  {COURSES.map((course) => (
                    <button
                      key={course.slug}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelectCourse(course)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        activeSlug === course.slug
                          ? 'bg-teal-50 text-[#0F766E]'
                          : 'hover:bg-teal-50/60 text-[#0F172A]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{course.title}</div>
                        <div className="text-xs text-slate-500 truncate">{course.vendorLabel}</div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => handleSectionLink('why-choose')}
            className="text-sm font-medium text-slate-600 hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            Get Skilled
          </button>

          <button
            type="button"
            onClick={() => handleSectionLink('corporate-training')}
            className="text-sm font-medium text-slate-600 hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            Corporate Training
          </button>

          <button
            type="button"
            onClick={() => handleSectionLink('contact')}
            className="text-sm font-medium text-slate-600 hover:text-[#0F766E] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenEnquire()}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            Enquire Now
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-4">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleSectionLink()}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-teal-50 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('why-choose')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-teal-50 cursor-pointer"
            >
              Get Skilled
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('corporate-training')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-teal-50 cursor-pointer"
            >
              Corporate Training
            </button>
            <button
              type="button"
              onClick={() => handleSectionLink('contact')}
              className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-teal-50 cursor-pointer"
            >
              Contact
            </button>
          </div>
          <div className="border-t border-slate-100 pt-3">
            <div className="px-3 pb-2 text-xs font-medium text-slate-500">All Training Programs</div>
            <div className="grid grid-cols-1 gap-1">
              {COURSES.map((course) => (
                <button
                  key={course.slug}
                  type="button"
                  onClick={() => handleSelectCourse(course)}
                  className="text-left px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-teal-50 flex items-center justify-between cursor-pointer"
                >
                  <span className="font-medium">{course.title}</span>
                  <span className="text-xs text-[#0F766E] font-medium">{course.shortName}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
