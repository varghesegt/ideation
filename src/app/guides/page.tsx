import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock, Calendar } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BLOGS } from "@/data/blogs";
import { SITE_URL } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Study Abroad Guides",
  description:
    "Practical guides on tuition-free study in Germany (APS & blocked account), UK Graduate Route visas, and top global scholarships for Indian students.",
  alternates: {
    canonical: `${SITE_URL}/guides/`,
  },
};

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#172b43] font-sans-body">
      <Navbar />

      <main id="main-content">
        {/* Hero */}
        <section className="py-16 sm:py-20 bg-radial-[at_84%_4%] from-[#dfeaff] via-[#edf3ff] to-[#f7f9fc] border-b border-[#dce4ef]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="max-w-3xl space-y-4">
              <div className="eyebrow-accent">Study abroad library</div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] tracking-[-0.07em] text-[#172b43]">
                Clear guides for confident decisions.
              </h1>
              <p className="text-base sm:text-lg text-[#64748b] leading-relaxed max-w-2xl">
                Plain-English breakdowns of admissions, visa rules, blocked accounts, and scholarships for Indian students planning their next move.
              </p>
            </div>
          </div>
        </section>

        {/* Articles Grid */}
        <section className="py-16 sm:py-20">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BLOGS.map((article) => (
                <article
                  key={article.slug}
                  className="card-clean overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div
                      className={`h-36 bg-gradient-to-br ${article.coverGradient} p-5 flex flex-col justify-between text-white`}
                    >
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded-full w-fit backdrop-blur-xs">
                        <BookOpen className="w-3 h-3" />
                        <span>{article.category}</span>
                      </span>
                      <div className="flex items-center gap-3 text-[11px] text-white/85">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {article.readTime}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {article.publishedDate}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <h2 className="font-display font-bold text-lg text-[#172b43] leading-snug group-hover:text-[#1a56db] transition-colors">
                        <Link href={`/guides/${article.slug}`}>{article.title}</Link>
                      </h2>
                      <p className="text-xs sm:text-[13px] text-[#64748b] leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#edf2f7]">
                    <span className="text-[11px] text-[#64748b] font-medium truncate pr-2">
                      {article.author}
                    </span>
                    <Link
                      href={`/guides/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#1a56db] hover:text-[#1243b4] whitespace-nowrap"
                    >
                      <span>Read guide</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <p className="text-xs text-[#64748b] mt-10 max-w-3xl leading-relaxed">
              Visa policies, blocked account thresholds, and scholarship deadlines change periodically. Always confirm final figures with official embassy and university portals before submitting applications.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
