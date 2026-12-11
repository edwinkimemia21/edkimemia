"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const WA = `https://wa.me/254729396174?text=${encodeURIComponent(
  "Hello Edwin Kimemia, I'd like to order the Kidney Health Education Guide (KSh 1499, digital PDF)."
)}`;

/** Sticky bottom buy bar for /guide — appears after the hero, hides while #buy is on screen. */
export default function StickyBuyBar() {
  const [past, setPast] = useState(false);
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const buy = document.getElementById("buy");
    let obs: IntersectionObserver | null = null;
    if (buy) {
      obs = new IntersectionObserver(([e]) => setBuying(e.isIntersecting), { threshold: 0.15 });
      obs.observe(buy);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      obs?.disconnect();
    };
  }, []);

  if (!past || buying) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-navy-900/97 text-white shadow-soft backdrop-blur-xl"
      role="region"
      aria-label="Buy the Kidney Health Education Guide"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-2.5 sm:px-8">
        <span className="relative hidden h-12 w-9 shrink-0 overflow-hidden rounded-[4px] ring-1 ring-gold/50 sm:block" aria-hidden>
          <Image src="/guide/cover.jpeg" alt="" width={1024} height={1536} className="h-full w-full object-cover object-top" />
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate font-heading text-[13px] font-bold sm:text-sm">
            Kidney Health Education Guide
          </span>
          <span className="block text-[12px] text-gold-200">
            <strong>KSh 1,499</strong> · Digital PDF · M-Pesa
          </span>
        </span>
        <a
          href={WA}
          target="_blank"
          rel="noreferrer"
          aria-label="Order on WhatsApp"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white"
        >
          <svg viewBox="0 0 32 32" className="h-5 w-5 fill-current" aria-hidden>
            <path d="M16 3C9.4 3 4 8.4 4 15c0 2.4.7 4.6 1.9 6.5L4 29l7.7-1.8c1.8 1 3.9 1.5 6 1.5h.3c6.6 0 12-5.4 12-12S22.6 3 16 3z" />
          </svg>
        </a>
        <a
          href="#buy"
          data-analytics="guide_sticky_buy"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-5 py-3 font-heading text-[13px] font-bold text-navy hover:bg-gold-200 sm:px-7"
        >
          GET IT NOW <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </div>
  );
}
