"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { GUIDE_FAQS } from "./faqs";

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="grid gap-3" role="list">
      {GUIDE_FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            role="listitem"
            className={`rounded-2xl border bg-white shadow-card transition-colors ${
              isOpen ? "border-teal/40" : "border-navy/10"
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={`guide-faq-${i}`}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading font-bold text-navy"
            >
              <span>{f.q}</span>
              <span
                aria-hidden
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${
                  isOpen ? "rotate-45 bg-teal text-white" : "bg-mist text-teal"
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
            <div
              id={`guide-faq-${i}`}
              className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-6 text-[15px] leading-7 text-navy/75">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
