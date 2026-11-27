import { useState } from 'react';
import { Info } from 'lucide-react';
import { CAROUSEL_SAMPLES, REEL_SAMPLES } from '../data/siteData';
import ReelPreviewPlayer from './ReelPreviewPlayer';
import CarouselPreviewDeck from './CarouselPreviewDeck';

type SampleFilter = 'all' | 'reels' | 'carousels';

export default function SamplesSection() {
  const [filter, setFilter] = useState<SampleFilter>('all');

  return (
    <section id="samples" className="bg-[#0B1220] text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-300">
              Sample Work
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-white leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              See what we make
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter sample work"
            className="inline-flex items-center gap-1 p-1 bg-[#121B2E] border border-white/10 rounded-lg self-start lg:self-auto"
          >
            {(
              [
                { id: 'all', label: 'All Samples' },
                { id: 'reels', label: '9:16 Videos' },
                { id: 'carousels', label: '4:5 Carousels' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                aria-pressed={filter === tab.id}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#A3152E] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 9:16 Vertical Video Previews */}
        {(filter === 'all' || filter === 'reels') && (
          <div className="space-y-6">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                Short-Form Vertical Videos (9:16)
              </h3>
              <span className="text-xs text-slate-400">9:16 Reels &amp; Shorts previews</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {REEL_SAMPLES.map((sample) => (
                <ReelPreviewPlayer
                  key={sample.id}
                  sample={sample}
                  autoPlayPreview={Boolean(sample.videoSrc)}
                  instagramReel={Boolean(sample.videoSrc)}
                />
              ))}
            </div>
          </div>
        )}

        {/* 4:5 Carousel Previews */}
        {(filter === 'all' || filter === 'carousels') && (
          <div className="space-y-6 pt-4">
            <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                Multi-Slide Carousel Posts (4:5)
              </h3>
              <span className="text-xs text-slate-400">Swipe through all 5 slides</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-4xl">
              {CAROUSEL_SAMPLES.map((sample) => (
                <CarouselPreviewDeck key={sample.id} sample={sample} />
              ))}
            </div>
          </div>
        )}

        {/* Demonstration Disclaimer */}
        <div className="bg-[#121B2E] border border-white/10 rounded-lg px-5 py-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Samples shown are work created for demonstration. Client results will be shared with
            permission.
          </p>
        </div>
      </div>
    </section>
  );
}
