"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LeadModal } from "@/components/ui/lead-modal";
import { asset } from "@/lib/assets";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/services", label: "Our support" },
  { href: "/testimonials", label: "Student stories" },
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({ open: false, path: pathname });
  const [leadModalOpen, setLeadModalOpen] = useState(false);

  const mobileMenuOpen = menuState.open && menuState.path === pathname;

  const closeMenu = () => setMenuState({ open: false, path: pathname });
  const toggleMenu = () =>
    setMenuState((prev) => ({
      open: !(prev.open && prev.path === pathname),
      path: pathname,
    }));

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuState({ open: false, path: pathname });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#f7f9fc]/95 backdrop-blur-md border-b border-[#dce4ef] transition-all">
        <div className="max-w-[1160px] mx-auto px-3.5 sm:px-6 h-[58px] sm:h-[68px] flex items-center justify-between gap-3 sm:gap-5">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-2.5 select-none group flex-shrink-0"
            aria-label="Ideation Education Services"
          >
            <Image
              src={asset("/images/logo-emblem-dark.png")}
              alt="Ideation Education Crest"
              width={42}
              height={42}
              priority
              unoptimized
              className="h-[36px] sm:h-[42px] w-auto object-contain transition-transform group-hover:scale-105 duration-200 flex-shrink-0"
            />
            <div className="flex flex-col select-none">
              <span className="font-serif font-black text-[17px] sm:text-[19px] tracking-[0.03em] leading-tight text-[#102b50] group-hover:text-[#1a56db] transition-colors">
                IDEATION
              </span>
              <div className="flex items-center gap-1 sm:gap-1.5 mt-0.5">
                <span className="h-[1px] w-2 sm:w-2.5 bg-[#c59b27]/60" />
                <span className="text-[7.5px] sm:text-[8.5px] font-extrabold tracking-[0.22em] uppercase text-[#c59b27] leading-none">
                  EDU SERVICES
                </span>
                <span className="h-[1px] w-2 sm:w-2.5 bg-[#c59b27]/60" />
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[13px] text-[#41536a] font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`hover:text-[#1a56db] transition-colors ${
                    isActive ? "text-[#1a56db] font-bold" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLeadModalOpen(true)}
              className="inline-flex items-center gap-2 bg-[#1a56db] border border-[#1a56db] hover:bg-[#1243b4] hover:border-[#1243b4] text-white px-4.5 py-2.5 rounded text-[13px] font-bold transition-all shadow-xs cursor-pointer"
            >
              <span>Let’s talk</span>
              <span className="text-base leading-none">↗</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={toggleMenu}
            className="md:hidden text-[#172b43] p-1.5 cursor-pointer"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden bg-[#f7f9fc] border-b border-[#dce4ef] px-4 py-3.5 shadow-lg animate-in slide-in-from-top-2 duration-150"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col text-[13.5px] text-[#41536a] font-medium"
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`py-2.5 border-b border-[#dce4ef] hover:text-[#1a56db] ${
                      isActive ? "text-[#1a56db] font-bold" : ""
                    }`}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    setLeadModalOpen(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1a56db] text-white py-2.5 px-4 rounded text-[13px] font-bold cursor-pointer"
                >
                  <span>Let’s talk</span>
                  <span>↗</span>
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Global Lead / Consultation Modal */}
      <LeadModal
        isOpen={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
      />
    </>
  );
}
