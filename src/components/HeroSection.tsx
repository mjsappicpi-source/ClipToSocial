import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';
import { HERO_REEL_SAMPLE } from '../data/siteData';
import ReelPreviewPlayer from './ReelPreviewPlayer';
import HeroInstagramCarousel from './HeroInstagramCarousel';

export default function HeroSection() {
  const heroReel = HERO_REEL_SAMPLE;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-[#0B1220] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-300">
                Short-Form Video &amp; Carousel Content for Local Businesses
              </p>
              <h1
                className="font-serif font-semibold tracking-tight text-white leading-[1.08] max-w-2xl"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Turn your everyday work into content that gets your business noticed.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Send us your raw phone videos and photos. We&apos;ll transform them into
              professionally edited Reels, Shorts, and engaging carousel posts, then schedule and
              publish them across your Instagram, Facebook, TikTok, and YouTube accounts.
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#packages"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('packages');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium text-white bg-[#A3152E] hover:bg-[#871125] rounded-md transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>See Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="mailto:Jilani@cliptosocial.com?subject=ClipToSocial%20Inquiry"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium text-white border border-white/25 hover:border-white/50 hover:bg-white/5 rounded-md transition-colors min-h-[44px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Us</span>
                </a>
              </div>

              <p className="text-xs sm:text-sm text-slate-400">
                Launch prices available now. Regular prices apply to new clients after launch.
              </p>
            </div>
          </div>

          {/* Right Visual Composition */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,275px)_minmax(0,304px)] justify-center gap-6 items-end">
                {/* 9:16 Vertical Reel Preview */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto w-full max-w-[275px] flex flex-col"
                >
                  <div className="w-full">
                    <ReelPreviewPlayer sample={heroReel} compact autoPlayPreview instagramReel />
                  </div>
                  <p className="mt-2.5 text-center text-xs text-slate-400">
                    Reel sample: auto detailing
                  </p>
                </motion.div>

                {/* 4:5 Instagram Carousel Post Preview (1080 x 1350 ratio) */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto w-full max-w-[304px] flex flex-col"
                >
                  <div className="w-full">
                    <HeroInstagramCarousel />
                  </div>
                  <p className="mt-2.5 text-center text-xs text-slate-400">
                    Auto detailing carousel
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
