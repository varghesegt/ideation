import type { Metadata } from "next";
import { ServicesClient } from "@/components/sections/services-client";
import { FAQS } from "@/data/faq";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Our Support & Education Loan Hub",
  description:
    "Explore end-to-end study abroad counseling, application support, visa preparation, 12+ education loan & NBFC partners, interactive EMI calculator, and FAQs.",
  alternates: {
    canonical: `${SITE_URL}/services/`,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <ServicesClient />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
