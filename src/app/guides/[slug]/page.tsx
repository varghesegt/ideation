import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BLOGS } from "@/data/blogs";
import { SITE_NAME, SITE_URL } from "@/lib/constants/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOGS.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOGS.find((item) => item.slug === slug);

  if (!article) {
    return { title: "Guide Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `${SITE_URL}/guides/${article.slug}/`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      url: `${SITE_URL}/guides/${article.slug}/`,
    },
  };
}

function renderContentBlocks(content: string) {
  const lines = content
    .trim()
    .split("\n")
    .map((line) => line.trim());

  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyBase: number) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul
        key={`list-${keyBase}`}
        className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-[#334155] leading-relaxed"
      >
        {listItems.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((line, idx) => {
    if (!line) {
      flushList(idx);
      return;
    }

    if (line.startsWith("### ")) {
      flushList(idx);
      blocks.push(
        <h2
          key={`h2-${idx}`}
          className="font-display font-bold text-xl sm:text-2xl text-[#172b43] pt-4"
        >
          {line.slice(4)}
        </h2>
      );
      return;
    }

    if (line.startsWith("- ")) {
      listItems.push(line.slice(2));
      return;
    }

    flushList(idx);
    blocks.push(
      <p
        key={`p-${idx}`}
        className="text-sm sm:text-[15px] text-[#334155] leading-relaxed"
      >
        {line}
      </p>
    );
  });

  flushList(lines.length);
  return blocks;
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOGS.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    mainEntityOfPage: `${SITE_URL}/guides/${article.slug}/`,
  };

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#172b43] font-sans-body">
      <Navbar />

      <main id="main-content">
        <section
          className={`py-14 sm:py-20 bg-gradient-to-br ${article.coverGradient} text-white`}
        >
          <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-5">
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All study guides</span>
            </Link>

            <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
              {article.category}
            </span>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight">
              {article.title}
            </h1>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
              {article.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-white/85 pt-2">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {article.publishedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>
          </div>
        </section>

        <article className="py-14 sm:py-20">
          <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-6">
            <div className="bg-white rounded-xl border border-[#dce4ef] p-6 sm:p-10 shadow-xs space-y-4">
              {renderContentBlocks(article.content)}

              <div className="flex flex-wrap gap-2 pt-6 border-t border-[#edf2f7]">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-semibold bg-[#eaf1ff] text-[#1a56db] px-3 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#64748b] leading-relaxed">
              Disclaimer: Requirements, fees, blocked account amounts, and visa rules are subject to change by governments and universities. Verify current figures before applying.
            </p>

            <div className="bg-[#123b7a] text-white p-8 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <h2 className="font-display text-xl sm:text-2xl font-bold">
                  Need personal guidance on this pathway?
                </h2>
                <p className="text-xs sm:text-sm text-[#c2d0e4]">
                  Speak with our advisors in Manapparai & Tiruchirappalli or online.
                </p>
              </div>
              <Link href="/contact" className="btn-primary whitespace-nowrap">
                <span>Talk to an advisor</span>
                <span>↗</span>
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
