"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Copy,
  Check,
  Mail,
  ExternalLink,
  Loader2,
  MessageCircle,
  Calendar,
} from "lucide-react";
import { COUNTRY_NAME_MAP, DESTINATIONS_25 } from "@/data/new-project-data";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  buildGmailComposeUrl,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from "@/lib/constants/site";
import {
  FieldErrors,
  hasLiveFormBackend,
  submitEnquiry,
  validateEnquiry,
} from "@/lib/form-submit";

const COUNTRY_OPTIONS = [
  "Still exploring",
  ...DESTINATIONS_25.map((d) => d.name),
  "Other",
];

function ContactFormFields({ initialCountry }: { initialCountry: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState(initialCountry);
  const [program, setProgram] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [fallback, setFallback] = useState<{
    subject: string;
    body: string;
    notice: string;
    isError?: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = validateEnquiry({ name, phone, email });
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setSubmitting(true);
    setFallback(null);

    const outcome = await submitEnquiry({
      name,
      phone,
      email,
      country,
      program,
      message,
      source: "Contact Page Form",
      honeypot,
    });

    setSubmitting(false);

    if (outcome.status === "sent" || outcome.status === "spam") {
      setSent(true);
      return;
    }

    if (outcome.status === "fallback") {
      setFallback({
        subject: outcome.subject,
        body: outcome.body,
        notice: `Your enquiry is ready for ${CONTACT_EMAIL}. Opening your email app — or use Gmail / Copy below so nothing gets lost.`,
      });
      setTimeout(() => {
        window.location.href = buildMailtoUrl(outcome.subject, outcome.body);
      }, 250);
      return;
    }

    setFallback({
      subject: outcome.subject,
      body: outcome.body,
      notice: outcome.message,
      isError: true,
    });
  };

  const handleCopy = async () => {
    if (!fallback) return;
    const text = `To: ${CONTACT_EMAIL}\nSubject: ${fallback.subject}\n\n${fallback.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    fallback
      ? `Hi Ideation Education Services,\n${fallback.body}`
      : `Hi Ideation Education Services, I'd like guidance for studying in ${country}.`
  );

  if (sent) {
    return (
      <div className="card-clean p-8 sm:p-10 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#172b43]">
          Thank you — your enquiry is submitted!
        </h3>
        <p className="text-sm text-[#64748b] max-w-md mx-auto leading-relaxed">
          We received your details for <strong>{country}</strong> and will reply to{" "}
          <strong>{email}</strong> shortly.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          {BOOKING_URL && (
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a 15-min slot</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setName("");
              setPhone("");
              setEmail("");
              setProgram("");
              setMessage("");
            }}
            className="btn-secondary text-xs"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-clean p-6 sm:p-8 space-y-4"
    >
      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold text-[#172b43] mb-1.5"
          >
            Your name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Full name"
            className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db]"
          />
          {errors.name && (
            <p id="contact-name-error" className="text-[11px] text-red-600 mt-1">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-bold text-[#172b43] mb-1.5"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            placeholder="+91 98765 43210"
            className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db]"
          />
          {errors.phone && (
            <p id="contact-phone-error" className="text-[11px] text-red-600 mt-1">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold text-[#172b43] mb-1.5"
          >
            Email address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@example.com"
            className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db]"
          />
          {errors.email && (
            <p id="contact-email-error" className="text-[11px] text-red-600 mt-1">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-country"
            className="block text-xs font-bold text-[#172b43] mb-1.5"
          >
            Country of interest
          </label>
          <select
            id="contact-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db]"
          >
            {COUNTRY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-program"
          className="block text-xs font-bold text-[#172b43] mb-1.5"
        >
          What would you like to study?
        </label>
        <input
          id="contact-program"
          type="text"
          value={program}
          onChange={(e) => setProgram(e.target.value)}
          placeholder="Course or subject area"
          className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold text-[#172b43] mb-1.5"
        >
          A little about your plans
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Your current studies, preferred intake, or questions"
          className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db] resize-y"
        />
      </div>

      <div className="pt-2 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting…</span>
              </>
            ) : (
              <>
                <span>{hasLiveFormBackend ? "Submit enquiry" : "Prepare my enquiry"}</span>
                <span>↗</span>
              </>
            )}
          </button>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" />
              <span>Message on WhatsApp</span>
            </a>
          )}
        </div>

        {fallback && (
          <div
            className={`rounded-lg border p-4 space-y-3 text-xs ${
              fallback.isError
                ? "bg-amber-50 border-amber-200 text-amber-900"
                : "bg-[#eaf1ff] border-[#cadbfa] text-[#102b50]"
            }`}
            role="status"
            aria-live="polite"
          >
            <p className="font-medium leading-relaxed">{fallback.notice}</p>
            <div className="flex flex-wrap gap-2">
              <a
                href={buildGmailComposeUrl(fallback.subject, fallback.body)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white border border-[#cadbfa] hover:border-[#1a56db] text-[#1a56db] px-3 py-1.5 rounded font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Gmail</span>
              </a>
              <a
                href={buildMailtoUrl(fallback.subject, fallback.body)}
                className="inline-flex items-center gap-1.5 bg-white border border-[#cadbfa] hover:border-[#1a56db] text-[#172b43] px-3 py-1.5 rounded font-semibold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open mail app</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 bg-white border border-[#cadbfa] hover:border-[#1a56db] text-[#172b43] px-3 py-1.5 rounded font-semibold transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy enquiry details</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        <p className="text-[11px] text-[#64748b] leading-normal">
          {hasLiveFormBackend
            ? `Your enquiry will be delivered directly to our team (${CONTACT_EMAIL}).`
            : `Submitting prepares your message for ${CONTACT_EMAIL} via your email app, Gmail web, or one-click copy.`}
        </p>
        <p className="text-[11px] text-[#64748b] leading-normal">
          Your details will be used to respond to this enquiry in line with our{" "}
          <Link href="/privacy-policy" className="text-[#1a56db] underline underline-offset-2">
            Privacy Policy
          </Link>
          . Do not include passport, financial or other sensitive documents in this form.
        </p>
      </div>
    </form>
  );
}

function ContactFormWithSearchParams() {
  const searchParams = useSearchParams();
  const paramCountry = searchParams.get("country")?.toLowerCase() || "";
  const resolvedCountry = COUNTRY_NAME_MAP[paramCountry] || "Still exploring";

  return <ContactFormFields key={resolvedCountry} initialCountry={resolvedCountry} />;
}

export function ContactForm() {
  return (
    <Suspense
      fallback={
        <div className="card-clean p-8 text-center text-sm text-[#64748b]">
          Loading enquiry form…
        </div>
      }
    >
      <ContactFormWithSearchParams />
    </Suspense>
  );
}
