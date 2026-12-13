import { useEffect, useState, type FormEvent } from 'react';
import { RESIDENCES } from '../data/residences';
import {
  submitEnquiry,
  validateEnquiry,
  type EnquirySubmissionResult,
  type EnquiryValidationErrors,
} from '../services/enquiryService';
import { ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface EnquirySectionProps {
  preferredUnitId: string;
}

export function EnquirySection({ preferredUnitId }: EnquirySectionProps) {
  const [intent, setIntent] = useState<'visit' | 'pricing'>('visit');
  const [unit, setUnit] = useState(preferredUnitId || 'Any Available Residence');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null);

  useEffect(() => {
    if (preferredUnitId) {
      setUnit(preferredUnitId);
      setIntent('pricing');
      setResult(null);
    }
  }, [preferredUnitId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const payload = { intent, unit, name, phone, email, message, consent, website };
    const nextErrors = validateEnquiry(payload);
    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await submitEnquiry(payload);
      setResult(res);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit enquiry right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="enquiry"
      data-nav-theme="light"
      className="relative bg-[#E8E3D9] text-[#1B1D1A] pt-24 pb-24 md:pt-36 md:pb-32 border-t border-[#D9D3C7]"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:pl-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Monumental Editorial Closing + Architectural Render */}
          <div className="lg:col-span-5 space-y-8" data-reveal="line">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[#8C6849] block mb-4">
                10 / Enquiry
              </span>
              <h2 className="font-serif-display text-5xl sm:text-6xl leading-[0.92] tracking-tight uppercase font-normal">
                Arrange a <br />
                <span className="italic normal-case text-[#8C6849]">Private Viewing.</span>
              </h2>
            </div>

            <div className="aspect-[16/10] overflow-hidden bg-[#D9D3C7]" data-reveal="clip-center">
              <div className="w-full h-full" data-reveal="scale-crop">
                <SafeImage
                  src="/images/enquiry-dusk-pavilion.jpg"
                  alt="Warm evening architectural glow across contemporary duplex facade and courtyard"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#1B1D1A]/15">
              <a
                href="#enquiry"
                onClick={(e) => {
                  e.preventDefault();
                  setIntent('visit');
                }}
                className="inline-flex items-center gap-3 pt-4 text-xs font-mono-tech uppercase tracking-[0.18em] text-[#1B1D1A] hover:text-[#8C6849] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#8C6849]" />
                <span>WhatsApp Sales Concierge (Prototype)</span>
              </a>
              <span className="pt-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#5C5B55]">
                By Appointment Only
              </span>
            </div>
          </div>

          {/* Right: Minimal Hairline Consultation Form */}
          <div className="lg:col-span-7 lg:pt-12" data-reveal="line">
            <p className="text-sm md:text-base text-[#5C5B55] leading-relaxed max-w-xl mb-10">
              Request unit-specific pricing or schedule a private site walkthrough for Row A
              or Row B. Verified floor plans and specifications are shared upon consultation.
            </p>

            {result ? (
              <div data-testid="enquiry-confirmation" className="py-12 border-t border-b border-[#1B1D1A]/20 space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#4A5D4E]" />
                <h3 className="font-serif-display text-3xl">
                  {result.delivered ? 'Enquiry Received' : 'Consultation Logged (Prototype)'}
                </h3>
                <p className="text-sm text-[#5C5B55] max-w-md">
                  Thank you, <span className="text-[#1B1D1A] font-medium">{name}</span>.{' '}
                  {result.message} Reference:{' '}
                  <span className="font-mono-tech text-[#8C6849]">{result.referenceId}</span> ({unit}).
                </p>
                <button
                  onClick={() => setResult(null)}
                  className="text-xs font-mono-tech uppercase tracking-[0.18em] border-b border-[#1B1D1A]/50 pb-1 cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                />
                <div className="flex gap-6 border-b border-[#1B1D1A]/15 pb-3">
                  <button
                    type="button"
                    onClick={() => setIntent('visit')}
                    className={`text-xs font-mono-tech uppercase tracking-[0.18em] pb-1 border-b-2 cursor-pointer transition-colors ${
                      intent === 'visit'
                        ? 'border-[#8C6849] text-[#1B1D1A]'
                        : 'border-transparent text-[#5C5B55] hover:text-[#1B1D1A]'
                    }`}
                  >
                    Schedule Site Visit
                  </button>
                  <button
                    type="button"
                    onClick={() => setIntent('pricing')}
                    className={`text-xs font-mono-tech uppercase tracking-[0.18em] pb-1 border-b-2 cursor-pointer transition-colors ${
                      intent === 'pricing'
                        ? 'border-[#8C6849] text-[#1B1D1A]'
                        : 'border-transparent text-[#5C5B55] hover:text-[#1B1D1A]'
                    }`}
                  >
                    Request Pricing
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C5B55] mb-2">
                      Full Name *
                    </label>
                    <input
                      data-testid="enquiry-name"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.name)}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="Your name"
                      className="w-full py-3 bg-transparent border-b border-[#1B1D1A]/25 text-sm text-[#1B1D1A] placeholder:text-[#1B1D1A]/35 focus:outline-none focus:border-[#8C6849]"
                    />
                    {errors.name && (
                      <p role="alert" data-testid="enquiry-error-name" className="mt-1.5 text-xs text-[#8C6849]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C5B55] mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input
                      data-testid="enquiry-phone"
                      type="tel"
                      required
                      aria-invalid={Boolean(errors.phone)}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full py-3 bg-transparent border-b border-[#1B1D1A]/25 text-sm text-[#1B1D1A] placeholder:text-[#1B1D1A]/35 focus:outline-none focus:border-[#8C6849]"
                    />
                    {errors.phone && (
                      <p role="alert" data-testid="enquiry-error-phone" className="mt-1.5 text-xs text-[#8C6849]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C5B55] mb-2">
                      Email Address
                    </label>
                    <input
                      data-testid="enquiry-email"
                      type="email"
                      aria-invalid={Boolean(errors.email)}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="name@example.com"
                      className="w-full py-3 bg-transparent border-b border-[#1B1D1A]/25 text-sm text-[#1B1D1A] placeholder:text-[#1B1D1A]/35 focus:outline-none focus:border-[#8C6849]"
                    />
                    {errors.email && (
                      <p role="alert" data-testid="enquiry-error-email" className="mt-1.5 text-xs text-[#8C6849]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C5B55] mb-2">
                      Residence Preference
                    </label>
                    <select
                      data-testid="enquiry-unit-select"
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-full py-3 bg-[#E8E3D9] border-b border-[#1B1D1A]/25 text-sm text-[#1B1D1A] focus:outline-none focus:border-[#8C6849]"
                    >
                      <option value="Any Available Residence">
                        Any Available Residence
                      </option>
                      <option value="Row A (A-01 to A-10)">Row A (A-01 to A-10)</option>
                      <option value="Row B (B-01 to B-10)">Row B (B-01 to B-10)</option>
                      {RESIDENCES.map((r) => (
                        <option key={r.id} value={r.id}>
                          House {r.id} ({r.row} · {r.position} · {r.status})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C5B55] mb-2">
                    Enquiry Message
                  </label>
                  <textarea
                    data-testid="enquiry-message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred timing or questions..."
                    className="w-full py-3 bg-transparent border-b border-[#1B1D1A]/25 text-sm text-[#1B1D1A] placeholder:text-[#1B1D1A]/35 focus:outline-none focus:border-[#8C6849] resize-none"
                  />
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer text-xs text-[#5C5B55] leading-relaxed">
                    <input
                      data-testid="enquiry-consent"
                      type="checkbox"
                      checked={consent}
                      aria-invalid={Boolean(errors.consent)}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) setErrors((p) => ({ ...p, consent: undefined }));
                      }}
                      className="mt-0.5 accent-[#8C6849] w-4 h-4 shrink-0 cursor-pointer"
                    />
                    <span>
                      I consent to be contacted regarding my enquiry for Monolith &amp; Courtyard
                      in accordance with the project privacy notice. *
                    </span>
                  </label>
                  {errors.consent && (
                    <p role="alert" data-testid="enquiry-error-consent" className="mt-1.5 text-xs text-[#8C6849]">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p role="alert" className="text-xs text-[#8C6849]">
                    {submitError}
                  </p>
                )}

                <button
                  data-testid="enquiry-submit"
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[#1B1D1A] text-[#F3EFE7] text-xs font-mono-tech uppercase tracking-[0.18em] hover:bg-[#8C6849] hover:text-[#F3EFE7] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <span>
                    {intent === 'pricing'
                      ? `Request Pricing for ${unit}`
                      : 'Request Private Viewing'}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* SECTION 10 — FINAL BRAND EXPERIENCE */}
        <div className="mt-28 md:mt-36 pt-16 border-t border-[#1B1D1A]/15 text-center" data-reveal="line">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.3em] text-[#8C6849] block mb-4">
            11 / A Place To Return To
          </span>
          <h3 className="font-serif-display text-5xl sm:text-7xl md:text-[6.5rem] leading-[0.88] tracking-[-0.03em] uppercase font-normal">
            Monolith <span className="italic normal-case text-[#8C6849]">&amp; Courtyard</span>
          </h3>
          <p className="mt-6 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#5C5B55]">
            20 Contemporary Duplex Row Houses · Row A (A-01–A-10) &amp; Row B (B-01–B-10)
          </p>
        </div>
      </div>
    </section>
  );
}
