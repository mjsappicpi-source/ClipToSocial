import { motion, useReducedMotion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { CLIENT_TESTIMONIALS, type ClientTestimonial } from '../data/siteData';

interface ClientTestimonialsSectionProps {
  testimonials?: ClientTestimonial[];
}

export default function ClientTestimonialsSection({
  testimonials = CLIENT_TESTIMONIALS,
}: ClientTestimonialsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div id="client-feedback" className="pt-16 border-t border-slate-200 space-y-12">
      {/* Section Heading */}
      <div className="max-w-2xl mx-auto text-center space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3152E]">
          Client Feedback
        </p>
        <h2
          className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1220] leading-[1.15]"
          style={{ textWrap: 'balance' }}
        >
          Trusted Content Support for Busy Business Owners
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          See what business owners value about having their social media content handled
          professionally.
        </p>
      </div>

      {/* Responsive 3x2 Desktop / 2x3 Tablet / 1x6 Mobile Testimonial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {testimonials.map((item, idx) => {
          const hasVerifiedRating =
            item.isVerified && typeof item.verifiedRating === 'number' && item.verifiedRating > 0;
          const initials = item.businessCategory
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((word) => word[0]?.toUpperCase() ?? '')
            .join('');

          return (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }
              }
              className="group relative bg-[#F7F8FB] border border-slate-200 hover:border-slate-300 rounded-xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full"
            >
              <div>
                {/* Subtle red top accent bar on hover */}
                <span
                  aria-hidden="true"
                  className="block w-8 h-[2px] bg-[#A3152E] mb-4 transition-all duration-200 group-hover:w-12"
                />

                {/* Top row: Verified 5-star rating OR clearly labeled Demo Preview state */}
                <div className="flex items-center justify-between gap-2 mb-4 min-h-[20px]">
                  {hasVerifiedRating ? (
                    <div
                      className="flex items-center gap-1"
                      aria-label={`Rated ${item.verifiedRating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`w-4 h-4 ${
                            starIdx < (item.verifiedRating ?? 0)
                              ? 'text-[#A3152E] fill-[#A3152E]'
                              : 'text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  ) : (
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                      {item.slotLabel}
                    </span>
                  )}

                  <Quote
                    className="w-4 h-4 text-[#A3152E]/55 shrink-0"
                    aria-hidden="true"
                  />
                </div>

                {/* Quote Text */}
                <blockquote className="text-sm sm:text-[15px] text-[#0B1220] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              {/* Customer Identity & Business Category Footer */}
              <div className="mt-6 pt-4 border-t border-slate-200/90 flex items-center gap-3">
                {item.isVerified && item.avatarSrc ? (
                  <img
                    src={item.avatarSrc}
                    alt={`${item.customerLabel} profile`}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-serif font-semibold text-[#0B1220] shrink-0"
                  >
                    {initials}
                  </span>
                )}

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0B1220] truncate">
                    {item.customerLabel}
                  </p>
                  <p className="text-xs text-slate-600 truncate">
                    {item.isVerified && item.businessName
                      ? `${item.businessName} · ${item.businessCategory}`
                      : item.businessCategory}
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Honest placeholder disclosure when all slots are still awaiting real client quotes */}
      {testimonials.every((t) => !t.isVerified) && (
        <p className="text-center text-xs text-slate-500 max-w-2xl mx-auto">
          Illustrative demo preview layout across six local service categories. Verified client
          reviews, star ratings, and authorized business names are published here as feedback is
          received.
        </p>
      )}
    </div>
  );
}
