import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { ArticleCard } from "@/components/cards";
import { GuideBanner } from "@/components/guide/GuidePromo";
import { getPublishedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Medical Education",
  description: "Nephrology lessons, clinical pearls, case discussions and curated learning resources by ED Kimemia.",
};

export default async function MedicalEducationPage() {
  const articles = await getPublishedArticles();
  const lessons = articles.filter((a) => a.category === "kidney-health").slice(0, 3);
  const pearls = articles.filter((a) => a.category === "clinical-pearls").slice(0, 3);
  const cases = articles.filter((a) => a.category === "case-discussions");

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Medical Education"
        title="Nephrology, taught clearly"
        description="Lessons, clinical pearls, case discussions and learning resources — concise, referenced, and designed for students, junior clinicians and frontline practice. No patient data is ever published."
        crumbs={[{ label: "Medical Education" }]}
      />
      <Container className="pt-12 md:pt-14">

        <section id="lessons" className="mt-2 scroll-mt-24">
          <SectionHeading eyebrow="Lessons" title="Nephrology lessons" description="Structured explainers from CKD to dialysis." />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {lessons.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-3xl border border-gold/40 bg-gold-100/40 p-6 md:p-8 shadow-card">
          <SectionHeading eyebrow="Go deeper" title="In-depth guides with photos" description="Full illustrated guides that live on their own pages — Kenyan food, medicines and habits, and CKD complications." />
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              ["/nutrition", "/foods/ugali.jpg", 1280, 853, "A mound of ugali", "Nutrition for kidneys", "Kenyan plate, salt, protein, fluids — with food photos."],
              ["/medicines", "/habits/meds.jpg", 1280, 960, "Weekly pill organiser with tablets", "Medicines & habits", "NSAIDs, alcohol, smoking, miraa, herbs and safe adherence."],
              ["/complications", "/nephro/heart.png", 600, 600, "Diagram of the human heart", "CKD complications", "Anaemia, bones, heart, potassium and uraemia explained."],
            ].map(([href, src, w, h, alt, t, d]) => (
              <Link key={href as string} href={href as string} className="card-hover group overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card block">
                <span className="block overflow-hidden">
                  <Image src={src as string} alt={alt as string} width={w as number} height={h as number} className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" loading="lazy" />
                </span>
                <span className="block p-5">
                  <span className="block font-heading text-lg font-bold text-navy group-hover:text-teal-600">{t}</span>
                  <span className="mt-1 block text-sm leading-6 text-navy/65">{d}</span>
                  <span className="mt-3 inline-block text-sm font-bold text-teal">Open the guide →</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-3xl border border-gold/40 bg-white p-6 md:p-8 shadow-card">
          <SectionHeading eyebrow="Visual atlas" title="See what the lessons describe" description="Real nephrology diagrams: the microscopic filter and the unit it sits in. Study the picture, then read the lesson." />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-navy/10">
              <Image src="/nephro/glomerulus.svg" alt="Diagram of a glomerulus, the filtering tuft of the nephron" width={578} height={768} className="w-full bg-white object-cover" loading="lazy" />
              <figcaption className="px-5 py-3">
                <span className="block text-sm font-semibold text-navy/80">The glomerulus — the filtering tuft where blood becomes urine-in-progress.</span>
                <span className="mt-1 block text-[11px] text-navy/50">Public domain · Gray&apos;s Anatomy (1918) via Wikimedia Commons</span>
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-navy/10">
              <Image src="/nephro/nephron.png" alt="Diagram of a nephron" width={1028} height={722} className="w-full object-cover" loading="lazy" />
              <figcaption className="px-5 py-3">
                <span className="block text-sm font-semibold text-navy/80">The nephron — follow filtrate from glomerulus through tubule to collecting duct.</span>
                <span className="mt-1 block text-[11px] text-navy/50">Public domain · Gray&apos;s Anatomy (1918) via Wikimedia Commons</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="pearls" className="mt-14 scroll-mt-24 rounded-3xl bg-navy p-8 md:p-12 text-white">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-teal-100">Clinical pearls</p>
          <h2 className="mt-3 font-heading text-3xl font-bold">Bedside-ready teaching points</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Trend beats snapshot", "One creatinine is a clue; the trend plus context is the diagnosis."],
              ["Obstruction first", "In AKI with anuria, exclude obstruction before anything else."],
              ["Both tests, always", "eGFR + uACR together — either can be abnormal while the other is normal."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-white/10 p-6">
                <p className="font-heading font-bold text-teal-100">{t}</p>
                <p className="mt-2 text-sm leading-6 text-white/75">{d}</p>
              </div>
            ))}
          </div>
          {pearls.length > 0 && (
            <div className="mt-8 grid gap-5 md:grid-cols-3 [&_a]:!bg-white/[0.06] [&_a]:!border-white/10 [&_h3]:!text-white [&_p]:!text-white/70">
              {pearls.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          )}
        </section>

        <section id="cases" className="mt-14 scroll-mt-24">
          <SectionHeading
            eyebrow="Cases"
            title="Case discussions"
            description="De-identified, teaching-focused walkthroughs. Strictly educational — patient confidentiality is absolute."
          />
          {cases.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-navy/20 bg-white p-10 text-center text-navy/60">
              Teaching cases will be published here. Check the <a href="/blog" className="font-bold text-teal underline">blog library</a> in
              the meantime.
            </div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {cases.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          )}
        </section>

        <section id="resources" className="mt-14 scroll-mt-24 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
          <SectionHeading eyebrow="Resources" title="Curated learning resources" />
          <ul className="mt-6 grid gap-3 md:grid-cols-2 text-[15px]">
            {[
              ["KDIGO Guidelines", "Global kidney disease guidelines — the reference standard.", "https://kdigo.org"],
              ["National Kidney Foundation", "Patient and professional kidney education.", "https://www.kidney.org"],
              ["ISN — International Society of Nephrology", "Global nephrology education and events.", "https://www.theisn.org"],
              ["Life Nephrology / Local pathways", "Kenyan referral pathways via your clinician.", "/contact"],
            ].map(([t, d, href]) => (
              <li key={t}>
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="block rounded-2xl bg-mist p-5 hover:bg-teal-50 transition-colors">
                  <span className="font-heading font-bold text-navy">{t} →</span>
                  <span className="block text-sm text-navy/65">{d}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Disclaimer />
          </div>
        </section>
      </Container>
      <div className="mt-14">
        <GuideBanner heading="Studying nephrology? Own the complete Kidney Health Education Guide." />
      </div>
    </div>
  );
}
