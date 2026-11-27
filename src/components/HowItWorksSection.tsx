import { HOW_IT_WORKS_STEPS } from '../data/siteData';

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-[#0B1220] text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-300">
            How It Works
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-white leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Four simple steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-[#121B2E] border border-white/10 rounded-xl p-6 sm:p-7 flex flex-col gap-4"
            >
              <span className="font-serif text-2xl font-semibold text-rose-300 tabular-nums">
                0{item.step}
              </span>
              <p className="text-base font-medium text-white leading-relaxed">{item.title}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm sm:text-base font-medium text-slate-300">
          Photos only? No problem. Same package price Photos or raw Videos any one only.
        </p>
      </div>
    </section>
  );
}
