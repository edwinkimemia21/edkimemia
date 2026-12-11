"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/guide", label: "Guide" },
  { href: "/kidney-health", label: "Kidney Health" },
  { href: "/medical-education", label: "Medical Education" },
  { href: "/chronic-diseases", label: "Chronic Diseases" },
  { href: "/blog", label: "Blog" },
  { href: "/books", label: "Books" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return window.removeEventListener("keydown", onKey);
  }, []);

  // The /guide sales page has its own dedicated nav — hide the site chrome there
  // so visitors only ever see a single navigation bar.
  if (pathname.startsWith("/guide")) return null;

  const pill = (active: boolean) =>
    `rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors ${
      active ? "bg-gold text-navy" : "text-white/80 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-gold/30 bg-navy-900/95 backdrop-blur-xl">
      <div className="relative mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between gap-2 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="ED Kimemia — home">
          <Image
            src="/logo.png"
            alt="ED Kimemia gold EK logo"
            width={1536}
            height={1024}
            className="h-10 w-auto rounded-md"
            priority
          />
          <span className="leading-tight">
            <span className="block font-heading text-[15px] font-bold tracking-wide text-white">ED KIMEMIA</span>
            <span className="block text-[11px] font-medium tracking-[0.14em] text-gold-200 uppercase">
              Kidney Health · Education
            </span>
          </span>
        </Link>

        {/* Desktop — spread section links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={pill(isActive(pathname, l.href))}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/consult"
            className="rounded-full bg-gold px-5 py-2.5 font-heading text-[13px] font-bold text-navy hover:bg-gold-200"
          >
            Book Consult
          </Link>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/40 text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="text-xl">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Mobile — overlay dropdown so page content never shifts */}
      {open && (
        <>
          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-[2px] lg:hidden"
          />
          <nav
            className="absolute inset-x-0 top-full z-50 border-b border-gold/30 bg-navy-900 px-5 pb-5 pt-3 shadow-soft lg:hidden"
            aria-label="Mobile"
          >
            <div className="mx-auto grid max-h-[70vh] gap-1 overflow-y-auto">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 font-heading text-sm font-bold ${
                  pathname === "/" ? "bg-gold text-navy" : "text-white hover:bg-white/10"
                }`}
              >
                Home
              </Link>
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 font-heading text-sm font-bold ${
                    isActive(pathname, l.href) ? "bg-gold text-navy" : "text-white hover:bg-white/10"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/consult"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-gold px-5 py-3 text-center font-heading text-sm font-bold text-navy"
              >
                Book Consult
              </Link>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
