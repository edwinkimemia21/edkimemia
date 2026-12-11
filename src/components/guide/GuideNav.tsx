"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const SITE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/kidney-health", label: "Kidney Health" },
  { href: "/blog", label: "Blog" },
  { href: "/books", label: "Books" },
];

const GUIDE_LINKS = [
  { href: "#about-guide", label: "About the Guide" },
  { href: "#inside", label: "What's Inside" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function GuideNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/30 bg-navy-900/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between gap-2 px-5 sm:px-8">
        <a href="#top-guide" className="flex items-center gap-2.5" aria-label="Kidney Health Education Guide — back to top">
          <span className="relative block h-10 w-8 shrink-0 overflow-hidden rounded-[4px] ring-1 ring-gold/50" aria-hidden>
            <Image src="/guide/cover.jpeg" alt="" width={1024} height={1536} className="h-full w-full object-cover object-top" />
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-[13px] font-bold tracking-wide text-white">Kidney Health Education</span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-gold-200">
              Guide · KES 1,499
            </span>
          </span>
        </a>

        {/* Desktop — site links + guide anchors */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Guide page">
          {SITE_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-semibold text-white/80 hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <span aria-hidden className="mx-1.5 h-5 w-px bg-white/15" />
          {GUIDE_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-semibold text-white/80 hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#buy"
            data-analytics="guide_nav_get"
            className="rounded-full bg-gold px-5 py-2.5 font-heading text-[13px] font-bold text-navy hover:bg-gold-200"
          >
            Get the Guide
          </a>
          <button
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/40 text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="text-xl">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <nav
          className="border-t border-gold/30 bg-navy-900 px-5 pb-5 pt-3 lg:hidden"
          aria-label="Guide page mobile"
        >
          <div className="mx-auto grid max-h-[70vh] gap-1 overflow-y-auto">
            <p className="px-4 pb-1 pt-2 font-heading text-[11px] font-bold uppercase tracking-widest text-white/40">
              This guide
            </p>
            {GUIDE_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 font-heading text-sm font-bold text-white hover:bg-white/10"
              >
                {l.label}
              </a>
            ))}
            <p className="px-4 pb-1 pt-3 font-heading text-[11px] font-bold uppercase tracking-widest text-white/40">
              edkimemia.co.ke
            </p>
            {SITE_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 font-heading text-sm font-bold text-white hover:bg-white/10"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="#buy"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-gold px-5 py-3 text-center font-heading text-sm font-bold text-navy"
            >
              Get the Guide · KSh 1,499
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
