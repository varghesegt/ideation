export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const SITE_NAME = "Ideation Education Services";
export const SITE_LEGAL_NAME = "Ideation Edu Services (OPC) Private Limited";
export const SITE_TAGLINE = "Study Abroad Guidance · Tamil Nadu";
export const SITE_DESCRIPTION =
  "Personal, end-to-end study abroad guidance from Manapparai and Tiruchirappalli, Tamil Nadu. University shortlisting, scholarships, education loans, and visa preparation across 25+ countries.";

export const CONTACT_EMAIL = "ideationeduservices@gmail.com";
export const FOUNDED_YEAR = 2015;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.GITHUB_ACTIONS
    ? "https://varghesegt.github.io/ideation"
    : "http://localhost:3000")
).replace(/\/+$/, "");

export const SITE_ORIGIN = new URL(SITE_URL).origin;

export const FORM_ENDPOINT = (process.env.NEXT_PUBLIC_FORM_ENDPOINT || "").trim();
export const WEB3FORMS_KEY = (process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "").trim();
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
export const CONTACT_PHONE = (process.env.NEXT_PUBLIC_CONTACT_PHONE || "").trim();
export const BOOKING_URL = (process.env.NEXT_PUBLIC_BOOKING_URL || "").trim();
export const GA_ID = (process.env.NEXT_PUBLIC_GA_ID || "").trim();

export const COMPANY_INFO = {
  legalName: SITE_LEGAL_NAME,
  brand: SITE_NAME,
  founded: FOUNDED_YEAR,
  serviceAreas: ["Manapparai", "Tiruchirappalli", "Tamil Nadu"],
  region: "Tamil Nadu",
  country: "IN",
  headquarters: "Manapparai · Tiruchirappalli, Tamil Nadu, India",
  email: CONTACT_EMAIL,
  lastUpdated: "December 2026",
} as const;

export function buildGmailComposeUrl(subject: string, body: string): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_EMAIL,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
