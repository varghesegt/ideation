import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { COMPANY_INFO, CONTACT_EMAIL, SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Ideation Education Services collects, uses, and protects enquiry information submitted on this website.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy/`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#172b43] font-sans-body">
      <Navbar />

      <main id="main-content" className="py-16 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-3 border-b border-[#dce4ef] pb-6">
            <div className="eyebrow-accent">Legal & data protection</div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#172b43]">
              Privacy Policy
            </h1>
            <p className="text-xs text-[#64748b]">
              Last updated: {COMPANY_INFO.lastUpdated} · {COMPANY_INFO.legalName}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#dce4ef] p-6 sm:p-10 space-y-6 text-sm text-[#334155] leading-relaxed shadow-xs">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#172b43]">
                1. Information we collect
              </h2>
              <p>
                When you submit an enquiry form or contact us directly, we collect only the details you choose to share — such as your name, phone or WhatsApp number, email address, destination of interest, intended course, and message. Please do not submit passport copies, financial records, Aadhaar/PAN numbers, or other sensitive documents through website enquiry forms.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#172b43]">
                2. How we use your information
              </h2>
              <p>
                Your information is used strictly to respond to your study abroad or education loan enquiry, schedule counseling conversations, and share relevant follow-up guidance you request. We do not sell or rent your personal data to third-party advertisers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#172b43]">
                3. Third-party services & hosting
              </h2>
              <p>
                This website is hosted statically on GitHub Pages. Depending on how you contact us, your enquiry may be routed through email providers (such as Gmail or your default mail client), optional form-delivery services, WhatsApp, or scheduling tools. Each external provider processes data under its own privacy terms. Basic privacy-focused analytics are loaded only if explicitly enabled by the site administrator.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#172b43]">
                4. Data retention & your rights
              </h2>
              <p>
                In line with India’s Digital Personal Data Protection (DPDP) Act principles, you may request access to, correction of, or deletion of the personal details you have shared with us at any time by emailing{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#1a56db] font-semibold hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#172b43]">
                5. Contact for privacy queries
              </h2>
              <p>
                {COMPANY_INFO.brand} ({COMPANY_INFO.headquarters})<br />
                Email:{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#1a56db] font-semibold hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </section>
          </div>

          <div className="flex flex-wrap gap-3 text-xs">
            <Link href="/terms" className="text-[#1a56db] font-semibold hover:underline">
              Read Terms of Use ↗
            </Link>
            <Link href="/contact" className="text-[#475569] font-semibold hover:text-[#1a56db]">
              Back to Contact
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
