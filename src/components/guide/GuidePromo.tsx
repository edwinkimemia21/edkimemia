import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BookOpen } from "lucide-react";

/**
 * Reusable cross-site promotion for the Kidney Health Education Guide.
 * - GuideBanner: full-width band (homepage, kidney-health, blog index).
 * - GuideInlineCard: compact sidebar card (blog article sidebar).
 */

const WA = `https://wa.me/254729396174?text=${encodeURIComponent(
  "Hello Edwin Kimemia, I'd like to order the Kidney Health Education Guide (KSh 1499, digital PDF)."
)}`;

export function GuideBanner({ heading = "Your Kidneys Work Every Day. Are You Taking Care of Them?" }: { heading?: string }) {
  return (
    <section aria-label="Kidney Health Education Guide promotion" className="relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/guide/landscape-promo.jpeg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/85 to-navy-900/40" />
      </div>
      <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[120px_1fr_auto] lg:items-center">
        {/* Small screens: show the landscape artwork (cover thumb is desktop-only) */}
        <div className="overflow-hidden rounded-2xl ring-1 ring-white/15 lg:hidden" aria-hidden>
          <Image
            src="/guide/landscape-promo.jpeg"
            alt=""
            width={1536}
            height={1024}
            className="aspect-[3/2] w-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="hidden lg:block">
          <div className="overflow-hidden rounded-xl ring-2 ring-gold/60 shadow-soft">
            <Image
              src="/guide/cover.jpeg"
              alt="Kidney Health Education Guide book cover"
              width={1024}
              height={1536}
              className="aspect-[2/3] w-full object-cover object-top"
              loading="lazy"
            />
          </div>
        </div>
        <div>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-gold-200">
            Featured guide · Digital PDF · KSh 1,499
          </p>
          <h2 className="mt-3 font-heading text-2xl md:text-3xl font-bold tracking-tight">{heading}</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-white/70">
            The Kidney Health Education Guide — 8 plain-English modules, Kenya-relevant examples, screening
            checklists and templates. Pay with M-Pesa, read on any device.
          </p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-bold text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-3.5 w-3.5 text-gold-200" aria-hidden /> Evidence-informed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-3.5 w-3.5 text-gold-200" aria-hidden /> Kenya-relevant
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-3.5 w-3.5 text-gold-200" aria-hidden /> Instant delivery
            </span>
          </p>
        </div>
        <div className="flex flex-col gap-2.5">
          <Link
            href="/guide"
            data-analytics="guide_promo_banner_view"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold px-7 py-3.5 font-heading text-sm font-bold text-navy hover:bg-gold-200"
          >
            Get the Guide <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/25 px-7 py-3.5 font-heading text-sm font-bold text-white hover:bg-white hover:text-navy"
          >
            WhatsApp to order
          </a>
        </div>
      </div>
    </section>
  );
}

export function GuideInlineCard() {
  return (
    <section
      aria-label="Kidney Health Education Guide"
      className="overflow-hidden rounded-3xl border border-gold/40 bg-white shadow-card"
    >
      <Link href="/guide" className="block" aria-label="View the Kidney Health Education Guide">
        <Image
          src="/guide/cover.jpeg"
          alt="Kidney Health Education Guide by Edwin Kimemia — book cover"
          width={1024}
          height={1536}
          className="aspect-[2/3] w-full object-cover object-top"
          loading="lazy"
        />
      </Link>
      <div className="p-5">
        <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-gold-600">
          Featured guide
        </p>
        <Link href="/guide" className="mt-1.5 block font-heading text-lg font-bold leading-snug text-navy hover:text-teal-600">
          Kidney Health Education Guide
        </Link>
        <p className="mt-1.5 text-[13px] leading-6 text-navy/65">
          Understand your kidneys, recognise risks, protect your future. Digital PDF.
        </p>
        <p className="mt-2 text-sm font-bold text-navy">
          KSh 1,499 <span className="font-medium text-navy/50">· M-Pesa · Instant delivery</span>
        </p>
        <div className="mt-3 grid gap-2">
          <Link
            href="/guide"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-700"
          >
            Get the Guide <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#25D366] px-5 py-2.5 text-sm font-bold text-[#0e7a3d] hover:bg-[#25D366] hover:text-white"
          >
            WhatsApp to order
          </a>
        </div>
      </div>
    </section>
  );
}

/**
 * In-article promo for blog posts — landscape artwork, hard-sell copy,
 * dual CTA. Render inside the article column after the body/references.
 */
export function GuideArticlePromo() {
  return (
    <section
      aria-label="Get the Kidney Health Education Guide"
      className="my-10 overflow-hidden rounded-3xl border border-gold/40 bg-navy-900 text-white shadow-soft"
    >
      <Link href="/guide" className="block" aria-label="View the Kidney Health Education Guide">
        <Image
          src="/guide/landscape-promo.jpeg"
          alt="Kidney Health Education Guide by Edwin Kimemia — Understand Your Kidneys. Prevent Kidney Disease. Protect Your Future."
          width={1536}
          height={1024}
          className="aspect-[3/2] w-full object-cover"
          loading="lazy"
        />
      </Link>
      <div className="p-6 md:p-8">
        <p className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-200">
          <BookOpen className="h-4 w-4" aria-hidden /> Liked this article? Get the full guide
        </p>
        <h2 className="mt-2 font-heading text-2xl font-bold leading-tight md:text-[1.7rem]">
          Go Beyond Articles — Own the Complete Kidney Health Education Guide.
        </h2>
        <p className="mt-3 text-[15px] leading-7 text-white/70">
          8 plain-English modules, Kenya-relevant examples, screening checklists, food charts and tracking
          templates — everything in one digital PDF for <strong className="text-white">KSh 1,499</strong>.
          Pay with M-Pesa and start reading in minutes.
        </p>
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          <Link
            href="/guide"
            data-analytics="guide_article_promo"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-heading text-sm font-bold text-navy hover:bg-gold-200"
          >
            GET THE GUIDE NOW <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 font-heading text-sm font-bold text-white hover:bg-white hover:text-navy"
          >
            Order on WhatsApp
          </a>
        </div>
        <p className="mt-3 text-center text-xs text-white/50">
          One-time payment · Instant delivery · Read on phone, tablet &amp; computer
        </p>
      </div>
    </section>
  );
}
