import { TRUST_HIGHLIGHTS } from '../data/siteData';

export default function TrustStrip() {
  return (
    <section
      aria-label="Service highlights"
      className="bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {TRUST_HIGHLIGHTS.map((highlight, index) => (
            <div
              key={highlight}
              className="flex items-center gap-3 text-sm font-medium text-[#0B1220]"
            >
              <span className="font-serif text-base font-semibold text-[#A3152E] tabular-nums">
                0{index + 1}
              </span>
              <span className="h-3.5 w-px bg-slate-300 shrink-0" aria-hidden="true" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
