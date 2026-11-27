import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SERVICE_TERMS_HIGHLIGHTS } from '../data/siteData';

interface TermsAndFaqSectionProps {
  onNavigate: (path: string) => void;
}

export default function TermsAndFaqSection({ onNavigate }: TermsAndFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="bg-white py-20 lg:py-28 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Simple, Fair Terms */}
        <div id="service-terms" className="space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3152E]">
              Simple, Fair Terms
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1220] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              The short version
            </h2>
            <div className="pt-1 text-sm font-medium">
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms');
                }}
                className="text-[#A3152E] hover:text-[#871125] underline underline-offset-4"
              >
                Read the full Terms of Service
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_TERMS_HIGHLIGHTS.map((term) => (
              <div
                key={term.title}
                className="bg-[#F7F8FB] border border-slate-200 rounded-xl p-6 space-y-2"
              >
                <h3 className="font-serif text-lg font-semibold text-[#0B1220]">{term.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{term.detail}</p>
              </div>
            ))}
          </div>

          {/* Client feedback placeholder from reference */}
          <div className="border border-dashed border-slate-300 rounded-xl p-7 text-center space-y-1 bg-[#F7F8FB]/50">
            <h3 className="font-serif text-lg font-semibold text-[#0B1220]">Client feedback</h3>
            <p className="text-sm text-slate-500">Coming soon.</p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div id="faq" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3152E]">
              FAQ
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1220] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Common questions
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;
              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1220] rounded"
                    >
                      <span className="font-serif text-lg sm:text-xl font-medium text-[#0B1220]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#A3152E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-5 pr-8"
                  >
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
