import { ArrowRight, Check } from 'lucide-react';
import {
  OPTIONAL_ADDONS,
  PACKAGES,
  WHY_WORK_WITH_ME,
  type PackageId,
} from '../data/siteData';

interface PackagesSectionProps {
  onSelectPackage: (pkg: PackageId) => void;
  onNavigate: (path: string) => void;
}

export default function PackagesSection({
  onSelectPackage,
  onNavigate,
}: PackagesSectionProps) {
  const handleGetStarted = (pkgId: PackageId) => {
    onSelectPackage(pkgId);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="packages" className="bg-[#F7F8FB] py-20 lg:py-28 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Pricing Header */}
        <div>
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3152E]">
              Packages and Pricing
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#0B1220] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Simple monthly plans
            </h2>
            <p className="text-base text-slate-600">
              No setup fee. No hidden fees. Pick the plan that fits your week.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PACKAGES.map((pkg) => {
              const isPopular = Boolean(pkg.popular);
              return (
                <article
                  key={pkg.id}
                  className={`relative rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors ${
                    isPopular
                      ? 'bg-[#0B1220] text-white border-2 border-[#A3152E]'
                      : 'bg-white text-[#0B1220] border border-slate-200'
                  }`}
                >
                  <div>
                    <div className="pb-6 border-b border-current/10 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                          {pkg.name}
                        </h3>
                        {isPopular && (
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-300">
                            Most Popular
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span className="font-serif text-4xl font-semibold tabular-nums leading-none">
                          ${pkg.launchPrice.toLocaleString('en-US')}
                          <span
                            className={`text-sm font-sans font-normal ${
                              isPopular ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            /mo
                          </span>
                        </span>
                        <span
                          className={`text-xs font-semibold uppercase tracking-[0.08em] tabular-nums ${
                            isPopular ? 'text-rose-300' : 'text-[#A3152E]'
                          }`}
                        >
                          {pkg.discountLabel}
                        </span>
                      </div>

                      <p
                        className={`text-xs sm:text-sm tabular-nums ${
                          isPopular ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        Regular ${pkg.regularPrice.toLocaleString('en-US')}, you save $
                        {pkg.saveAmount.toLocaleString('en-US')}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {pkg.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-snug">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isPopular ? 'text-rose-300' : 'text-[#A3152E]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-current/10">
                    <button
                      type="button"
                      onClick={() => handleGetStarted(pkg.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium rounded-md transition-colors min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                        isPopular
                          ? 'bg-[#A3152E] hover:bg-[#871125] text-white focus-visible:ring-white'
                          : 'bg-[#0B1220] hover:bg-[#19243B] text-white focus-visible:ring-[#0B1220]'
                      }`}
                    >
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Launch price promise */}
          <div className="mt-8 space-y-3">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-2">
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0B1220]">
                Our launch price promise
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Your launch price stays the same while your plan stays active without a break.
                Upgrades and returning clients pay the Regular price.
              </p>
              <p className="pt-1">
                <a
                  href="/terms"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/terms');
                  }}
                  className="text-sm font-medium text-[#A3152E] hover:text-[#871125] underline underline-offset-4"
                >
                  Read the full conditions
                </a>
              </p>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Package scope: Only the videos and carousels listed for your plan are included. Extra
              posts are billed as extras.
            </p>
          </div>
        </div>

        {/* Why Work With Me */}
        <div className="pt-6 border-t border-slate-200">
          <div className="mb-8 space-y-2 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3152E]">
              Why Work With Me
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1220]">
              Clear, fast, and fair
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_WORK_WITH_ME.map((point) => (
              <div
                key={point.title}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-2.5"
              >
                <h4 className="font-serif text-xl font-semibold text-[#0B1220]">{point.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Optional Add-ons */}
        <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-9">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3152E]">
                Extras
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B1220]">
                Optional add-ons
              </h3>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {OPTIONAL_ADDONS.map((addon) => (
                <div
                  key={addon.title}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <p className="text-sm sm:text-base font-medium text-[#0B1220]">
                    {addon.title}
                  </p>
                  <span className="font-serif text-lg font-semibold text-[#0B1220] tabular-nums shrink-0">
                    {addon.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
