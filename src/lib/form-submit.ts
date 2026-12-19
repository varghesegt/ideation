import {
  CONTACT_EMAIL,
  FORM_ENDPOINT,
  SITE_NAME,
  WEB3FORMS_KEY,
} from "@/lib/constants/site";

export interface EnquiryPayload {
  name: string;
  phone: string;
  email: string;
  country: string;
  topic?: string;
  program?: string;
  message?: string;
  source: string;
  honeypot?: string;
}

export interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export type SubmitOutcome =
  | { status: "sent" }
  | { status: "fallback"; subject: string; body: string }
  | { status: "spam" }
  | { status: "error"; message: string; subject: string; body: string };

export const hasLiveFormBackend = Boolean(WEB3FORMS_KEY || FORM_ENDPOINT);

export function validateEnquiry(data: {
  name: string;
  phone: string;
  email: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  const trimmedName = data.name.trim();
  const phoneDigits = data.phone.replace(/\D/g, "");
  const trimmedEmail = data.email.trim();

  if (trimmedName.length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid phone or WhatsApp number (10–15 digits).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  return errors;
}

export function formatEnquiryEmail(payload: EnquiryPayload): {
  subject: string;
  body: string;
} {
  const cleanTopic = payload.topic?.trim();
  const cleanCountry = payload.country?.trim() || "Still exploring";
  const subjectPrefix = cleanTopic ? cleanTopic : "Study abroad enquiry";
  const subject = `${subjectPrefix} — ${payload.name.trim()}`;

  const lines = [
    `Name: ${payload.name.trim()}`,
    `Phone / WhatsApp: ${payload.phone.trim()}`,
    `Email: ${payload.email.trim()}`,
    cleanTopic ? `Enquiry topic: ${cleanTopic}` : null,
    `Destination: ${cleanCountry}`,
    payload.program?.trim() ? `Study area / course: ${payload.program.trim()}` : null,
    `Message: ${payload.message?.trim() || "Not specified"}`,
    `Source: ${payload.source}`,
  ].filter(Boolean);

  return {
    subject,
    body: lines.join("\n"),
  };
}

export async function submitEnquiry(
  payload: EnquiryPayload
): Promise<SubmitOutcome> {
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { status: "spam" };
  }

  const { subject, body } = formatEnquiryEmail(payload);

  if (WEB3FORMS_KEY) {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: SITE_NAME,
          replyto: payload.email.trim(),
          subject,
          name: payload.name.trim(),
          phone: payload.phone.trim(),
          email: payload.email.trim(),
          topic: payload.topic?.trim() || "General Study Abroad Guidance",
          destination: payload.country?.trim() || "Still exploring",
          program: payload.program?.trim() || "Not specified",
          message: payload.message?.trim() || "Not specified",
          source: payload.source,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };
      if (response.ok && result.success) {
        return { status: "sent" };
      }

      return {
        status: "error",
        message:
          result.message ||
          `We couldn't submit directly right now. You can send it to ${CONTACT_EMAIL} below.`,
        subject,
        body,
      };
    } catch {
      return {
        status: "error",
        message: `Network issue prevented direct delivery. Use one of the options below to reach ${CONTACT_EMAIL}.`,
        subject,
        body,
      };
    }
  }

  if (FORM_ENDPOINT) {
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          subject,
          name: payload.name.trim(),
          phone: payload.phone.trim(),
          email: payload.email.trim(),
          topic: payload.topic?.trim() || "General Study Abroad Guidance",
          destination: payload.country?.trim() || "Still exploring",
          program: payload.program?.trim() || "Not specified",
          message: payload.message?.trim() || "Not specified",
          source: payload.source,
        }),
      });

      if (response.ok) {
        return { status: "sent" };
      }

      return {
        status: "error",
        message: `We couldn't submit directly right now. Use one of the options below to reach ${CONTACT_EMAIL}.`,
        subject,
        body,
      };
    } catch {
      return {
        status: "error",
        message: `Network issue prevented direct delivery. Use one of the options below to reach ${CONTACT_EMAIL}.`,
        subject,
        body,
      };
    }
  }

  return { status: "fallback", subject, body };
}
