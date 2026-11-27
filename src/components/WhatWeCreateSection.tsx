import { WHAT_WE_CREATE } from '../data/siteData';

export default function WhatWeCreateSection() {
  return (
    <section id="what-we-create" className="bg-[#F7F8FB] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3152E]">
            What We Create
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#0B1220] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            Three things we make for you
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {WHAT_WE_CREATE.map((pillar) => (
            <article
              key={pillar.number}
              className="bg-white border border-slate-200 rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-slate-300"
            >
              <div className="space-y-4">
                <span className="inline-block font-serif text-2xl font-semibold text-[#A3152E] tabular-nums">
                  {pillar.number}
                </span>

                <h3 className="font-serif text-2xl font-semibold text-[#0B1220]">
                  {pillar.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
