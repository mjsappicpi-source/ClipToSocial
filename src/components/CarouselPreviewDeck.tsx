import { useState } from 'react';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import type { CarouselSample } from '../data/siteData';

interface CarouselPreviewDeckProps {
  sample: CarouselSample;
  compact?: boolean;
}

export default function CarouselPreviewDeck({
  sample,
  compact = false,
}: CarouselPreviewDeckProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const totalSlides = sample.slides.length;
  const activeSlide = sample.slides[slideIndex];
  const hasPerSlideArtwork = Boolean(activeSlide.imageSrc);
  const currentImageSrc = activeSlide.imageSrc || sample.imageSrc;
  const currentImageAlt = activeSlide.imageAlt || sample.imageAlt;
  const isImageFailed = Boolean(failedImages[slideIndex]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col w-full">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#07090E] border border-white/15 shadow-2xl flex items-center justify-center">
        {!isImageFailed ? (
          <img
            src={currentImageSrc}
            alt={currentImageAlt}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({
                ...prev,
                [slideIndex]: true,
              }))
            }
            className={`w-full h-full select-none ${
              hasPerSlideArtwork ? 'object-contain' : 'object-cover'
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#121B2E] via-[#0B1220] to-[#1D283E]">
            <Layers className="w-10 h-10 text-slate-400 mb-3" />
            <p className="font-serif text-lg text-white">{activeSlide.headline}</p>
            <p className="text-xs text-slate-400 mt-1">{sample.businessType}</p>
          </div>
        )}

        {!hasPerSlideArtwork && (
          <>
            {/* Measured readability scrim */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
                slideIndex === 0
                  ? 'bg-gradient-to-t from-black/85 via-black/40 to-black/35'
                  : 'bg-gradient-to-t from-[#0B1220]/95 via-[#0B1220]/75 to-[#0B1220]/55'
              }`}
            />

            {/* Top bar */}
            <div className="absolute top-0 inset-x-0 p-4 flex items-center justify-between gap-2 z-10">
              <span className="text-[11px] font-medium text-white/90 truncate">
                {sample.businessType}
              </span>
              <span className="text-xs font-semibold text-white tabular-nums shrink-0">
                {slideIndex + 1} / {totalSlides}
              </span>
            </div>

            {/* Slide content */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 z-10 flex flex-col gap-3">
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-rose-300">
                  {activeSlide.kicker}
                </p>
                <h4
                  className={`font-serif font-semibold text-white leading-snug ${
                    compact ? 'text-base sm:text-lg' : 'text-xl sm:text-2xl'
                  }`}
                >
                  {activeSlide.headline}
                </h4>
                <p className={`text-slate-200 leading-relaxed ${compact ? 'text-xs' : 'text-sm'}`}>
                  {activeSlide.body}
                </p>
              </div>

              {/* Slide controls */}
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/15">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Carousel slides">
                  {sample.slides.map((slide, idx) => (
                    <button
                      key={slide.slideNumber}
                      type="button"
                      role="tab"
                      aria-selected={idx === slideIndex}
                      aria-label={`View slide ${slide.slideNumber}`}
                      onClick={() => setSlideIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === slideIndex ? 'w-6 bg-[#A3152E]' : 'w-2.5 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="inline-flex items-center justify-center w-8 h-8 rounded bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#A3152E] hover:bg-[#871125] text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Clean pagination bar below pre-designed carousel artwork */}
      {hasPerSlideArtwork && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Carousel slides">
            {sample.slides.map((slide, idx) => (
              <button
                key={slide.slideNumber}
                type="button"
                role="tab"
                aria-selected={idx === slideIndex}
                aria-label={`View slide ${slide.slideNumber}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === slideIndex ? 'w-6 bg-[#A3152E]' : 'w-2.5 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 tabular-nums mr-1">
              {slideIndex + 1} / {totalSlides}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous carousel slide"
              className="inline-flex items-center justify-center w-8 h-8 rounded bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next carousel slide"
              className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#A3152E] hover:bg-[#871125] text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {!compact && (
        <div className="mt-4 space-y-1.5">
          <h3 className="font-serif text-xl font-semibold text-white">{sample.title}</h3>
          <p className="text-xs text-slate-400">{sample.platforms}</p>
          <p className="text-sm text-slate-300 leading-relaxed">{sample.captionPreview}</p>
        </div>
      )}
    </div>
  );
}
