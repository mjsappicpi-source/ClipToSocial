import { useRef, useState } from 'react';
import {
  Bookmark,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplet,
  Gem,
  Heart,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
} from 'lucide-react';

const SLIDES = [
  { id: 'slide-1', label: 'Your car deserves more than a wash' },
  { id: 'slide-2', label: 'Detail every inch' },
  { id: 'slide-3', label: 'Restore the showroom gloss' },
  { id: 'slide-4', label: 'Protection that shines' },
  { id: 'slide-5', label: 'Ready for the ultimate detail' },
] as const;

export default function HeroInstagramCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const goToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
    setActiveIndex(clamped);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: clamped * trackRef.current.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeIndex && idx >= 0 && idx < SLIDES.length) {
      setActiveIndex(idx);
    }
  };

  return (
    <div className="w-full flex flex-col rounded-2xl bg-[#101829] border border-white/15 shadow-2xl overflow-hidden text-white select-none">
      {/* Instagram Post Header */}
      <div className="px-3.5 py-2.5 flex items-center justify-between border-b border-white/10 bg-[#0E1626] shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#F5C451] via-[#E1306C] to-[#833AB4] p-[1.5px] shrink-0">
            <span className="w-full h-full rounded-full bg-[#0B1220] flex items-center justify-center text-[9px] font-bold text-white">
              AD
            </span>
          </span>
          <div className="min-w-0 leading-tight">
            <p className="text-xs font-semibold text-white truncate">local.autodetailing</p>
            <p className="text-[10px] text-slate-400 truncate">Premium Auto Detailing</p>
          </div>
        </div>
        <MoreHorizontal className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
      </div>

      {/* 5-Slide Side-by-Side Horizontal Carousel Stage (4:5) */}
      <div className="relative aspect-[4/5] w-full bg-[#07090E]">
        {/* Dynamic Instagram slide counter badge */}
        <div
          aria-live="polite"
          className="absolute top-2.5 right-2.5 z-20 px-2 py-0.5 rounded-full bg-black/75 border border-white/15 text-[10px] font-semibold text-white tabular-nums pointer-events-none"
        >
          {activeIndex + 1}/{SLIDES.length}
        </div>

        {/* Side-by-side flex track of 5 equal 4:5 slides */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label="5-slide auto detailing Instagram carousel"
          className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* SLIDE 1 / 5 */}
          <article className="relative w-full h-full shrink-0 snap-start bg-[#06080D] flex flex-col justify-between overflow-hidden">
            {/* Background BMW sedan photo positioned in lower-mid frame */}
            <img
              src="/assets/carousel/photo_slide_1.jpg"
              alt="Black luxury sedan in detailing studio"
              className="absolute inset-x-0 bottom-[16%] w-full h-[46%] object-cover object-center pointer-events-none"
              draggable={false}
            />
            {/* Seamless top & bottom vignette blends */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#06080D] via-[#06080D]/35 to-[#06080D] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-[36%] h-[16%] bg-gradient-to-b from-[#06080D] to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-t from-[#06080D] via-[#06080D]/90 to-transparent pointer-events-none"
            />

            {/* Top Brand & Copy */}
            <div className="relative z-10 px-4 pt-3.5 space-y-1.5">
              <div className="space-y-0.5">
                <svg
                  viewBox="0 0 120 22"
                  className="w-24 h-4 text-[#F2BA49]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 16 C22 15, 30 7, 54 6 C72 5, 88 9, 108 15"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M36 7 C48 10, 68 11, 86 11"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
                <p className="text-[9px] font-bold tracking-[0.18em] text-[#F2BA49] uppercase">
                  — Premium Auto Detailing
                </p>
              </div>

              <h3 className="font-sans font-black italic uppercase leading-[0.98] tracking-tight text-[19px] sm:text-[21px] drop-shadow">
                <span className="block text-white">Your Car</span>
                <span className="block text-[#F2BA49]">Deserves More</span>
                <span className="block text-white">Than a Wash.</span>
              </h3>

              <p className="text-[10px] text-slate-200 leading-snug max-w-[185px]">
                Experience the difference with professional detailing.
              </p>
              <div className="w-16 h-[1.5px] bg-gradient-to-r from-[#F2BA49] to-transparent" />
            </div>

            {/* Bottom 3 Icon Pillars + Gold Swoosh */}
            <div className="relative z-10 px-3 pb-3 pt-2">
              <div className="grid grid-cols-3 divide-x divide-[#F2BA49]/50 text-center">
                <div className="px-1 flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#F2BA49]" />
                  <span className="text-[8.5px] leading-tight text-slate-100 font-medium">
                    Protect your paint
                  </span>
                </div>
                <div className="px-1 flex flex-col items-center gap-1">
                  <Sparkles className="w-4 h-4 text-[#F2BA49]" />
                  <span className="text-[8.5px] leading-tight text-slate-100 font-medium">
                    Keep it looking new
                  </span>
                </div>
                <div className="px-1 flex flex-col items-center gap-1">
                  <Gem className="w-4 h-4 text-[#F2BA49]" />
                  <span className="text-[8.5px] leading-tight text-slate-100 font-medium">
                    Increase its value
                  </span>
                </div>
              </div>
              <div className="mt-2 h-1 w-28 rounded-full bg-gradient-to-r from-[#F2BA49] via-[#E59E22] to-transparent" />
            </div>
          </article>

          {/* SLIDE 2 / 5 */}
          <article className="relative w-full h-full shrink-0 snap-start bg-[#06080D] flex flex-col justify-between overflow-hidden">
            {/* Top foam wash photo */}
            <div className="relative h-[45%] w-full overflow-hidden">
              <img
                src="/assets/carousel/photo_slide_2_top.jpg"
                alt="Foam cannon washing black sports car wheel and fender"
                className="w-full h-full object-cover object-center pointer-events-none"
                draggable={false}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#06080D]"
              />
            </div>

            {/* Middle Headline + Checkmarks */}
            <div className="relative z-10 px-4 -mt-5 space-y-2">
              <h3 className="font-sans font-black italic uppercase leading-[0.98] tracking-tight text-[21px] drop-shadow">
                <span className="block text-white">Detail</span>
                <span className="block text-[#F2BA49]">Every Inch.</span>
              </h3>

              <ul className="space-y-1 text-[11px] font-medium text-white">
                <li className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full border border-[#F2BA49] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-[#F2BA49]" />
                  </span>
                  <span>Deep Clean</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full border border-[#F2BA49] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-[#F2BA49]" />
                  </span>
                  <span>Safe &amp; Gentle</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full border border-[#F2BA49] flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-[#F2BA49]" />
                  </span>
                  <span>Professional Care</span>
                </li>
              </ul>
            </div>

            {/* Bottom 2 Side-by-Side Detail Photo Insets */}
            <div className="relative z-10 grid grid-cols-12 gap-1 px-2 pb-2 pt-1.5 h-[26%]">
              <div className="col-span-5 h-full rounded overflow-hidden border-t-2 border-[#F2BA49]">
                <img
                  src="/assets/carousel/photo_slide_2_wheel.jpg"
                  alt="Soft bristle wheel brush cleaning alloy spokes"
                  className="w-full h-full object-cover object-center pointer-events-none"
                  draggable={false}
                />
              </div>
              <div className="col-span-7 h-full rounded overflow-hidden border-t-2 border-[#F2BA49]">
                <img
                  src="/assets/carousel/photo_slide_2_towel.jpg"
                  alt="Gloved detailer buffing black hood with microfiber towel"
                  className="w-full h-full object-cover object-center pointer-events-none"
                  draggable={false}
                />
              </div>
            </div>
          </article>

          {/* SLIDE 3 / 5 */}
          <article className="relative w-full h-full shrink-0 snap-start bg-[#06080D] flex flex-col justify-end overflow-hidden">
            {/* Top machine polisher photo */}
            <img
              src="/assets/carousel/photo_slide_3.jpg"
              alt="Detailer machine polishing glossy black car paint with yellow foam pad"
              className="absolute inset-x-0 top-0 w-full h-[58%] object-cover object-center pointer-events-none"
              draggable={false}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-transparent via-[#06080D]/80 to-[#06080D] pointer-events-none"
            />

            {/* Lower Typographic Section */}
            <div className="relative z-10 px-4 pb-4 space-y-2.5">
              <h3 className="font-sans font-black italic uppercase leading-[0.98] tracking-tight text-[19px] sm:text-[20px] drop-shadow">
                <span className="block text-white">Restore</span>
                <span className="block text-white">The Showroom</span>
                <span className="block text-[#F2BA49] text-[24px]">Gloss.</span>
              </h3>

              {/* Gold curved accent line */}
              <svg viewBox="0 0 200 10" className="w-44 h-2.5 text-[#F2BA49]" aria-hidden="true">
                <path
                  d="M2 8 Q85 1 196 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>

              <ul className="space-y-1 text-[11px] font-medium text-white pl-1">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#F2BA49] stroke-[3] shrink-0" />
                  <span>Paint Correction</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#F2BA49] stroke-[3] shrink-0" />
                  <span>Scratch Removal</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#F2BA49] stroke-[3] shrink-0" />
                  <span>Mirror Finish</span>
                </li>
              </ul>
            </div>
          </article>

          {/* SLIDE 4 / 5 */}
          <article className="relative w-full h-full shrink-0 snap-start bg-[#06080D] flex flex-col justify-end overflow-hidden">
            {/* Top ceramic water droplets photo */}
            <img
              src="/assets/carousel/photo_slide_4.jpg"
              alt="Hydrophobic ceramic water beads on dark clear coat"
              className="absolute inset-x-0 top-0 w-full h-[50%] object-cover object-center pointer-events-none"
              draggable={false}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-transparent via-[#06080D]/85 to-[#06080D] pointer-events-none"
            />

            <div className="relative z-10 px-4 pb-3.5 space-y-2.5">
              <div className="space-y-1">
                <h3 className="font-sans font-black italic uppercase leading-[0.98] tracking-tight text-[21px] drop-shadow">
                  <span className="block text-white">Protection</span>
                  <span className="block text-[#F2BA49]">That Shines.</span>
                </h3>
                <p className="text-[10.5px] text-slate-200 text-center pt-1 leading-snug">
                  Long-Lasting Ceramic Protection for a Lasting Shine.
                </p>
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#F2BA49]/50 text-center pt-1">
                <div className="px-1 flex flex-col items-center gap-1">
                  <Droplet className="w-4 h-4 text-[#F2BA49]" />
                  <span className="text-[8.5px] leading-tight text-slate-100 font-medium">
                    Repels Water
                  </span>
                </div>
                <div className="px-1 flex flex-col items-center gap-1">
                  <Sun className="w-4 h-4 text-[#F2BA49]" />
                  <span className="text-[8.5px] leading-tight text-slate-100 font-medium">
                    Blocks UV Rays
                  </span>
                </div>
                <div className="px-1 flex flex-col items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-[#F2BA49]" />
                  <span className="text-[8.5px] leading-tight text-slate-100 font-medium">
                    Keeps Car Cleaner Longer
                  </span>
                </div>
              </div>

              <svg viewBox="0 0 240 10" className="w-full h-2 text-[#F2BA49]" aria-hidden="true">
                <path
                  d="M2 7 Q120 1 238 4"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </article>

          {/* SLIDE 5 / 5 */}
          <article className="relative w-full h-full shrink-0 snap-start bg-[#06080D] flex flex-col justify-between overflow-hidden">
            {/* Middle dramatic black coupe photo */}
            <img
              src="/assets/carousel/photo_slide_5.jpg"
              alt="Glossy black performance coupe in sunlit detailing bay"
              className="absolute inset-x-0 top-[29%] w-full h-[43%] object-cover object-center pointer-events-none"
              draggable={false}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#06080D] via-transparent to-[#06080D] pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-[24%] h-[14%] bg-gradient-to-b from-[#06080D] to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-[22%] h-[14%] bg-gradient-to-t from-[#06080D] to-transparent pointer-events-none"
            />

            {/* Top CTA Heading */}
            <div className="relative z-10 px-3 pt-3.5 text-center space-y-1">
              <h3 className="font-sans font-black italic uppercase leading-tight tracking-tight drop-shadow">
                <span className="block text-[13px] text-white">Ready for the</span>
                <span className="block text-[19px] text-[#F2BA49]">Ultimate Detail?</span>
              </h3>
              <svg
                viewBox="0 0 200 8"
                className="w-40 h-2 mx-auto text-[#F2BA49]"
                aria-hidden="true"
              >
                <path
                  d="M4 6 Q100 1 196 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
              <p className="text-[10px] font-medium text-white">Book Your Appointment Today.</p>
            </div>

            {/* Bottom Book Now Pill + 3 Trust Icons */}
            <div className="relative z-10 px-3 pb-3 space-y-2.5">
              <div className="flex items-center justify-center gap-2">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#F2BA49]" />
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#E6AC32] via-[#FAD776] to-[#D99B26] text-[#0B1220] text-[10px] font-extrabold uppercase tracking-wide shadow">
                  <Calendar className="w-3 h-3" />
                  <span>Book Now</span>
                </span>
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#F2BA49]" />
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#F2BA49]/50 text-center">
                <div className="px-1 flex flex-col items-center gap-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F2BA49]" />
                  <span className="text-[8px] leading-tight text-slate-100">
                    Mobile Service Available
                  </span>
                </div>
                <div className="px-1 flex flex-col items-center gap-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F2BA49]" />
                  <span className="text-[8px] leading-tight text-slate-100">
                    Trusted &amp; Professional
                  </span>
                </div>
                <div className="px-1 flex flex-col items-center gap-0.5">
                  <Star className="w-3.5 h-3.5 text-[#F2BA49]" />
                  <span className="text-[8px] leading-tight text-slate-100">Premium Results</span>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Instagram Left/Right Overlay Navigation Arrows */}
        {activeIndex > 0 && (
          <button
            type="button"
            onClick={() => goToSlide(activeIndex - 1)}
            aria-label="Previous Instagram carousel slide"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}

        {activeIndex < SLIDES.length - 1 && (
          <button
            type="button"
            onClick={() => goToSlide(activeIndex + 1)}
            aria-label="Next Instagram carousel slide"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Instagram Post Footer: Action Bar, Dots & Caption */}
      <div className="px-3.5 py-2.5 bg-[#0E1626] border-t border-white/10 space-y-1.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-slate-200" aria-hidden="true">
            <Heart className="w-4 h-4" />
            <MessageCircle className="w-4 h-4" />
            <Send className="w-4 h-4" />
          </div>

          {/* Centered 5 Instagram Carousel Pagination Dots */}
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Select carousel slide"
          >
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Slide ${idx + 1}: ${slide.label}`}
                onClick={() => goToSlide(idx)}
                className={`rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  idx === activeIndex
                    ? 'w-2 h-2 bg-[#3897F0]'
                    : 'w-1.5 h-1.5 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <Bookmark className="w-4 h-4 text-slate-200" aria-hidden="true" />
        </div>

        <p className="text-[11px] text-slate-300 leading-snug line-clamp-2">
          <span className="font-semibold text-white mr-1.5">local.autodetailing</span>
          Your car deserves more than a wash. Swipe through all 5 slides to see our full process.
        </p>
      </div>
    </div>
  );
}
