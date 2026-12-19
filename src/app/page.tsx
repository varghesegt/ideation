import type { Metadata } from "next";
import { HomeClient } from "@/components/sections/home-client";
import { SITE_NAME, SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Study abroad, thoughtfully`,
  description:
    "Personal study abroad guidance from Manapparai and Tiruchirappalli, Tamil Nadu. Explore 25+ destinations, scholarships, education loans from 12+ partners, and visa preparation.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
};

export default function HomePage() {
  return <HomeClient />;
}
