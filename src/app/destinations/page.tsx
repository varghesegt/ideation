import type { Metadata } from "next";
import { DestinationsClient } from "@/components/sections/destinations-client";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Study Destinations",
  description:
    "Compare 25+ global study destinations including the UK, Germany, USA, Canada, Australia, Ireland, France, Netherlands, and Singapore with Ideation Education Services.",
  alternates: {
    canonical: `${SITE_URL}/destinations/`,
  },
};

export default function DestinationsPage() {
  return <DestinationsClient />;
}
