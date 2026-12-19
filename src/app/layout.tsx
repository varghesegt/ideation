import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import {
  BASE_PATH,
  COMPANY_INFO,
  CONTACT_EMAIL,
  FOUNDED_YEAR,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_ORIGIN,
  SITE_URL,
} from "@/lib/constants/site";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f7f9fc",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: `${SITE_NAME} | Study abroad, thoughtfully`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "study abroad consultancy Tamil Nadu",
    "study abroad Tiruchirappalli",
    "study abroad Manapparai",
    "overseas education loan India",
    "Germany APS consultant",
    "UK study visa guidance",
    "Ideation Education Services",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  icons: {
    icon: `${BASE_PATH}/images/favicon-64.png`,
    shortcut: `${BASE_PATH}/images/favicon-64.png`,
    apple: `${BASE_PATH}/images/favicon-64.png`,
  },
  openGraph: {
    title: `${SITE_NAME} — Your world of possibility`,
    description:
      "Thoughtful study abroad guidance, from your first conversation to your first day on campus.",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    locale: "en_IN",
    images: [
      {
        url: `${BASE_PATH}/images/logo-dark.png`,
        width: 279,
        height: 291,
        alt: `${SITE_NAME} Logo`,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${SITE_NAME} | Study abroad, thoughtfully`,
    description:
      "Thoughtful study abroad guidance from Tamil Nadu — admissions, scholarships, loans, and visa preparation.",
    images: [`${BASE_PATH}/images/logo-dark.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE_NAME,
  legalName: COMPANY_INFO.legalName,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo-dark.png`,
  email: CONTACT_EMAIL,
  foundingDate: String(FOUNDED_YEAR),
  description: SITE_DESCRIPTION,
  areaServed: [
    { "@type": "City", name: "Manapparai" },
    { "@type": "City", name: "Tiruchirappalli" },
    { "@type": "State", name: "Tamil Nadu" },
    { "@type": "Country", name: "India" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tiruchirappalli",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${plusJakartaSans.variable}`}
    >
      <body className="antialiased bg-[#f7f9fc] text-[#172b43] selection:bg-[#1a56db] selection:text-white">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
