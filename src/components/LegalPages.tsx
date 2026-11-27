import { ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  onNavigate: (path: string, hash?: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: LegalPageProps) {
  return (
    <main className="bg-[#F7F8FB] min-h-[75vh]">
      <div className="bg-[#0B1220] text-white py-14 sm:py-18 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to ClipToSocial</span>
          </a>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-300">
            ClipToSocial · Privacy &amp; Media Ownership
          </p>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-10 space-y-8 text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              1. Information We Collect
            </h2>
            <p className="text-sm sm:text-base">
              When you contact ClipToSocial or sign up for a monthly content package, we collect
              information you voluntarily provide, including your name, business name, email
              address, optional phone or WhatsApp number, business type, package selection, and
              project messages.
            </p>
            <p className="text-sm sm:text-base">
              Active clients also share raw photos, raw video clips, brand materials, and social
              media account publishing access strictly as needed to edit and publish monthly
              deliverables.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              2. How We Use Your Information &amp; Media
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>To respond to inquiries sent through our contact form or email.</li>
              <li>To edit short-form videos, design carousel posts, and write captions and hooks.</li>
              <li>To schedule and publish approved posts to your designated social accounts.</li>
              <li>To provide monthly performance summaries on Pro packages and manage billing.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              3. Client Media Ownership &amp; Portfolio Privacy Requests
            </h2>
            <p className="text-sm sm:text-base">
              You retain ownership of your original photos and videos at all times. We may show
              finished work in our portfolio; tell us anytime if you prefer your content kept
              private.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              4. Data Sharing &amp; Third-Party Platforms
            </h2>
            <p className="text-sm sm:text-base">
              ClipToSocial does not sell your personal contact details or raw client media. Content
              approved by you is published to third-party social networks you authorize (Instagram,
              Facebook, TikTok, or YouTube Shorts), which operate under their own privacy policies.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              5. Contact
            </h2>
            <p className="text-sm sm:text-base">
              For privacy questions, deletion requests, or portfolio privacy requests, email{' '}
              <a
                href="mailto:Jilani@cliptosocial.com"
                className="text-[#A3152E] font-medium underline"
              >
                Jilani@cliptosocial.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}

export function TermsOfServicePage({ onNavigate }: LegalPageProps) {
  return (
    <main className="bg-[#F7F8FB] min-h-[75vh]">
      <div className="bg-[#0B1220] text-white py-14 sm:py-18 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to ClipToSocial</span>
          </a>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight">
            Terms of Service
          </h1>
          <p className="text-sm text-slate-300">
            ClipToSocial · Service Terms &amp; Conditions
          </p>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white border border-slate-200 rounded-xl p-7 sm:p-10 space-y-8 text-slate-700 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              1. Scope of Monthly Services
            </h2>
            <p className="text-sm sm:text-base">
              ClipToSocial provides monthly social media video editing, multi-slide carousel
              creation, caption/hashtag preparation, and publishing services according to the
              selected monthly package (Starter, Growth, or Pro) and any agreed optional add-ons.
              Only the videos and carousels listed for your plan are included; extra posts are
              billed as extras.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              2. Billing, Setup Fees &amp; Cancellation
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>
                <strong>Monthly billing in advance:</strong> All packages are billed monthly in
                advance prior to starting work for the billing cycle.
              </li>
              <li>
                <strong>No setup fee:</strong> Standard monthly packages carry no setup fee.
                Optional brand setup (logo, colors, and templates) is $59 one time if requested.
              </li>
              <li>
                <strong>Launch price promise:</strong> Your launch price stays the same while your
                plan stays active without a break. Upgrades and returning clients pay the current
                price.
              </li>
              <li>
                <strong>30 days written cancellation notice:</strong> Cancel any time with 30 days
                written notice via email to{' '}
                <a
                  href="mailto:Jilani@cliptosocial.com"
                  className="text-[#A3152E] font-medium underline"
                >
                  Jilani@cliptosocial.com
                </a>
                . We complete your current month&apos;s work.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              3. Deliverables, Resets &amp; Revisions
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>
                <strong>Monthly deliverable resets:</strong> Videos, carousels, and revisions reset
                each month. Unused items do not carry over.
              </li>
              <li>
                <strong>Revision limitations:</strong> Starter includes 3 revisions per month,
                Growth includes 5 revisions per month, and Pro includes 6 revisions per month. A
                revision is one change to one video or one carousel. Extra revisions are billed at
                $9 each.
              </li>
              <li>
                <strong>Optional add-ons:</strong> Extra short video or carousel post ($9 each),
                video between 31 and 60 seconds ($9 each), and rush delivery within 24 hours for
                Starter and Growth ($9 per order).
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              4. Delivery Timelines &amp; Client Responsibilities
            </h2>
            <p className="text-sm sm:text-base">
              Content is delivered within 5 business days after we receive your files, and Pro
              delivery is within 3 business days. Timely creation and publishing require weekly
              photos or raw phone videos and account publishing access. We recommend adding
              ClipToSocial as a manager or editor in Meta Business Suite and YouTube Studio rather
              than sharing passwords.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              5. Media Ownership &amp; Portfolio Privacy
            </h2>
            <p className="text-sm sm:text-base">
              You keep ownership of your original photos and videos at all times. We may show
              finished work in our portfolio; tell us anytime if you prefer it kept private.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#0B1220]">
              6. Questions &amp; Written Notices
            </h2>
            <p className="text-sm sm:text-base">
              All written notices, cancellation requests, and questions regarding these terms may
              be sent to{' '}
              <a
                href="mailto:Jilani@cliptosocial.com"
                className="text-[#A3152E] font-medium underline"
              >
                Jilani@cliptosocial.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
