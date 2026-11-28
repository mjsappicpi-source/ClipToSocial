import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUp, CheckCircle2, ExternalLink, Mail, Send } from 'lucide-react';
import type { PackageId } from '../data/siteData';
import FacebookIcon from './FacebookIcon';
import InstagramIcon from './InstagramIcon';

interface ContactSectionProps {
  selectedPackage: PackageId;
  onSelectPackage: (pkg: PackageId) => void;
}

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  businessType: string;
  packageInterested: PackageId;
  message: string;
  companyWebsite: string; // honeypot
}

interface SubmissionResult {
  delivered: boolean;
  emailConfigured: boolean;
  message: string;
  mailtoHref: string;
}

export default function ContactSection({
  selectedPackage,
  onSelectPackage,
}: ContactSectionProps) {
  const loadedAtRef = useRef<number>(Date.now());
  const [form, setForm] = useState<FormState>({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    businessType: '',
    packageInterested: selectedPackage,
    message: '',
    companyWebsite: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, packageInterested: selectedPackage }));
  }, [selectedPackage]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.businessName.trim() || form.businessName.trim().length < 2) {
      nextErrors.businessName = 'Please enter your business name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d\s().-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number, or leave blank.';
    }
    if (!form.businessType.trim() || form.businessType.trim().length < 2) {
      nextErrors.businessType = 'Please enter your business type.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message =
        'Please share a short message about your business (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `New ClipToSocial Inquiry (${form.packageInterested}) — ${form.businessName.trim() || form.name.trim()}`
    );
    const body = encodeURIComponent(
      [
        'Hi Jilani,',
        '',
        'Here are my business details to get started with ClipToSocial:',
        '',
        '--- Inquiry Summary ---',
        `Name: ${form.name.trim()}`,
        `Business Name: ${form.businessName.trim()}`,
        `Email: ${form.email.trim()}`,
        `Phone / WhatsApp: ${form.phone.trim() || 'Not provided'}`,
        `Business Type: ${form.businessType.trim()}`,
        `Package Interested In: ${form.packageInterested}`,
        '',
        'Message / Details:',
        form.message.trim(),
        '',
        '--- Sent via cliptosocial.com ---',
      ].join('\n')
    );
    return `mailto:Jilani@cliptosocial.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    const mailtoHref = buildMailtoHref();

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          businessName: form.businessName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          businessType: form.businessType.trim(),
          packageInterested: form.packageInterested,
          message: form.message.trim(),
          companyWebsite: form.companyWebsite,
          loadedAt: loadedAtRef.current,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setSubmitError(
          data.error || 'Unable to submit your message. Please email Jilani@cliptosocial.com.'
        );
        setIsSubmitting(false);
        return;
      }

      setResult({
        delivered: Boolean(data.delivered),
        emailConfigured: Boolean(data.emailConfigured),
        message: data.message,
        mailtoHref,
      });
    } catch {
      setSubmitError(
        'Network error while contacting the server. You can email Jilani@cliptosocial.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setSubmitError(null);
    setErrors({});
    loadedAtRef.current = Date.now();
    setForm({
      name: '',
      businessName: '',
      email: '',
      phone: '',
      businessType: '',
      packageInterested: selectedPackage,
      message: '',
      companyWebsite: '',
    });
  };

  const scrollToPackages = () => {
    const el = document.getElementById('packages');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="contact" className="bg-[#0B1220] text-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-300">
                Get Started
              </p>
              <h2
                className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-white leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Ready to save time and let your work get seen?
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Reply to start. We will set up your first week.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="mailto:Jilani@cliptosocial.com?subject=ClipToSocial%20Inquiry"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#A3152E] hover:bg-[#871125] rounded-md transition-colors min-h-[44px]"
              >
                <Mail className="w-4 h-4" />
                <span>Email Jilani</span>
              </a>

              <button
                type="button"
                onClick={scrollToPackages}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white border border-white/25 hover:border-white/50 hover:bg-white/5 rounded-md transition-colors min-h-[44px] cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
                <span>See Packages</span>
              </button>
            </div>

            <div className="bg-[#121B2E] border border-white/10 rounded-xl p-6 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Direct Email
              </p>
              <a
                href="mailto:Jilani@cliptosocial.com"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-rose-300 hover:text-rose-200 underline underline-offset-4"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>Jilani@cliptosocial.com</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#121B2E] border border-white/10 rounded-xl p-5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Instagram
                </p>
                <a
                  href="https://www.instagram.com/cliptosocial/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow @cliptosocial on Instagram (opens in a new tab)"
                  className="inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-white hover:text-rose-200 transition-colors group"
                >
                  <InstagramIcon className="w-7 h-7" />
                  <span className="underline underline-offset-4">@cliptosocial</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-200 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="bg-[#121B2E] border border-white/10 rounded-xl p-5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Facebook
                </p>
                <a
                  href="https://www.facebook.com/profile.php?id=61597062989377"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit ClipToSocial on Facebook (opens in a new tab)"
                  className="inline-flex items-center gap-2.5 text-sm sm:text-base font-medium text-white hover:text-rose-200 transition-colors group"
                >
                  <FacebookIcon className="w-7 h-7" />
                  <span className="underline underline-offset-4">Facebook</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-200 transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white text-[#0B1220] rounded-xl p-6 sm:p-9 border border-slate-200">
              {result ? (
                <div className="space-y-6 py-4" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className={`w-6 h-6 shrink-0 mt-0.5 ${
                        result.delivered ? 'text-emerald-700' : 'text-[#A3152E]'
                      }`}
                    />
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl font-semibold text-[#0B1220]">
                        {result.delivered
                          ? 'Message sent to Jilani@cliptosocial.com'
                          : 'Message validated — email client step available'}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {result.message}
                      </p>
                    </div>
                  </div>

                  {!result.emailConfigured && (
                    <div className="bg-[#F7F8FB] border border-slate-200 rounded-lg p-5 space-y-3">
                      <p className="text-sm font-medium text-[#0B1220]">
                        Send directly via your email client now:
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Automated email forwarding is not yet configured with an email provider key
                        on this server. Click below to open your pre-filled message to
                        Jilani@cliptosocial.com.
                      </p>
                      <a
                        href={result.mailtoHref}
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#A3152E] hover:bg-[#871125] rounded-md transition-colors min-h-[44px]"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open Pre-Filled Email to Jilani@cliptosocial.com</span>
                      </a>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-sm font-medium text-slate-600 hover:text-[#0B1220] underline underline-offset-4 cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field for spam protection */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="companyWebsite">Company Website</label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.companyWebsite}
                      onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-[#0B1220] mb-1.5">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0B1220] focus:border-transparent"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#A3152E]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block text-sm font-medium text-[#0B1220] mb-1.5"
                      >
                        Business name
                      </label>
                      <input
                        id="contact-business"
                        name="businessName"
                        type="text"
                        required
                        autoComplete="organization"
                        value={form.businessName}
                        onChange={(e) => {
                          setForm({ ...form, businessName: e.target.value });
                          if (errors.businessName)
                            setErrors({ ...errors, businessName: undefined });
                        }}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0B1220] focus:border-transparent"
                      />
                      {errors.businessName && (
                        <p className="mt-1.5 text-xs text-[#A3152E]">{errors.businessName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-[#0B1220] mb-1.5">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0B1220] focus:border-transparent"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#A3152E]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-medium text-[#0B1220] mb-1.5">
                        Phone or WhatsApp (optional)
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0B1220] focus:border-transparent"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#A3152E]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block text-sm font-medium text-[#0B1220] mb-1.5"
                      >
                        Business type
                      </label>
                      <input
                        id="contact-type"
                        name="businessType"
                        type="text"
                        required
                        value={form.businessType}
                        onChange={(e) => {
                          setForm({ ...form, businessType: e.target.value });
                          if (errors.businessType)
                            setErrors({ ...errors, businessType: undefined });
                        }}
                        placeholder="For example: bakery, gym, salon"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0B1220] focus:border-transparent"
                      />
                      {errors.businessType && (
                        <p className="mt-1.5 text-xs text-[#A3152E]">{errors.businessType}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-package"
                        className="block text-sm font-medium text-[#0B1220] mb-1.5"
                      >
                        Package interested in
                      </label>
                      <select
                        id="contact-package"
                        name="packageInterested"
                        value={form.packageInterested}
                        onChange={(e) => {
                          const pkg = e.target.value as PackageId;
                          setForm({ ...form, packageInterested: pkg });
                          onSelectPackage(pkg);
                        }}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0B1220] focus:border-transparent"
                      >
                        <option value="Starter">Starter</option>
                        <option value="Growth">Growth</option>
                        <option value="Pro">Pro</option>
                        <option value="Not Sure">Not Sure</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0B1220] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0B1220] focus:border-transparent"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#A3152E]">{errors.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-md bg-rose-50 border border-rose-200 text-sm text-[#A3152E]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium text-white bg-[#A3152E] hover:bg-[#871125] disabled:opacity-60 rounded-md transition-colors min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1220]"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
