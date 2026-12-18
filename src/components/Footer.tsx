import { COURSES, INSTITUTE_CONTACT } from '../data/instituteData';
import { StackSoulLogo } from './StackSoulLogo';

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateCourse: (slug: string) => void;
  onOpenBrandDeck: () => void;
}

export function Footer({ onNavigateHome, onNavigateCourse, onOpenBrandDeck }: FooterProps) {
  const whatsappUrl = `https://wa.me/${INSTITUTE_CONTACT.whatsappNumber}`;

  return (
    <footer className="bg-white border-t border-slate-900/[0.08] text-slate-600">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-3 space-y-4">
            <a
              href="/"
              aria-label="StackUpgrade Home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="inline-block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E]"
            >
              <StackSoulLogo size="footer" />
            </a>
            <p className="text-sm text-slate-600 leading-relaxed">
              Get Skilled. Master Your Passion. Widely researched, cherry picked and industry
              approved IT courses with real-time projects and online batches.
            </p>
            <div className="text-xs font-mono text-[#0F172A]">{INSTITUTE_CONTACT.trainedStat}</div>

            <div className="flex items-center gap-4 pt-1 text-xs font-medium text-slate-600">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StackUpgrade on LinkedIn"
                className="hover:text-[#0F766E] transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StackUpgrade on Instagram"
                className="hover:text-[#0F766E] transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with StackUpgrade on WhatsApp"
                className="hover:text-[#0F766E] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="md:col-span-5 space-y-3">
            <h2 className="font-display text-sm font-bold text-[#0F172A]">Courses</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <a
                    href={`/courses/${course.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateCourse(course.slug);
                    }}
                    className="hover:text-[#0F766E] transition-colors"
                  >
                    {course.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-bold text-[#0F172A]">Explore</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome();
                  }}
                  className="hover:text-[#0F766E] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#why-choose"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('why-choose');
                  }}
                  className="hover:text-[#0F766E] transition-colors"
                >
                  Get Skilled
                </a>
              </li>
              <li>
                <a
                  href="/#corporate-training"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('corporate-training');
                  }}
                  className="hover:text-[#0F766E] transition-colors"
                >
                  Corporate Training
                </a>
              </li>
              <li>
                <a
                  href="/#testimonials"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('testimonials');
                  }}
                  className="hover:text-[#0F766E] transition-colors"
                >
                  Student Testimonials
                </a>
              </li>
              <li>
                <a
                  href="/#branches"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('branches');
                  }}
                  className="hover:text-[#0F766E] transition-colors"
                >
                  Branches
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome('contact');
                  }}
                  className="hover:text-[#0F766E] transition-colors"
                >
                  Contact &amp; Enquiry
                </a>
              </li>
              <li>
                <a
                  href="/brand-deck"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenBrandDeck();
                  }}
                  className="hover:text-[#0F766E] transition-colors"
                >
                  Why StackUpgrade &amp; Logo PPT
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-bold text-[#0F172A]">Contact &amp; Branches</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={INSTITUTE_CONTACT.phoneHref}
                  className="font-mono hover:text-[#0F766E] transition-colors"
                >
                  {INSTITUTE_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={INSTITUTE_CONTACT.emailHref}
                  className="font-mono hover:text-[#0F766E] transition-colors break-all"
                >
                  {INSTITUTE_CONTACT.email}
                </a>
              </li>
              <li className="text-xs text-slate-600 leading-relaxed pt-1">
                <span className="font-semibold text-[#0F172A]">Hyderabad:</span> Miyapur
                (Corporate Office), KPHB, Ameerpet, Dilsukhnagar
              </li>
              <li className="text-xs text-slate-600 leading-relaxed">
                <span className="font-semibold text-[#0F172A]">Branches:</span> Mumbai · Bengaluru
                · Chennai · Hyderabad · Pune
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-900/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© 2026 StackUpgrade. All rights reserved.</p>
          <p>Online classes with batches · Real time projects, Interviews and Job Support</p>
        </div>
      </div>
    </footer>
  );
}
