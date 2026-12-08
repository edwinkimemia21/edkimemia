import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ShareButtons from "@/components/ShareButtons";

export const metadata: Metadata = {
  title: "Links",
  description:
    "All ED Kimemia links in one place — book a consultation, WhatsApp, email, books, articles and socials (@edkimemia).",
};

function RowIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const PATHS = {
  calendar: "M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  chat: "M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z",
  mail: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm2 2 7 6 7-6",
  book: "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5ZM4 20.5A2.5 2.5 0 0 1 6.5 18H20",
  doc: "M6 2h9l5 5v15H6V2Zm9 0v5h5M9 13h7M9 17h7",
  heart: "M12 20s-7-4.3-9.3-9A5.2 5.2 0 0 1 12 6.5 5.2 5.2 0 0 1 21.3 11C19 15.7 12 20 12 20Z",
  cap: "M2 9 12 4l10 5-10 5L2 9Zm4 3v5c0 1.5 3.6 3 8 3s8-1.5 8-3v-5M22 9v6",
  mic: "M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3ZM5 10a7 7 0 0 0 14 0M12 17v4",
};

const LINKS: { href: string; external?: boolean; icon: keyof typeof PATHS; title: string; sub: string; style: string }[] = [
  {
    href: "/consult",
    icon: "calendar",
    title: "Book a consultation",
    sub: "One-to-one kidney, pressure & sugar clarity",
    style: "bg-gold text-navy hover:bg-gold-200 border-transparent",
  },
  {
    href: "https://wa.me/254729396174?text=Hello%20ED%20Kimemia%2C%20I%27d%20like%20to%20make%20an%20enquiry.",
    external: true,
    icon: "chat",
    title: "WhatsApp — 0729 396 174",
    sub: "Fastest response, Mon–Sat",
    style: "bg-[#25D366] text-white hover:brightness-110 border-transparent",
  },
  {
    href: "mailto:consult@edkimemia.co.ke?subject=Enquiry%20via%20links%20page",
    icon: "mail",
    title: "consult@edkimemia.co.ke",
    sub: "Email for consults & detailed enquiries",
    style: "bg-white text-navy border-navy/15 hover:border-teal",
  },
  {
    href: "/books",
    icon: "book",
    title: "Shop the bookshelf",
    sub: "Softcopy KSh 499 · Hardcopy KSh 999 — M-Pesa",
    style: "bg-white text-navy border-navy/15 hover:border-teal",
  },
  {
    href: "/articles",
    icon: "doc",
    title: "Read the articles",
    sub: "56 evidence-based kidney health explainers",
    style: "bg-white text-navy border-navy/15 hover:border-teal",
  },
  {
    href: "/kidney-health",
    icon: "heart",
    title: "Kidney health hub",
    sub: "CKD, AKI, tests, dialysis & prevention",
    style: "bg-white text-navy border-navy/15 hover:border-teal",
  },
  {
    href: "/medical-education",
    icon: "cap",
    title: "Medical education",
    sub: "Lessons, pearls & teaching cases",
    style: "bg-white text-navy border-navy/15 hover:border-teal",
  },
  {
    href: "/contact",
    icon: "mic",
    title: "Speaking & collaborations",
    sub: "Teaching, research & media invitations",
    style: "bg-white text-navy border-navy/15 hover:border-teal",
  },
];

const SOCIALS = [
  { label: "X @edkimemia", href: "https://x.com/edkimemia" },
  { label: "Instagram @edkimemia", href: "https://www.instagram.com/edkimemia" },
  { label: "YouTube @edkimemia", href: "https://www.youtube.com/@edkimemia" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/edkimemia" },
];

export default function LinksPage() {
  return (
    <div className="pb-16 md:pb-20">
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0" aria-hidden>
          <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy to-teal-700" />
          <div className="hero-grid absolute inset-0 opacity-30" aria-hidden />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/25 blur-[100px]" aria-hidden />
        </div>
        <div className="relative mx-auto flex w-full max-w-md flex-col items-center px-5 pb-10 pt-12 text-center sm:px-8">
          <Image
            src="/image.png"
            alt="Portrait of ED Kimemia"
            width={1254}
            height={1254}
            className="h-24 w-24 rounded-full object-cover object-top ring-4 ring-gold/70"
            priority
          />
          <p className="mt-4 font-heading text-xl font-bold tracking-wide">ED KIMEMIA</p>
          <p className="mt-1 text-sm font-medium tracking-[0.14em] text-gold-200 uppercase">
            Kidney Health · Education
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
            Advancing Kidney Health Through Knowledge and Evidence. Nairobi, Kenya.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-bold text-white/80 hover:border-gold hover:text-gold-200"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-md px-5 sm:px-8">
        <div className="mt-8 grid gap-3">
          {LINKS.map((l) =>
            l.external ? (
              <a
                key={l.title}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-4 rounded-2xl border-2 px-5 py-4 shadow-card transition-all hover:-translate-y-0.5 ${l.style}`}
              >
                <RowIcon d={PATHS[l.icon]} />
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-heading text-[15px] font-bold leading-snug">{l.title}</span>
                  <span className="block truncate text-xs opacity-70">{l.sub}</span>
                </span>
                <span aria-hidden className="font-bold">→</span>
              </a>
            ) : (
              <Link
                key={l.title}
                href={l.href}
                className={`flex items-center gap-4 rounded-2xl border-2 px-5 py-4 shadow-card transition-all hover:-translate-y-0.5 ${l.style}`}
              >
                <RowIcon d={PATHS[l.icon]} />
                <span className="min-w-0 flex-1 text-left">
                  <span className="block font-heading text-[15px] font-bold leading-snug">{l.title}</span>
                  <span className="block truncate text-xs opacity-70">{l.sub}</span>
                </span>
                <span aria-hidden className="font-bold">→</span>
              </Link>
            )
          )}
        </div>

        <div className="mt-8 rounded-3xl border border-navy/10 bg-white p-6 shadow-card">
          <p className="text-center font-heading text-xs font-bold uppercase tracking-[0.2em] text-navy/50">
            Share this page
          </p>
          <div className="mt-3 flex justify-center">
            <ShareButtons title="ED Kimemia — all links" path="/links" />
          </div>
        </div>

        <p className="mt-6 text-center text-xs leading-5 text-navy/50">
          Educational content only — not medical advice · edkimemia.co.ke
        </p>
      </div>
    </div>
  );
}
