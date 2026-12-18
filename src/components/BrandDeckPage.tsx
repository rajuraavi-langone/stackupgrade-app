import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  LayoutGrid,
  MonitorPlay,
} from 'lucide-react';
import { BRAND_DECK_SLIDES, BrandDeckSlide } from '../data/brandDeckSlides';

interface BrandDeckPageProps {
  onBackHome: () => void;
  onOpenEnquire: () => void;
}

function SlideImage({
  src,
  alt,
  className = '',
  contain = false,
}: {
  src: string;
  alt: string;
  className?: string;
  contain?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-slate-800/80 text-slate-300 text-xs font-mono p-4 text-center ${className}`}
      >
        {alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${contain ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );
}

function SlideCanvas({ slide }: { slide: BrandDeckSlide }) {
  const isDark = slide.theme === 'dark';

  return (
    <div
      className={`w-full rounded-2xl border overflow-hidden shadow-lg transition-colors ${
        isDark
          ? 'bg-[#0B1528] text-white border-slate-800'
          : 'bg-[#F7F9FC] text-[#0F172A] border-slate-200/90'
      }`}
    >
      <div className="p-6 sm:p-8 lg:p-10 min-h-[540px] flex flex-col justify-between gap-6">
        {slide.layout === 'cover' ? (
          <div className="flex-1 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                {slide.secondaryImageUrl && (
                  <div className="inline-flex items-center bg-white rounded-xl px-4 py-2.5 border border-slate-200/90 shadow-xs">
                    <SlideImage
                      src={slide.secondaryImageUrl}
                      alt={slide.secondaryImageAlt || 'StackUpgrade logo'}
                      contain
                      className="h-10 sm:h-12 w-auto"
                    />
                  </div>
                )}
                <div className="space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#2DD4BF] font-semibold">
                    {slide.kicker}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-balance leading-[1.08]">
                    {slide.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                    {slide.subtitle}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden border border-white/15 aspect-[16/10] bg-slate-900">
                  <SlideImage
                    src={slide.imageUrl}
                    alt={slide.imageAlt}
                    className="w-full h-full object-top"
                  />
                </div>
              </div>
            </div>

            {slide.stats && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
                {slide.stats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className="bg-[#13223F] border border-slate-700/70 rounded-xl p-4 space-y-1"
                  >
                    <div
                      className={`font-display text-xl sm:text-2xl font-extrabold tabular-nums ${
                        idx === 1 ? 'text-[#FBBF24]' : 'text-[#2DD4BF]'
                      }`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-300">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-between gap-6">
            <div className="space-y-1.5 max-w-4xl">
              <p
                className={`text-xs font-mono uppercase tracking-wider font-semibold ${
                  isDark ? 'text-[#2DD4BF]' : 'text-[#0F766E]'
                }`}
              >
                {slide.kicker}
              </p>
              <h2
                className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance ${
                  isDark ? 'text-white' : 'text-[#0F172A]'
                }`}
              >
                {slide.title}
              </h2>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {slide.subtitle}
              </p>
            </div>

            {slide.layout === 'pillars' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[260px]">
                  <SlideImage src={slide.imageUrl} alt={slide.imageAlt} className="w-full h-full" />
                </div>
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {slide.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-2"
                    >
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
                          {item.label}
                        </div>
                        <h3 className="font-display text-base font-bold text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {slide.layout === 'programs' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 space-y-3.5">
                  {slide.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 space-y-1.5"
                    >
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#0F766E] font-semibold">
                        {item.label}
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-5 flex flex-col gap-3.5">
                  <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[16/9] bg-slate-900">
                    <SlideImage src={slide.imageUrl} alt={slide.imageAlt} className="w-full h-full" />
                  </div>
                  {slide.secondaryImageUrl && (
                    <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[16/9] bg-slate-900">
                      <SlideImage
                        src={slide.secondaryImageUrl}
                        alt={slide.secondaryImageAlt || 'Cloud architecture lab'}
                        className="w-full h-full"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {slide.layout === 'logo-anatomy' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col items-center justify-center gap-5">
                  <SlideImage
                    src={slide.imageUrl}
                    alt={slide.imageAlt}
                    contain
                    className="w-full max-w-[340px] h-auto"
                  />
                  <div className="text-center space-y-1 pt-2 border-t border-slate-100 w-full">
                    <div className="text-xs font-mono font-semibold text-[#0F172A]">
                      3D Stacked Layers · Graduation Cap · Growth Arrow
                    </div>
                    <div className="text-xs text-slate-500">
                      Official StackUpgrade Identity Emblem
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-7 space-y-3">
                  {slide.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="bg-[#13223F] border border-slate-700/70 rounded-xl p-4 space-y-1"
                    >
                      <div className="text-xs font-mono text-[#FBBF24] font-semibold">
                        {item.label} · {item.title}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(slide.layout === 'logo-colors' || slide.layout === 'site-colors') && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(slide.colorTokens || []).map((token) => (
                    <div
                      key={token.hex + token.name}
                      className="bg-white border border-slate-200/90 rounded-xl p-4 flex flex-col justify-between gap-3"
                    >
                      <div
                        className="rounded-lg px-3.5 py-3 flex items-center justify-between border border-slate-200/80"
                        style={{ backgroundColor: token.hex }}
                      >
                        <span
                          className={`font-display text-sm font-bold ${
                            token.textLight ? 'text-white' : 'text-[#0F172A]'
                          }`}
                        >
                          {token.name}
                        </span>
                        <span
                          className={`text-xs font-mono font-semibold ${
                            token.textLight ? 'text-white/90' : 'text-slate-700'
                          }`}
                        >
                          {token.hex}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <div className="text-[11px] font-mono text-[#0F766E] font-semibold">
                          {token.partUsed}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{token.indicates}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-4 flex flex-col gap-4">
                  {slide.layout === 'logo-colors' ? (
                    <>
                      <div className="bg-white border border-slate-200/90 rounded-xl p-5 flex items-center justify-center">
                        <SlideImage
                          src={slide.imageUrl}
                          alt={slide.imageAlt}
                          contain
                          className="h-16 w-auto"
                        />
                      </div>
                      {slide.secondaryImageUrl && (
                        <div className="flex-1 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[180px]">
                          <SlideImage
                            src={slide.secondaryImageUrl}
                            alt={slide.secondaryImageAlt || 'Cloud lab'}
                            className="w-full h-full"
                          />
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex-1 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[260px]">
                      <SlideImage
                        src={slide.imageUrl}
                        alt={slide.imageAlt}
                        className="w-full h-full"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {slide.layout === 'delivery' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-6 space-y-3.5">
                  {slide.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="bg-[#13223F] border border-slate-700/70 rounded-xl p-4 sm:p-5 space-y-1.5"
                    >
                      <div className="text-xs font-mono text-[#2DD4BF] font-semibold uppercase tracking-wider">
                        {item.label}
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-6 flex flex-col gap-3.5">
                  <div className="rounded-xl overflow-hidden border border-white/15 aspect-[16/9] bg-slate-900">
                    <SlideImage src={slide.imageUrl} alt={slide.imageAlt} className="w-full h-full" />
                  </div>
                  {slide.secondaryImageUrl && (
                    <div className="rounded-xl overflow-hidden border border-white/15 aspect-[16/9] bg-slate-900">
                      <SlideImage
                        src={slide.secondaryImageUrl}
                        alt={slide.secondaryImageAlt || 'Hyderabad campus'}
                        className="w-full h-full"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {slide.layout === 'outcomes' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  <div className="lg:col-span-7 space-y-3">
                    {slide.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="bg-white border border-slate-200/90 rounded-xl p-4 space-y-1"
                      >
                        <div className="text-xs font-mono font-semibold text-[#0F766E]">
                          {item.label} · {item.title}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[210px]">
                    <SlideImage src={slide.imageUrl} alt={slide.imageAlt} className="w-full h-full" />
                  </div>
                </div>

                {slide.stats && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {slide.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="bg-[#0F1E3D] text-white border border-slate-800 rounded-xl p-4 space-y-1"
                      >
                        <div className="font-mono text-sm font-semibold text-[#2DD4BF] break-all">
                          {stat.value}
                        </div>
                        <div className="text-xs text-slate-300">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div
          className={`pt-4 border-t flex flex-wrap items-center justify-between gap-2 text-xs ${
            isDark ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-500'
          }`}
        >
          <span>StackUpgrade · Get Skilled. Master Your Passion. · stackupgrade@gmail.com</span>
          <span
            className={`font-mono font-semibold tabular-nums ${
              isDark ? 'text-[#2DD4BF]' : 'text-[#0F766E]'
            }`}
          >
            0{slide.pageNumber} / 08
          </span>
        </div>
      </div>
    </div>
  );
}

export function BrandDeckPage({ onBackHome, onOpenEnquire }: BrandDeckPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'grid'>('single');
  const stageRef = useRef<HTMLDivElement>(null);

  const activeSlide = BRAND_DECK_SLIDES[activeIndex] || BRAND_DECK_SLIDES[0];

  const selectSlide = (idx: number) => {
    setActiveIndex(idx);
    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (viewMode !== 'single') return;
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => Math.min(BRAND_DECK_SLIDES.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [viewMode]);

  return (
    <div className="bg-white py-10 sm:py-12 border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
          <div className="space-y-2">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-600 hover:text-[#0F766E] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </button>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                Why Choose StackUpgrade &amp; Logo Color Guide
              </h1>
              <span className="text-xs font-mono text-[#0F766E] font-semibold">8-Page PPT</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Presentation view mode"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'single'}
                onClick={() => setViewMode('single')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  viewMode === 'single'
                    ? 'bg-white text-[#0F172A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                <MonitorPlay className="w-3.5 h-3.5" />
                <span>Slide View</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#0F172A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>All 8 Pages</span>
              </button>
            </div>

            <a
              href="/api/brand-deck.pdf"
              download="StackUpgrade-Why-Choose-and-Logo-Guide.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg shadow-xs transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF (.pdf)</span>
            </a>

            <a
              href="/api/brand-deck.pptx"
              download="StackUpgrade-Why-Choose-and-Logo-Guide.pptx"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-[#0F766E]" />
              <span>Download PowerPoint (.pptx)</span>
            </a>
          </div>
        </div>

        {viewMode === 'single' ? (
          <div ref={stageRef} className="space-y-6 scroll-mt-24">
            <SlideCanvas slide={activeSlide} />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-[#F7F9FC] hover:bg-slate-200/70 disabled:opacity-45 border border-slate-200 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <span className="text-xs font-mono font-semibold text-slate-600 px-2 tabular-nums">
                  Page {activeSlide.pageNumber} of 8
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => Math.min(BRAND_DECK_SLIDES.length - 1, prev + 1))
                  }
                  disabled={activeIndex === BRAND_DECK_SLIDES.length - 1}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-[#F7F9FC] hover:bg-slate-200/70 disabled:opacity-45 border border-slate-200 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenEnquire}
                className="text-xs font-semibold text-[#0F766E] hover:text-[#115E59] transition-colors cursor-pointer"
              >
                Need a custom corporate walkthrough? Request Callback
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 pt-2">
              {BRAND_DECK_SLIDES.map((s, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={s.pageNumber}
                    type="button"
                    onClick={() => selectSlide(idx)}
                    className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#0F1E3D] text-white border-[#0F766E] shadow-sm'
                        : 'bg-[#F7F9FC] text-[#0F172A] border-slate-200 hover:border-teal-300'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-mono font-semibold tabular-nums ${
                        selected ? 'text-[#2DD4BF]' : 'text-[#0F766E]'
                      }`}
                    >
                      0{s.pageNumber}
                    </div>
                    <div className="text-xs font-semibold mt-1 line-clamp-2">{s.title}</div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BRAND_DECK_SLIDES.map((s, idx) => (
              <div
                key={s.pageNumber}
                className="bg-[#F7F9FC] border border-slate-200/90 rounded-2xl p-4 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div
                    className={`aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 relative ${
                      s.imageUrl.endsWith('.png') ? 'bg-white p-5 flex items-center justify-center' : 'bg-slate-900'
                    }`}
                  >
                    <SlideImage
                      src={s.imageUrl}
                      alt={s.imageAlt}
                      contain={s.imageUrl.endsWith('.png')}
                      className={s.imageUrl.endsWith('.png') ? 'w-full h-full' : 'w-full h-full'}
                    />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono text-[#0F766E] font-semibold">
                      Page 0{s.pageNumber} · {s.kicker.replace(/^0\d\s·\s/, '')}
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#0F172A]">{s.title}</h2>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {s.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200/80">
                  {s.colorTokens ? (
                    <div className="flex items-center gap-1.5">
                      {s.colorTokens.map((t) => (
                        <span
                          key={t.hex}
                          title={`${t.name} (${t.hex})`}
                          className="w-4 h-4 rounded-sm border border-slate-300 inline-block"
                          style={{ backgroundColor: t.hex }}
                        />
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs font-mono text-slate-500">
                      {s.highlights.length} sections
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setViewMode('single');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-[#0F766E] hover:text-[#115E59] cursor-pointer"
                  >
                    Inspect Slide
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
