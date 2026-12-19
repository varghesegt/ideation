import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { COMPANY_INFO, CONTACT_EMAIL, SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use and guidance disclaimers for Ideation Education Services.",
  alternates: {
    canonical: `${SITE_URL}/terms/`,
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#172b43] font-sans-body">
      <Navbar />

      <main id="main-content" className="py-16 sm:py-20">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-3 border-b border-[#dce4ef] pb-6">
            <div className="eyebrow-accent">Legal & disclaimers</div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#172b43]">
              Terms of Use
            </h1>
            <p className="text-xs text-[#64748b]">
              Last updated: {COMPANY_INFO.lastUpdated} · {COMPANY_INFO.legalName}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#dce4ef] p-6 sm:p-10 space-y-6 text-sm text-[#334155] leading-relaxed shadow-xs">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#172b43]">
                1. Informational guidance only
              </h2>
              <p>
                Content published on this website — including country summaries, study guides, loan estimates, and EMI calculator figures — is provided for general informational purposes only. It does not constitute legal, immigration, tax, or binding financial advice.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#172b43]">
                2. No guarantee of outcomes
              </h2>
              <p>
                University admissions, tuition waivers, scholarships, education loan sanctions, interest rates, and student visa decisions are determined solely by the respective institutions, financial lenders, and government immigration authorities. Ideation Education Services cannot guarantee admission, funding, or visa approvals.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#172b43]">
                3. Education loan & EMI estimates
              </h2>
              <p>
                Partner bank and NBFC details, interest rates, moratorium periods, and EMI calculations are indicative planning estimates. Actual terms vary based on applicant profile, co-applicant income, collateral, university tier, and current lender policies.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#172b43]">
                4. External links & trademarks
              </h2>
              <p>
                Bank, NBFC, and university names referenced on this site belong to their respective owners and are used purely to describe institutional options and pathways.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-[#172b43]">
                5. Questions
              </h2>
              <p>
                If you have questions about these terms, contact{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#1a56db] font-semibold hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </div>

          <div className="flex flex-wrap gap-3 text-xs">
            <Link href="/privacy-policy" className="text-[#1a56db] font-semibold hover:underline">
              Read Privacy Policy ↗
            </Link>
            <Link href="/" className="text-[#475569] font-semibold hover:text-[#1a56db]">
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
