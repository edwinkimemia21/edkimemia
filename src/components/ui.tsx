import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
      <p className={`${dark ? "text-gold-200" : "text-teal"} font-heading text-xs font-bold uppercase tracking-[0.22em]`}>{eyebrow}</p>
      <h2 className={`font-heading text-3xl md:text-4xl font-bold tracking-tight mt-3 ${dark ? "text-white" : "text-navy"}`}>{title}</h2>
      {description ? <p className={`mt-4 leading-7 ${dark ? "text-white/75" : "text-navy/70"}`}>{description}</p> : null}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-heading text-sm font-bold transition-all";
  if (variant === "primary")
    return (
      <Link href={href} className={`${base} bg-teal text-white hover:bg-teal-600 shadow-card`}>
        {children}
      </Link>
    );
  if (variant === "secondary")
    return (
      <Link href={href} className={`${base} bg-navy text-white hover:bg-navy-700`}>
        {children}
      </Link>
    );
  return (
    <Link href={href} className={`${base} border border-navy/15 bg-white text-navy hover:border-teal hover:text-teal-600`}>
      {children}
    </Link>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-bold text-teal-700">
      {children}
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs = [],
  bg = "/og-cover.svg",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs?: { label: string; href?: string }[];
  bg?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      {/* background image + gradient overlays for readability */}
      <div className="absolute inset-0" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bg}
          alt=""
          className="h-full w-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900/95 via-navy-900/85 to-teal-800/80" />
      </div>
      <div className="hero-grid absolute inset-0 opacity-30" aria-hidden />
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/25 blur-[100px]" aria-hidden />
      <div className="absolute -left-24 bottom-0 h-56 w-56 rounded-full bg-teal/40 blur-[100px]" aria-hidden />
      <Container className="relative py-12 md:py-16">
        <nav className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold" aria-label="Breadcrumb">
          <Link href="/" className="text-white/60 hover:text-gold-200">
            Home
          </Link>
          {crumbs.map((c) =>
            c.href ? (
              <span key={c.label} className="flex items-center gap-1.5">
                <span aria-hidden className="text-gold/70">/</span>
                <Link href={c.href} className="text-white/60 hover:text-gold-200">
                  {c.label}
                </Link>
              </span>
            ) : (
              <span key={c.label} className="flex items-center gap-1.5">
                <span aria-hidden className="text-gold/70">/</span>
                <span className="text-gold-200">{c.label}</span>
              </span>
            )
          )}
        </nav>
        <p className="mt-5 flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.22em] text-gold-200">
          <span className="h-px w-6 bg-gold/70" aria-hidden /> {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-heading text-4xl md:text-5xl font-bold tracking-tight">{title}</h1>
        {description ? <p className="mt-4 max-w-3xl text-[17px] leading-8 text-white/75">{description}</p> : null}
        <div className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-gold to-gold-200" aria-hidden />
      </Container>
      <div className="h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" aria-hidden />
    </section>
  );
}

export function Disclaimer() {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
      <p className="font-heading font-bold">Medical disclaimer</p>
      <p className="mt-1">
        Educational content only — not medical advice. Always seek the advice of your clinician with questions about a
        medical condition. No patient information is published on this site.
      </p>
    </div>
  );
}
