import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#172b43] font-sans-body flex flex-col">
      <Navbar />

      <main
        id="main-content"
        className="flex-1 flex items-center justify-center px-4 py-20"
      >
        <div className="max-w-lg text-center space-y-5">
          <div className="eyebrow-accent justify-center">Page not found</div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#102b50] tracking-tight">
            404
          </h1>
          <p className="text-sm sm:text-base text-[#64748b] leading-relaxed">
            The page you’re looking for may have moved or doesn’t exist. Let’s get you back on track.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link href="/" className="btn-primary">
              <span>Back to Home</span>
              <span>↗</span>
            </Link>
            <Link href="/services#loan-hub" className="btn-secondary">
              <span>Education Loan Hub</span>
            </Link>
            <Link href="/contact" className="btn-outline">
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
