"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/faq";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("f1");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Questions" },
    { id: "general", label: "General" },
    { id: "costs", label: "Costs & Funding" },
    { id: "visas", label: "Visas & Work Rights" },
    { id: "universities", label: "Universities" },
  ];

  const filteredFaqs =
    activeCategory === "all"
      ? FAQS
      : FAQS.filter((f) => f.category === activeCategory);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-7">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            aria-pressed={activeCategory === cat.id}
            className={`px-4 py-2 text-xs font-semibold rounded-md transition-all cursor-pointer ${
              activeCategory === cat.id
                ? "bg-[#1a56db] text-white shadow-xs"
                : "bg-white text-[#41536a] border border-[#dce4ef] hover:border-[#1a56db] hover:text-[#1a56db]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          const panelId = `faq-panel-${faq.id}`;
          return (
            <div
              key={faq.id}
              className={`rounded-xl border transition-all duration-200 ${
                isOpen
                  ? "bg-white border-[#cadbfa] shadow-sm"
                  : "bg-white border-[#dce4ef] hover:border-[#aac2e8]"
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#1a56db] text-white"
                        : "bg-[#eaf1ff] text-[#1a56db]"
                    }`}
                  >
                    Q
                  </span>
                  <h3 className="font-display font-bold text-[#172b43] text-sm sm:text-base leading-snug">
                    {faq.question}
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 flex-shrink-0 ${
                    isOpen
                      ? "rotate-180 bg-[#eaf1ff] text-[#1a56db]"
                      : "bg-[#f1f5f9] text-[#64748b]"
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1 pl-15 sm:pl-16 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#edf2f7] animate-fade-in"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
