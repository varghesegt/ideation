import type { Metadata } from "next";
import { TestimonialsClient } from "@/components/sections/testimonials-client";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Student Stories & Outcomes",
  description:
    "Read real study abroad student stories, scholarship wins, university admits, and visa preparation highlights from Ideation Education Services in Tamil Nadu.",
  alternates: {
    canonical: `${SITE_URL}/testimonials/`,
  },
};

export default function TestimonialsPage() {
  return <TestimonialsClient />;
}
