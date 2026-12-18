import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { COURSES, INITIAL_TESTIMONIALS, Testimonial } from './data/instituteData';
import { fetchReviews, mergeTestimonials } from './utils/apiClient';
import { isBrandDeckRoute, parseCourseSlugFromPath } from './utils/validation';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EcosystemMarquee } from './components/EcosystemMarquee';
import { CoursesSection } from './components/CoursesSection';
import { JourneySection } from './components/JourneySection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { CorporateAndInsightSection } from './components/CorporateAndInsightSection';
import { ContactAndCtaSection } from './components/ContactAndCtaSection';
import { CourseDetailPage } from './components/CourseDetailPage';
import { BrandDeckPage } from './components/BrandDeckPage';
import {
  ArticleModal,
  EnquireModal,
  ReviewModal,
  TestimonialDetailModal,
} from './components/Modals';
import { SupportWidget } from './components/SupportWidget';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    parseCourseSlugFromPath(window.location.pathname)
  );
  const [showBrandDeck, setShowBrandDeck] = useState<boolean>(() =>
    isBrandDeckRoute(window.location.pathname)
  );
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);

  const [enquireModal, setEnquireModal] = useState<{ open: boolean; course?: string }>({
    open: false,
  });
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [articleModalOpen, setArticleModalOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setActiveSlug(parseCourseSlugFromPath(window.location.pathname));
      setShowBrandDeck(isBrandDeckRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    let active = true;
    fetchReviews().then((persisted) => {
      if (active && persisted.length > 0) {
        setTestimonials((prev) => mergeTestimonials(persisted, prev));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleNavigateHome = (sectionId?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setActiveSlug(null);
    setShowBrandDeck(false);
    if (sectionId) {
      scrollToSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateCourse = (slug: string) => {
    const validCourse = COURSES.find((c) => c.slug === slug);
    const targetSlug = validCourse ? validCourse.slug : COURSES[0].slug;
    window.history.pushState({}, '', `/courses/${targetSlug}`);
    setShowBrandDeck(false);
    setActiveSlug(targetSlug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBrandDeck = () => {
    window.history.pushState({}, '', '/brand-deck');
    setActiveSlug(null);
    setShowBrandDeck(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCourse = activeSlug
    ? COURSES.find((c) => c.slug === activeSlug) || COURSES[0]
    : null;

  const handleAddReview = (newReview: Testimonial) => {
    setTestimonials((prev) => [newReview, ...prev]);
  };

  const openEnquireModal = (course?: string) => {
    setEnquireModal({ open: true, course });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
        <Navbar
          activeSlug={activeSlug}
          onNavigateHome={handleNavigateHome}
          onNavigateCourse={handleNavigateCourse}
          onOpenEnquire={openEnquireModal}
        />

        <main className="flex-1">
          {showBrandDeck ? (
            <BrandDeckPage
              onBackHome={() => handleNavigateHome()}
              onOpenEnquire={() => openEnquireModal()}
            />
          ) : activeCourse ? (
            <CourseDetailPage
              course={activeCourse}
              onBackHome={() => handleNavigateHome('trending-courses')}
              onNavigateCourse={handleNavigateCourse}
              onOpenEnquire={openEnquireModal}
            />
          ) : (
            <>
              <HeroSection
                onExploreCourses={() => scrollToSection('trending-courses')}
                onNavigateCourse={handleNavigateCourse}
                onOpenEnquire={openEnquireModal}
              />
              <EcosystemMarquee onJumpToSection={scrollToSection} />
              <CoursesSection
                onNavigateCourse={handleNavigateCourse}
                onOpenEnquire={openEnquireModal}
                onConnectClick={() => scrollToSection('contact')}
              />
              <JourneySection onOpenEnquire={() => openEnquireModal()} />
              <WhyChooseSection
                onOpenEnquire={() => openEnquireModal()}
                onJumpToTestimonials={() => scrollToSection('testimonials')}
                onNavigateCourse={handleNavigateCourse}
                onOpenBrandDeck={handleOpenBrandDeck}
              />
              <TestimonialsSection
                testimonials={testimonials}
                onOpenWriteReview={() => setReviewModalOpen(true)}
                onOpenEnquire={() => openEnquireModal()}
                onSelectTestimonial={(item) => setSelectedTestimonial(item)}
              />
              <CorporateAndInsightSection
                onOpenArticle={() => setArticleModalOpen(true)}
                onNavigateCourse={handleNavigateCourse}
              />
              <ContactAndCtaSection onOpenEnquire={() => openEnquireModal()} />
            </>
          )}
        </main>

        <Footer
          onNavigateHome={handleNavigateHome}
          onNavigateCourse={handleNavigateCourse}
          onOpenBrandDeck={handleOpenBrandDeck}
        />

        <SupportWidget onOpenEnquire={() => openEnquireModal()} />

        <EnquireModal
          isOpen={enquireModal.open}
          defaultCourse={enquireModal.course}
          onClose={() => setEnquireModal({ open: false })}
        />
        <ReviewModal
          isOpen={reviewModalOpen}
          onClose={() => setReviewModalOpen(false)}
          onAddReview={handleAddReview}
        />
        <ArticleModal
          isOpen={articleModalOpen}
          onClose={() => setArticleModalOpen(false)}
          onExploreAws={() => handleNavigateCourse('aws-devops')}
        />
        <TestimonialDetailModal
          testimonial={selectedTestimonial}
          onClose={() => setSelectedTestimonial(null)}
        />
      </div>
    </MotionConfig>
  );
}
