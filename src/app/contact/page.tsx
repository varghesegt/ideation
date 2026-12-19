import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, MessageCircle, Mail, Phone } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/forms/contact-form";
import { asset } from "@/lib/assets";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_URL,
  buildWhatsAppUrl,
} from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    `Get in touch with Ideation Education Services in Manapparai and Tiruchirappalli, Tamil Nadu. Email ${CONTACT_EMAIL} or submit your study abroad enquiry online.`,
  alternates: {
    canonical: `${SITE_URL}/contact/`,
  },
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hi Ideation Education Services, I'd like to discuss my study abroad plans."
  );

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#172b43] font-sans-body">
      <Navbar />

      <main id="main-content">
        {/* Page Hero */}
        <section className="py-16 sm:py-20 bg-radial-[at_84%_4%] from-[#dfeaff] via-[#edf3ff] to-[#f7f9fc] border-b border-[#dce4ef]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="max-w-3xl space-y-4">
              <div className="eyebrow-accent">
                Your plans start with a conversation
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.06] tracking-[-0.07em] text-[#172b43]">
                We’d love to hear what you’re dreaming of.
              </h1>
              <p className="text-base sm:text-lg text-[#64748b] leading-relaxed max-w-2xl">
                Share a little about your plans. Our team can help you understand the next steps and the options worth exploring.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content & Form Split */}
        <section id="enquiry" className="py-16 sm:py-24">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Info Column */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="eyebrow-accent">Send us a note</div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#172b43] mt-2 mb-3">
                    Let’s talk about your study abroad plans.
                  </h2>
                  <p className="text-xs sm:text-sm text-[#64748b] leading-relaxed">
                    Tell us where you are in your journey. A member of our team will follow up using the details you provide.
                  </p>
                </div>

                {/* Photo Panel */}
                <div className="relative aspect-video w-full rounded-[6px] overflow-hidden shadow-lg border border-[#dce4ef] bg-[#edf3ff]">
                  <Image
                    src={asset("/images/contact-counseling.jpg")}
                    alt="Study abroad advisor having a personal counseling conversation with two students"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="object-cover object-center"
                  />
                </div>

                {/* Office Card */}
                <div className="card-clean p-6 space-y-3">
                  <div className="flex items-center gap-3 pb-2.5 border-b border-[#dce4ef]">
                    <Image
                      src={asset("/images/logo-dark.png")}
                      alt="Ideation Education Services"
                      width={140}
                      height={48}
                      unoptimized
                      className="h-12 w-auto object-contain"
                    />
                    <div>
                      <h3 className="font-display font-bold text-base text-[#172b43] leading-tight">
                        Ideation Education Services
                      </h3>
                      <span className="text-[10px] text-[#64748b] tracking-wider uppercase font-semibold">
                        Registered Office
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="flex items-center gap-2 text-[#1a56db] font-medium hover:underline break-all"
                    >
                      <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{CONTACT_EMAIL}</span>
                    </a>
                    {CONTACT_PHONE && (
                      <a
                        href={`tel:${CONTACT_PHONE.replace(/[^+\d]/g, "")}`}
                        className="flex items-center gap-2 text-[#172b43] hover:text-[#1a56db] font-medium"
                      >
                        <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{CONTACT_PHONE}</span>
                      </a>
                    )}
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-emerald-700 hover:underline font-medium"
                      >
                        <MessageCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Chat on WhatsApp ↗</span>
                      </a>
                    )}
                    {BOOKING_URL && (
                      <a
                        href={BOOKING_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[#1a56db] hover:underline font-medium"
                      >
                        <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>Book a 15-min call slot ↗</span>
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-[#64748b] leading-relaxed pt-1">
                    Manapparai · Tiruchirappalli<br />
                    Tamil Nadu, India
                  </p>
                  <p className="text-[11px] text-[#7385a3]">
                    Appointments by arrangement
                  </p>
                </div>
              </div>

              {/* Right Form Column */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
