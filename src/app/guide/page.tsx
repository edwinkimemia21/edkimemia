import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  BookOpen,
  HeartPulse,
  Apple,
  FlaskConical,
  BellRing,
  Stethoscope,
  Home,
  Users,
  Check,
  Star,
  FileText,
  ClipboardCheck,
  Activity,
  CalendarCheck,
  BookMarked,
  Phone,
  Mail,
  ArrowRight,
  Sparkles,
  BadgeCheck,
} from "lucide-react";
import { Container, SectionHeading, Disclaimer } from "@/components/ui";
import ShareButtons from "@/components/ShareButtons";
import BookMockup from "@/components/guide/BookMockup";
import GuideNav from "@/components/guide/GuideNav";
import StickyBuyBar from "@/components/guide/StickyBuyBar";
import GuideBuy from "@/components/guide/GuideBuy";
import FaqAccordion from "@/components/guide/FaqAccordion";
import { GUIDE_FAQS } from "@/components/guide/faqs";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://edkimemia.co.ke";
const CANONICAL = `${SITE_URL}/guide`;
const PRICE = 1499;
const WA_ORDER = `https://wa.me/254729396174?text=${encodeURIComponent(
  "Hello Edwin Kimemia, I'd like to order the Kidney Health Education Guide (KSh 1499, digital PDF)."
)}`;

