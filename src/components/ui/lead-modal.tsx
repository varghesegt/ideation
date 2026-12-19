"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  CheckCircle2,
  Copy,
  Check,
  Mail,
  ExternalLink,
  Calendar,
  MessageCircle,
  Loader2,
} from "lucide-react";
import { DESTINATIONS_25 } from "@/data/new-project-data";
import { asset } from "@/lib/assets";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  buildGmailComposeUrl,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from "@/lib/constants/site";
import {
  FieldErrors,
  submitEnquiry,
  validateEnquiry,
} from "@/lib/form-submit";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCountry?: string;
  initialTopic?: string;
}

interface LeadModalFormProps {
  onClose: () => void;
  initialCountry: string;
  initialTopic: string;
}

const VALID_COUNTRY_NAMES = new Set(DESTINATIONS_25.map((d) => d.name));

function LeadModalForm({
  onClose,
  initialCountry,
  initialTopic,
}: LeadModalFormProps) {
  const safeInitialCountry = VALID_COUNTRY_NAMES.has(initialCountry)
    ? initialCountry
    : "";
  const derivedTopic =
    initialTopic ||
    (initialCountry && !VALID_COUNTRY_NAMES.has(initialCountry)
      ? initialCountry
      : "");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState(safeInitialCountry);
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
      country: country || "Still exploring",
      topic: derivedTopic || undefined,
      message,
      source: "Website Lead Modal",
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
        notice: `Your enquiry is ready to send to ${CONTACT_EMAIL}. Opening your mail app — or use Gmail / Copy below.`,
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

  const whatsappUrl = fallback
    ? buildWhatsAppUrl(`Hi Ideation Education Services,\n${fallback.body}`)
    : buildWhatsAppUrl(
        `Hi Ideation Education Services, I'd like study abroad guidance${
          derivedTopic ? ` regarding ${derivedTopic}` : ""
        }${country ? ` (${country})` : ""}.`
      );

  if (sent) {
    return (
      <div className="py-6 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#172b43]">
          Enquiry received!
        </h3>
        <p className="text-sm text-[#475569] leading-relaxed max-w-sm mx-auto">
          Thank you, {name.trim()}. Our team will review your details and get in touch soon.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          {BOOKING_URL && (
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs py-2.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Pick a time slot</span>
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary text-xs py-2.5"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
      {derivedTopic && (
        <div className="bg-[#eaf1ff] border border-[#cadbfa] rounded px-3 py-2 text-xs text-[#102b50]">
          <span className="font-semibold text-[#1a56db]">Topic: </span>
          <span className="font-medium">{derivedTopic}</span>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="modal-website">Website</label>
        <input
          id="modal-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="modal-name"
            className="block text-xs font-semibold text-[#172b43] mb-1.5"
          >
            Your name *
          </label>
          <input
            id="modal-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "modal-name-error" : undefined}
            placeholder="Full name"
            className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db]"
          />
          {errors.name && (
            <p id="modal-name-error" className="text-[11px] text-red-600 mt-1">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="modal-phone"
            className="block text-xs font-semibold text-[#172b43] mb-1.5"
          >
            Phone or WhatsApp *
          </label>
          <input
            id="modal-phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "modal-phone-error" : undefined}
            placeholder="+91 98765 43210"
            className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db]"
          />
          {errors.phone && (
            <p id="modal-phone-error" className="text-[11px] text-red-600 mt-1">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="modal-email"
            className="block text-xs font-semibold text-[#172b43] mb-1.5"
          >
            Email address *
          </label>
          <input
            id="modal-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "modal-email-error" : undefined}
            placeholder="you@example.com"
            className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db]"
          />
          {errors.email && (
            <p id="modal-email-error" className="text-[11px] text-red-600 mt-1">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="modal-country"
            className="block text-xs font-semibold text-[#172b43] mb-1.5"
          >
            Destination of interest
          </label>
          <select
            id="modal-country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db]"
          >
            <option value="">Still exploring</option>
            {DESTINATIONS_25.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="modal-message"
          className="block text-xs font-semibold text-[#172b43] mb-1.5"
        >
          What would you like to study?
        </label>
        <textarea
          id="modal-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us a little about your plans (optional)"
          className="w-full bg-white border border-[#dce4ef] rounded px-3 py-2.5 text-xs sm:text-sm text-[#172b43] outline-none focus:border-[#1a56db] focus:ring-1 focus:ring-[#1a56db] resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full btn-primary py-3 px-5 text-xs sm:text-sm"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending enquiry…</span>
          </>
        ) : (
          <>
            <span>Send my details</span>
            <span>↗</span>
          </>
        )}
      </button>

      {fallback && (
        <div
          className={`rounded-lg border p-3.5 space-y-2.5 text-xs ${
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
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy details</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {(whatsappUrl || BOOKING_URL) && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chat on WhatsApp</span>
            </a>
          )}
          {BOOKING_URL && (
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a56db] hover:underline"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book a 15-min call</span>
            </a>
          )}
        </div>
      )}

      <p className="text-[11px] text-[#64748b] text-center leading-normal">
        Your details will be used solely to respond to this enquiry. See our{" "}
        <Link
          href="/privacy-policy"
          onClick={onClose}
          className="text-[#1a56db] underline underline-offset-2"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}

export function LeadModal({
  isOpen,
  onClose,
  initialCountry = "",
  initialTopic = "",
}: LeadModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const dialogEl = dialogRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input:not([tabindex="-1"]), select, [tabindex]:not([tabindex="-1"])';

    const focusTimer = window.setTimeout(() => {
      const firstInput = dialogEl?.querySelector<HTMLElement>("#modal-name");
      firstInput?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogEl) {
        const focusables = Array.from(
          dialogEl.querySelectorAll<HTMLElement>(focusableSelector)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0b1d1d]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <div
        ref={dialogRef}
        className="bg-[#f7f9fc] w-full max-w-[520px] rounded-md border border-[#dce4ef] p-6 sm:p-8 shadow-2xl relative my-8 animate-in zoom-in-95 duration-200"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry dialog"
          className="absolute right-4 top-4 text-[#64748b] hover:text-[#172b43] p-1.5 rounded transition-colors leading-none cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <Image
            src={asset("/images/logo-emblem-dark.png")}
            alt="Ideation Education Crest"
            width={44}
            height={44}
            unoptimized
            className="h-11 w-auto object-contain flex-shrink-0"
          />
          <div className="flex flex-col select-none">
            <span className="font-serif font-black text-[20px] tracking-[0.03em] leading-tight text-[#102b50]">
              IDEATION
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="h-[1px] w-3 bg-[#c59b27]/60" />
              <span className="text-[9px] font-extrabold tracking-[0.22em] uppercase text-[#c59b27] leading-none">
                EDU SERVICES
              </span>
              <span className="h-[1px] w-3 bg-[#c59b27]/60" />
            </div>
          </div>
        </div>

        <div className="text-[11px] font-bold uppercase tracking-[0.17em] text-[#1a56db] flex items-center gap-2 mb-2">
          <span className="w-5 h-[1px] bg-[#f2a900]" />
          <span>A good place to begin</span>
        </div>

        <h2
          id="modal-title"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172b43] mb-2"
        >
          Let’s talk about your plans.
        </h2>

        <p
          id="modal-description"
          className="text-xs sm:text-sm text-[#64748b] mb-5 leading-relaxed"
        >
          Share a few details and our team will follow up at your convenience.
        </p>

        <LeadModalForm
          key={`${initialCountry}|${initialTopic}`}
          onClose={onClose}
          initialCountry={initialCountry}
          initialTopic={initialTopic}
        />
      </div>
    </div>
  );
}