export const metadata: Metadata = {
  title: "Kidney Health Education Guide | Understand Your Kidneys. Prevent Kidney Disease.",
  description:
    "The Kidney Health Education Guide by Edwin Kimemia — evidence-informed, easy-to-understand kidney health learning for Kenya, East Africa and beyond. 8 modules, Kenya-relevant examples, screening checklists. Digital PDF, KSh 1,499 via M-Pesa.",
  keywords: [
    "Kidney Health Education Guide",
    "kidney health in Kenya",
    "kidney disease prevention",
    "chronic kidney disease education",
    "kidney-friendly diet",
    "kidney function tests",
    "kidney disease symptoms",
    "how to protect your kidneys",
    "diabetes and kidney disease",
    "hypertension and kidney disease",
  ],
  alternates: { canonical: "/guide" },
  openGraph: {
    type: "website",
    url: CANONICAL,
    siteName: "ED Kimemia",
    title: "Kidney Health Education Guide — Understand Your Kidneys. Protect Your Future.",
    description:
      "Evidence-informed kidney health education in simple English. 8 modules, Kenya-relevant guidance, practical checklists. Digital PDF · KSh 1,499.",
    images: [{ url: `${SITE_URL}/guide/landscape-promo.jpeg`, width: 1536, height: 1024, alt: "Kidney Health Education Guide by Edwin Kimemia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kidney Health Education Guide | ED Kimemia",
    description: "Understand your kidneys. Recognise risks. Protect your future. Digital PDF · KSh 1,499.",
    images: [`${SITE_URL}/guide/landscape-promo.jpeg`],
  },
  robots: { index: true, follow: true },
};

const MODULES = [
  {
    n: "01",
    icon: BookOpen,
    title: "Understanding Your Kidneys",
    body: "Learn kidney anatomy, functions and how the kidneys work — in plain language with clear visuals.",
  },
  {
    n: "02",
    icon: HeartPulse,
    title: "Understanding Kidney Disease",
    body: "Explore acute kidney injury, chronic kidney disease and common causes — without jargon.",
  },
  {
    n: "03",
    icon: ShieldCheck,
    title: "Kidney Disease Prevention",
    body: "Discover practical steps to reduce preventable kidney disease risks in everyday life.",
  },
  {
    n: "04",
    icon: Apple,
    title: "Kidney-Friendly Nutrition",
    body: "Understand salt, protein, potassium, phosphorus and healthy eating — with Kenyan foods.",
  },
  {
    n: "05",
    icon: BellRing,
    title: "Early Warning Signs",
    body: "Recognise possible symptoms and understand why screening matters — early awareness saves kidneys.",
  },
  {
    n: "06",
    icon: FlaskConical,
    title: "Kidney Function Tests",
    body: "Understand creatinine, eGFR, urinalysis and urine albumin testing — and what to ask your clinician.",
  },
  {
    n: "07",
    icon: Stethoscope,
    title: "Living With Kidney Disease",
    body: "Explore treatment options, lifestyle management and follow-up care with confidence.",
  },
  {
    n: "08",
    icon: Home,
    title: "Kidney Health in Kenya",
    body: "Learn using relevant Kenyan foods, common health conditions and practical healthcare examples.",
  },
];

const DIFFERENTIATORS = [
  "Written in simple, understandable English",
  "Evidence-informed medical information",
  "Relevant to Kenyan and African communities",
  "Practical everyday health advice",
  "Explains commonly requested kidney tests",
  "Helps readers prepare for healthcare consultations",
  "Covers prevention and living with kidney disease",
];

const TOOLKIT = [
  {
    icon: BookMarked,
    title: "Complete Education Guide",
    body: "The full Kidney Health Education Guide — 8 easy-to-follow chapters with practical examples.",
    tag: "Core",
  },
  {
    icon: Activity,
    title: "Kidney Disease Staging Reference",
    body: "A clear GFR × albuminuria reference so staging conversations make sense.",
    tag: "Reference",
  },
  {
    icon: Apple,
    title: "Kidney-Friendly Food Education Chart",
    body: "Salt, protein, potassium and phosphorus — with Kenyan foods in view.",
    tag: "Nutrition",
  },
  {
    icon: ClipboardCheck,
    title: "Kidney Health Screening Checklist",
    body: "Know which checks to discuss and when — eGFR, uACR, pressure and sugar.",
    tag: "Checklist",
  },
  {
    icon: HeartPulse,
    title: "Blood Pressure Tracking Template",
    body: "A simple log to carry trends to every clinic visit.",
    tag: "Template",
  },
  {
    icon: CalendarCheck,
    title: "Kidney Health Action Plan",
    body: "Turn learning into next steps — personal, practical, reviewable.",
    tag: "Planner",
  },
  {
    icon: FileText,
    title: "Medical Terminology Glossary",
    body: "Creatinine, eGFR, albuminuria and more — explained in plain English.",
    tag: "Glossary",
  },
];

const AUDIENCES = [
  { icon: ShieldCheck, title: "Protect your kidneys", body: "Health-conscious adults who want clear, reliable kidney health knowledge." },
  { icon: Activity, title: "Living with diabetes", body: "Understand screening, food choices and follow-up that protect kidneys." },
  { icon: HeartPulse, title: "Living with hypertension", body: "See the pressure–kidney connection and what good control looks like." },
  { icon: Users, title: "Family history of kidney disease", body: "Know your risk, when to get tested, and what to ask at the clinic." },
  { icon: Stethoscope, title: "Diagnosed with kidney disease", body: "Make sense of stages, tests and daily management — alongside your clinician." },
  { icon: Users, title: "Caregivers & family", body: "Support loved ones with confidence, from meals to medicines to visits." },
];

function trackAttrs(event: string) {
  return { "data-analytics": event } as const;
}

export default function GuidePage() {
  const bookJsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "Kidney Health Education Guide",
    alternateName: "Understand Your Kidneys. Prevent Kidney Disease. Protect Your Future.",
    author: { "@type": "Person", name: "Edwin Kimemia", url: `${SITE_URL}/about`, jobTitle: "Registered Clinical Officer with nephrology focus" },
    url: CANONICAL,
    bookFormat: "https://schema.org/EBook",
    inLanguage: "en",
    image: `${SITE_URL}/guide/cover.jpeg`,
    description:
      "Comprehensive patient education on kidney anatomy, kidney disease, prevention, nutrition, warning signs, kidney function tests, living with kidney disease, and Kenya-relevant examples.",
    offers: {
      "@type": "Offer",
      price: PRICE,
      priceCurrency: "KES",
      availability: "https://schema.org/InStock",
      url: CANONICAL,
    },
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GUIDE_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Kidney Health Education Guide", item: CANONICAL },
    ],
  };

  return (
    <div id="top-guide" className="scroll-smooth pb-20">
      <StickyBuyBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* 1 — ANNOUNCEMENT BAR */}
      <div className="bg-navy-900 text-white">
        <Container className="flex items-center justify-center gap-3 py-2.5 text-center text-[13px]">
          <Sparkles className="h-3.5 w-3.5 text-gold-200" aria-hidden />
          <p className="font-medium text-white/85">
            Take charge of your kidney health. Start learning today.
            <a
              href="#inside"
              className="ml-2 font-bold text-gold-200 underline underline-offset-2 hover:text-white"
              {...trackAttrs("guide_announcement_explore")}
            >
              Explore the Guide →
            </a>
          </p>
        </Container>
      </div>

      {/* 2 — GUIDE NAV (single sticky nav on this page; site chrome is hidden here) */}
      <GuideNav />

      {/* 3 — HERO */}
      <section className="relative flex min-h-[calc(100svh-68px)] items-center overflow-hidden bg-gradient-to-b from-white via-mist to-white">
        <div aria-hidden className="hero-grid absolute inset-0 opacity-50" />
        <div aria-hidden className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-teal/10 blur-[100px]" />
        <div aria-hidden className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-gold/15 blur-[100px]" />
        <Container className="relative grid w-full gap-12 py-10 md:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="fade-up inline-flex items-center gap-2 rounded-full border border-teal/25 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-teal-700 shadow-card">
              <span aria-hidden className="h-2 w-2 rounded-full bg-teal" /> Your guide to better kidney health
            </p>
            <h1 className="fade-up fade-up-1 mt-6 font-heading text-4xl md:text-[3.3rem] font-bold leading-[1.08] tracking-tight text-navy">
              Your Kidneys Work Every Day.{" "}
              <span className="text-teal-600">Are You Taking Care of Them?</span>
            </h1>
            <p className="fade-up fade-up-2 mt-5 max-w-xl text-[17px] leading-8 text-navy/70">
              Your kidneys play a vital role in keeping your body healthy. Yet kidney disease can develop
              silently. Discover how your kidneys work, recognise warning signs, understand your risk factors
              and learn practical ways to protect your kidney health.
            </p>
            <div className="fade-up fade-up-3 mt-8 flex flex-wrap gap-3">
              <a
                href="#buy"
                className="inline-flex items-center gap-2 rounded-full bg-teal px-8 py-4 font-heading text-sm font-bold text-white shadow-card hover:bg-teal-600"
                {...trackAttrs("guide_hero_buy")}
              >
                GET YOUR COPY TODAY <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href="#inside"
                className="inline-flex items-center justify-center rounded-full border border-navy/15 bg-white px-8 py-4 font-heading text-sm font-bold text-navy hover:border-teal hover:text-teal-600"
                {...trackAttrs("guide_hero_explore")}
              >
                Explore What&apos;s Inside
              </a>
            </div>
          </div>
          <div className="fade-up fade-up-2 relative">
            <BookMockup />
            <div className="mx-auto mt-10 flex max-w-[420px] items-center justify-between gap-3 text-[12px] font-bold text-navy/60">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" aria-hidden /> Evidence-informed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-3.5 w-3.5 text-teal-600" aria-hidden /> Kenya-relevant
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-teal-600" aria-hidden /> Medically responsible
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* 3b — INSTANT ACCESS (buy/payment right after the hero) */}
      <section className="border-b border-navy/10 bg-white py-14 md:py-20" aria-labelledby="quick-buy-heading">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <div className="flex items-center gap-4">
              <span className="relative block h-28 w-[74px] shrink-0 overflow-hidden rounded-lg ring-1 ring-navy/15 shadow-card" aria-hidden>
                <Image src="/guide/cover.jpeg" alt="" width={1024} height={1536} className="h-full w-full object-cover object-top" />
              </span>
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-teal">
                  Instant access
                </p>
                <h2 id="quick-buy-heading" className="mt-1 font-heading text-3xl md:text-4xl font-bold tracking-tight text-navy">
                  Get the Guide Right Now.
                </h2>
              </div>
            </div>
            <p className="mt-5 leading-8 text-navy/70">
              Pay securely with M-Pesa and your download link appears immediately after confirmation.
              One-time payment of <strong className="text-navy">KSh 1,499</strong> — no subscription,
              read on phone, tablet or computer.
            </p>
            <ul className="mt-5 space-y-2.5">
              {[
                "All 8 modules + 7 bonus companions included",
                "Secure STK push — enter your M-Pesa PIN on your phone",
                "Receipt stored · download link tied to your order",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px] font-semibold text-navy">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal text-white" aria-hidden>
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-navy/60">
              Prefer to order manually?{" "}
              <a href={WA_ORDER} target="_blank" rel="noreferrer" className="font-bold text-teal underline">
                WhatsApp 0729 396 174 →
              </a>
            </p>
          </div>
          <div className="text-navy">
            <GuideBuy ns="quick" />
          </div>
        </Container>
      </section>

      {/* 4 — PROBLEM & AWARENESS */}
      <section className="bg-navy py-16 md:py-24 text-white" aria-labelledby="silent-heading">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-gold-200">
              Why this matters
            </p>
            <h2 id="silent-heading" className="mt-3 font-heading text-3xl md:text-4xl font-bold tracking-tight">
              Kidney Disease Doesn&apos;t Always Announce Itself.
            </h2>
            <p className="mt-4 leading-8 text-white/70">
              Many people living with early kidney disease may have no obvious symptoms. Understanding your
              risk factors and knowing when to get tested are important steps towards protecting your health.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                t: "Silent Progression",
                b: "Kidney disease may develop without obvious symptoms. By the time tiredness or swelling appears, function may already be reduced.",
              },
              {
                t: "Common Risk Factors",
                b: "Diabetes, high blood pressure and other conditions can increase kidney disease risk — often quietly, over years.",
              },
              {
                t: "Early Awareness Matters",
                b: "Appropriate screening and timely medical care can help identify kidney problems earlier, when more can be done.",
              },
            ].map((c, i) => (
              <article
                key={c.t}
                className="rounded-3xl border border-white/10 bg-white/[0.06] p-7 backdrop-blur ring-1 ring-white/5"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold font-heading text-sm font-bold text-navy" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold">{c.t}</h3>
                <p className="mt-2 text-[15px] leading-7 text-white/70">{c.b}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href="#buy"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-heading text-sm font-bold text-navy hover:bg-gold-200"
              {...trackAttrs("guide_problem_cta")}
            >
              Learn How to Protect Your Kidneys <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <p className="mt-3 text-xs text-white/50">Educational content only — not medical advice.</p>
          </div>
        </Container>
      </section>

      {/* 5 — INTRODUCING THE GUIDE */}
      <section id="about-guide" className="scroll-mt-32 py-16 md:py-24" aria-labelledby="meet-guide">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="order-2 lg:order-1">
            <BookMockup compact />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="About the guide"
              title="Meet Your Practical Guide to Understanding Kidney Health."
            />
            <p className="mt-5 leading-8 text-navy/75">
              A comprehensive patient education resource that makes complex kidney health information easier
              to understand — written in simple English, grounded in evidence, and illustrated with practical
              Kenyan examples.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["Digital PDF format", "Read on any device"],
                ["Easy-to-follow chapters", "8 structured modules"],
                ["Practical examples", "Foods, tests & visits"],
                ["Kenya-relevant information", "Local context throughout"],
              ].map(([t, s]) => (
                <li key={t} className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-white p-4 shadow-card">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700" aria-hidden>
                    <Check className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block font-heading text-[15px] font-bold text-navy">{t}</span>
                    <span className="block text-[13px] text-navy/60">{s}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#buy"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-8 py-4 font-heading text-sm font-bold text-white hover:bg-navy-700"
                {...trackAttrs("guide_about_cta")}
              >
                Get Instant Access <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={WA_ORDER}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border-2 border-[#25D366] px-8 py-[14px] font-heading text-sm font-bold text-[#0e7a3d] hover:bg-[#25D366] hover:text-white"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 6 — WHAT YOU WILL LEARN */}
      <section id="inside" className="scroll-mt-32 border-y border-navy/10 bg-white py-16 md:py-24" aria-labelledby="learn-heading">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Curriculum"
            title="Everything You Need to Understand Your Kidney Health."
            description="Eight carefully sequenced modules — from how kidneys work to living well with kidney disease."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MODULES.map((m) => (
              <article
                key={m.n}
                className="card-hover group rounded-3xl border border-navy/10 bg-mist/60 p-6 shadow-card hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold-200 ring-1 ring-gold/50" aria-hidden>
                    <m.icon className="h-6 w-6" />
                  </span>
                  <span className="font-heading text-sm font-bold text-navy/25" aria-hidden>
                    {m.n}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-[17px] font-bold leading-snug text-navy">
                  Module {m.n.slice(1)}: {m.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-navy/65">{m.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href="#buy"
              className="inline-flex items-center gap-2 rounded-full bg-teal px-8 py-4 font-heading text-sm font-bold text-white hover:bg-teal-600"
              {...trackAttrs("guide_modules_cta")}
            >
              Start Learning Today <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </Container>
      </section>

      {/* 7 — WHAT MAKES THIS GUIDE DIFFERENT */}
      <section className="py-16 md:py-24" aria-labelledby="different-heading">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Why this guide"
              title="More Than Information. Practical Knowledge You Can Use."
            />
            <p className="mt-5 leading-8 text-navy/70">
              Most kidney information online is either too technical or too shallow. This guide is built for
              real life — clear enough for first-time readers, practical enough to carry into your next
              clinic visit.
            </p>
            <div className="mt-6 rounded-3xl border border-gold/40 bg-gold-100/50 p-6">
              <p className="font-heading text-sm font-bold uppercase tracking-widest text-gold-700">
                Our promise
              </p>
              <p className="mt-2 text-[15px] leading-7 text-navy/80">
                No fearmongering. No exaggerated claims. No suggestion that reading prevents, treats or cures
                kidney disease. Just honest, responsible education that helps you make informed decisions with
                your clinician.
              </p>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {DIFFERENTIATORS.map((d) => (
              <li
                key={d}
                className="flex items-start gap-3 rounded-2xl border border-navy/10 bg-white p-5 shadow-card"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal text-white" aria-hidden>
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-[15px] font-semibold leading-6 text-navy">{d}</span>
              </li>
            ))}
            <li className="rounded-2xl bg-navy p-5 text-white sm:col-span-2">
              <p className="text-[15px] leading-7 text-white/85">
                <strong className="text-gold-200">Medically responsible by design:</strong> every chapter
                encourages appropriate screening and timely care — and points you back to your own clinician
                for personal decisions.
              </p>
            </li>
          </ul>
        </Container>
      </section>

      {/* 8 — WHAT YOU GET */}
      <section className="border-y border-gold/30 bg-gradient-to-b from-gold-100/60 to-white py-16 md:py-24" aria-labelledby="toolkit-heading">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Your toolkit"
            title="Your Kidney Health Learning Toolkit."
            description="The complete guide plus seven practical companions — references, charts and templates you will actually use."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TOOLKIT.map((t) => (
              <article key={t.title} className="card-hover rounded-3xl border border-gold/40 bg-white p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-gold-200" aria-hidden>
                    <t.icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-mist border border-navy/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy/60">
                    {t.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">{t.title}</h3>
                <p className="mt-2 text-sm leading-6 text-navy/65">{t.body}</p>
                <span aria-hidden className="mt-4 block h-1 w-10 rounded-full bg-gold" />
              </article>
            ))}
            {/* pricing teaser card */}
            <article className="flex flex-col justify-between rounded-3xl bg-navy p-6 text-white shadow-soft">
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-200">
                  All 7 included
                </p>
                <p className="mt-2 font-heading text-2xl font-bold">One guide. Complete toolkit.</p>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  Everything above is included with your KSh {PRICE.toLocaleString()} digital access — no
                  upsells, no subscriptions.
                </p>
              </div>
              <a
                href="#buy"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-heading text-sm font-bold text-navy hover:bg-gold-200"
                {...trackAttrs("guide_toolkit_cta")}
              >
                Claim the Toolkit <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </article>
          </div>
        </Container>
      </section>

      {/* 9 — WHO SHOULD READ */}
      <section className="py-16 md:py-24" aria-labelledby="who-heading">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Is this for you?"
            title="Who Should Read This Guide?"
            description="If kidneys, pressure, sugar or family history are on your mind — this was written for you."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map((a) => (
              <article key={a.title} className="card-hover rounded-3xl border border-navy/10 bg-white p-7 text-center shadow-card">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal/20" aria-hidden>
                  <a.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">{a.title}</h3>
                <p className="mt-2 text-sm leading-6 text-navy/65">{a.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-navy p-7 text-center text-white shadow-soft md:p-8">
            <p className="font-heading text-xl md:text-2xl font-bold">
              If any of these sound like you — don&apos;t wait. Get the guide today.
            </p>
            <p className="mt-2 text-sm text-white/70">
              KSh 1,499 one-time · M-Pesa · Instant digital delivery · Read on any device
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                href="#buy"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 font-heading text-sm font-bold text-navy hover:bg-gold-200"
                {...trackAttrs("guide_who_cta")}
              >
                YES — I WANT THE GUIDE <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={WA_ORDER}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-4 font-heading text-sm font-bold text-white hover:bg-white hover:text-navy"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 10 — AUTHOR */}
      <section className="bg-mist py-16 md:py-24" aria-labelledby="author-heading">
        <Container className="grid gap-10 lg:grid-cols-[380px_1fr] lg:items-start">
          <aside className="rounded-3xl border border-navy/10 bg-white p-7 text-center shadow-card">
            <div className="mx-auto h-36 w-36 overflow-hidden rounded-full ring-4 ring-gold/40">
              <Image
                src="/image.png"
                alt="Professional portrait of Edwin Kimemia"
                width={1254}
                height={1254}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
            <h3 className="mt-5 font-heading text-2xl font-bold text-navy">Edwin Kimemia</h3>
            <p className="mt-1 text-sm font-bold text-teal-700">
              Registered Clinical Officer · Nephrology focus
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {["Verified qualifications", "Kenya practice", "Evidence-first"].map((b) => (
                <span key={b} className="inline-flex items-center gap-1 rounded-full bg-mist border border-navy/10 px-3 py-1 text-[11px] font-bold text-navy/70">
                  <BadgeCheck className="h-3 w-3 text-teal-600" aria-hidden /> {b}
                </span>
              ))}
            </div>
            <div className="mt-5 grid gap-2 text-sm">
              <a
                href="https://edkimemia.co.ke/about"
                className="rounded-full border border-navy/15 bg-white px-5 py-2.5 font-bold text-navy hover:border-teal hover:text-teal-600"
              >
                Professional profile →
              </a>
              <a
                href="https://wa.me/254729396174"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#25D366] px-5 py-2.5 font-bold text-white hover:brightness-110"
              >
                WhatsApp 0729 396 174
              </a>
            </div>
          </aside>
          <div>
            <SectionHeading
              eyebrow="Author"
              title="Knowledge That Empowers Better Health Decisions."
            />
            <blockquote className="mt-6 rounded-3xl border-l-4 border-gold bg-white p-6 text-[17px] leading-8 text-navy/80 shadow-card">
              “Dedicated to advancing kidney health awareness through accessible, evidence-informed medical
              education. This guide aims to make kidney health knowledge easier to understand and apply in
              everyday life.”
              <footer className="mt-3 text-sm font-bold text-navy">— Edwin Kimemia</footer>
            </blockquote>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ["Professional designation", "Registered Clinical Officer with a nephrology focus — stated as held, with no specialist physician title claimed."],
                ["Professional background", "Kidney health education, hypertension and diabetes care, and evidence-based explainers for learners and the public."],
                ["Relevant focus", "CKD and AKI concepts, kidney function tests, hypertension, diabetes and dialysis principles."],
                ["Website & contact", "edkimemia.co.ke · About, Blog, Contact and WhatsApp 0729 396 174 for enquiries."],
              ].map(([t, b]) => (
                <li key={t} className="rounded-2xl border border-navy/10 bg-white p-5">
                  <p className="font-heading text-sm font-bold uppercase tracking-wider text-teal-700">{t}</p>
                  <p className="mt-2 text-sm leading-6 text-navy/70">{b}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] leading-6 text-navy/55">
              No qualifications, awards, institutional affiliations or endorsements are claimed beyond what is
              stated here. See the{" "}
              <Link href="/about" className="font-bold text-teal underline">
                full biography
              </Link>{" "}
              for verified background.
            </p>
          </div>
        </Container>
      </section>

      {/* 11 — PRICING */}
      <section id="buy" className="scroll-mt-32 bg-navy py-16 md:py-24 text-white" aria-labelledby="buy-heading">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-gold-200">
              Limited focus · Maximum value
            </p>
            <h2 id="buy-heading" className="mt-3 font-heading text-3xl md:text-4xl font-bold tracking-tight">
              Start Your Kidney Health Learning Journey Today.
            </h2>
            <p className="mt-4 leading-8 text-white/70">
              Kidney Health Education Guide · Digital PDF ·{" "}
              <strong className="text-white">KSh {PRICE.toLocaleString()}</strong> one-time payment.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div className="rounded-3xl border border-gold/30 bg-white/[0.06] p-7 backdrop-blur">
              <p className="font-heading text-sm font-bold uppercase tracking-widest text-gold-200">
                What&apos;s included
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  "Full guide access — all 8 modules",
                  "Kidney disease staging reference",
                  "Kidney-friendly food education chart",
                  "Kidney health screening checklist",
                  "Blood pressure tracking template",
                  "Kidney health action plan",
                  "Medical terminology glossary",
                  "Instant digital delivery after M-Pesa",
                  "Accessible on phone, tablet and computer",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px] text-white/85">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal text-white" aria-hidden>
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-white/5 p-4 text-[13px] leading-6 text-white/65">
                <p className="inline-flex items-center gap-1.5 font-bold text-white">
                  <ShieldCheck className="h-4 w-4 text-gold-200" aria-hidden /> Secure payment
                </p>
                <p className="mt-1">
                  STK push to your Safaricom line. Validated server-side, callbacks verified, download URLs
                  protected per order. Secrets never touch the browser.
                </p>
              </div>
            </div>
            <div className="text-navy">
              <GuideBuy />
              <p className="mt-4 text-center text-[13px] text-white/60">
                Prefer manual order?{" "}
                <a href={WA_ORDER} target="_blank" rel="noreferrer" className="font-bold text-gold-200 underline">
                  Order on WhatsApp (0729 396 174) →
                </a>
              </p>
              <p className="mt-2 text-center text-[13px] text-white/60">
                Bulk / institutional purchases:{" "}
                <a href="/contact" className="font-bold text-white underline">
                  contact us for invoicing →
                </a>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 12 — FAQ */}
      <section id="faq" className="scroll-mt-32 py-16 md:py-24" aria-labelledby="faq-heading">
        <Container className="grid gap-10 lg:grid-cols-[380px_1fr]">
          <div className="lg:sticky lg:top-40 lg:self-start">
            <SectionHeading
              eyebrow="Questions"
              title="Frequently Asked Questions."
              description="Clear, medically responsible answers. Still unsure? Ask on WhatsApp and we will point you in the right direction."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={WA_ORDER}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-heading text-sm font-bold text-white hover:brightness-110"
              >
                <Phone className="h-4 w-4" aria-hidden /> WhatsApp us
              </a>
              <a
                href="#buy"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-heading text-sm font-bold text-white hover:bg-navy-700"
              >
                Get the Guide <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
          <FaqAccordion />
        </Container>
      </section>

      {/* 13 — FINAL CONVERSION */}
      <section className="relative overflow-hidden bg-navy-900 py-16 md:py-24 text-white" aria-labelledby="final-heading">
        <div aria-hidden className="hero-grid absolute inset-0 opacity-20" />
        <div aria-hidden className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-teal/30 blur-[100px]" />
        <div aria-hidden className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-gold/25 blur-[100px]" />
        <Container className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.22em] text-gold-200">
              <span className="h-px w-6 bg-gold/70" aria-hidden /> A final thought
            </p>
            <h2 id="final-heading" className="mt-3 font-heading text-3xl md:text-[2.75rem] font-bold leading-tight tracking-tight">
              Your Kidney Health Deserves Your Attention.
            </h2>
            <p className="mt-4 text-[17px] leading-8 text-white/70">
              Understanding your kidneys is an important step towards making informed health decisions. Start
              learning today and share this knowledge with the people you care about.
            </p>
            <div className="mt-6 flex items-center gap-3 text-[13px] text-white/60">
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-teal-100" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden>
                <path d="M12 3c-4 0-6.5 2.6-6.5 6 0 2.4 1.2 3.9 2.4 5.2 1.2 1.4 2.4 2.8 2.4 5.3 0 .8.7 1.5 1.7 1.5 3.4 0 6.5-3.6 6.5-9C18.5 6.6 15.8 3 12 3Z" />
              </svg>
              <span>Evidence-informed · Plain English · Kenya-relevant · Instant PDF access</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href="#buy"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold px-9 py-4 font-heading text-sm font-bold text-navy hover:bg-gold-200"
              {...trackAttrs("guide_final_cta")}
            >
              GET YOUR KIDNEY HEALTH GUIDE <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={WA_ORDER}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/25 px-9 py-4 font-heading text-sm font-bold text-white hover:bg-white hover:text-navy"
            >
              WhatsApp 0729 396 174
            </a>
          </div>
        </Container>
      </section>

      {/* 14 — GUIDE FOOTER EXTENSION (global Footer follows) */}
      <section id="contact" className="scroll-mt-32 border-t border-navy/10 bg-white py-14" aria-labelledby="share-heading">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 id="share-heading" className="font-heading text-2xl font-bold text-navy">
              Share kidney health knowledge
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-7 text-navy/65">
              Know someone living with diabetes, hypertension or kidney concerns? Sharing this page could help
              them ask the right questions at their next visit.
            </p>
            <div className="mt-5">
              <ShareButtons title="Kidney Health Education Guide" path="/guide" />
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {[
                ["/privacy-policy", "Privacy Policy"],
                ["/terms", "Terms & Conditions"],
                ["/disclaimer", "Medical Disclaimer"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <Link key={href} href={href} className="font-bold text-teal underline underline-offset-2">
                  {label}
                </Link>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-navy/60">
              <strong className="text-navy">Refund policy:</strong> digital products are delivered instantly
              after confirmed payment. If your payment succeeds but you cannot access the file, contact us on{" "}
              <a className="font-bold text-teal underline" href="https://wa.me/254729396174" target="_blank" rel="noreferrer">
                WhatsApp 0729 396 174
              </a>{" "}
              with your receipt and we will resolve it promptly — including re-delivery or a refund where
              appropriate.
            </p>
          </div>
          <div className="h-fit rounded-3xl border border-navy/10 bg-mist p-6 shadow-card">
            <p className="font-heading text-sm font-bold uppercase tracking-widest text-teal">Contact</p>
            <ul className="mt-4 space-y-3 text-[15px] text-navy/75">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-teal-600" aria-hidden />
                <a href="https://wa.me/254729396174" target="_blank" rel="noreferrer" className="font-bold text-navy hover:text-teal-600">
                  WhatsApp: 0729 396 174
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-teal-600" aria-hidden />
                <Link href="/contact" className="font-bold text-navy hover:text-teal-600">
                  Contact form &amp; speaking →
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <BookOpen className="h-4 w-4 text-teal-600" aria-hidden />
                <Link href="/books/kidney-health-education-guide" className="font-bold text-navy hover:text-teal-600">
                  Book detail page →
                </Link>
              </li>
            </ul>
            <div className="mt-5">
              <Disclaimer />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
