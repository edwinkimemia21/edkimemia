import type { Metadata } from "next";
import Image from "next/image";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { ArticleCard } from "@/components/cards";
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

        <div className="rounded-3xl border border-gold/40 bg-white p-8 shadow-card">
          <SectionHeading eyebrow="Your learning path" title="How to use this library" />
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              ["01", "Read a lesson", "Start with a structured explainer — CKD, AKI, tests, dialysis."],
              ["02", "Study the pearl", "Lock in one bedside teaching point you can use tomorrow."],
              ["03", "Walk a case", "Apply the framework to a de-identified teaching case."],
              ["04", "Teach it forward", "Explain it to a colleague — the true test of understanding."],
            ].map(([n, t, d]) => (
              <li key={t} className="relative rounded-2xl bg-mist p-5">
                <span className="font-heading text-2xl font-bold text-gold-600">{n}</span>
                <p className="mt-2 font-heading font-bold text-navy">{t}</p>
                <p className="mt-1 text-sm leading-6 text-navy/65">{d}</p>
              </li>
            ))}
          </ol>
        </div>

        <section id="lessons" className="mt-12 scroll-mt-24">
          <SectionHeading eyebrow="Lessons" title="Nephrology lessons" description="Structured explainers from CKD to dialysis." />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {lessons.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>

        <section id="nutrition" className="mt-14 scroll-mt-24 rounded-3xl border border-gold/40 bg-white p-6 md:p-8 shadow-card">
          <SectionHeading eyebrow="Nutrition" title="Eat for your kidneys" description="Kenyan staples already fit kidney-friendly eating — the wins are in portions, salt and cooking method. Limits on potassium, phosphorus, protein and fluids are individual: confirm yours with your clinician or dietitian, especially in advanced CKD." />
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["/foods/ugali.jpg", 1280, 853, "A mound of ugali, Kenya's staple maize meal", "Ugali — the fist rule", "One fist-sized portion per meal; brown/wimbi blends add fibre. It is the canvas, not the main event.", "CC0 · safaritravelplus via Wikimedia Commons"],
              ["/foods/ugali-sukuma.jpg", 576, 380, "Ugali served with sukuma wiki greens", "Sukuma wiki & greens", "Half the plate, cooked light with onion and tomato. Flavour with lemon and herbs so salt stays low.", "Paresh Jai · CC BY 2.0 via Wikimedia Commons"],
              ["/foods/githeri.jpg", 1280, 853, "A bowl of githeri — maize and beans", "Githeri & beans", "Maize plus beans gives affordable protein and fibre. In advanced CKD, portion beans to your potassium plan.", "CC0 · safaritravelplus via Wikimedia Commons"],
              ["/foods/tilapia.jpg", 1280, 956, "Grilled tilapia with banku and peppers", "Fish — tilapia & omena", "Lean protein for muscle and healing. Grill, boil or stew; deep-frying and salty soups undo the good.", "sshreeves · CC BY 2.0 via Wikimedia Commons"],
            ].map(([src, w, h, alt, t, d, credit]) => (
              <figure key={t as string} className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
                <Image src={src as string} alt={alt as string} width={w as number} height={h as number} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                <figcaption className="px-4 py-3">
                  <span className="block font-heading text-[15px] font-bold text-navy">{t}</span>
                  <span className="mt-1 block text-[13px] leading-5 text-navy/65">{d}</span>
                  <span className="mt-1 block text-[11px] text-navy/50">{credit}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-navy/10">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-navy text-white font-heading text-xs uppercase tracking-wider">
                  <th className="px-4 py-3">Watch</th>
                  <th className="px-4 py-3">Rule of thumb</th>
                  <th className="px-4 py-3">Kenyan-kitchen move</th>
                </tr>
              </thead>
              <tbody className="text-navy/75">
                {[
                  ["Salt", "Below ~5 g salt (~2 g sodium) daily", "Season after cooking; kachumbari, lemon and pilipili instead of extra salt"],
                  ["Potassium", "No blanket ban — limits are personal", "Boil-and-drain tubers if restricted; never self-restrict fruit without advice"],
                  ["Protein", "Enough, not excess — dietitian-guided in CKD", "Beans, fish, eggs and milk in measured portions; giant nyama platters less often"],
                  ["Phosphorus", "Cut colas and processed foods", "Fresh-cooked beats packaged; check labels on processed meats and drinks"],
                  ["Fluids", "Drink to thirst unless restricted", "Pale-yellow urine is a good sign; heart/kidney restrictions are clinician-set"],
                ].map(([n, r, m]) => (
                  <tr key={n} className="border-t border-navy/10">
                    <td className="px-4 py-3 font-bold text-navy">{n}</td>
                    <td className="px-4 py-3">{r}</td>
                    <td className="px-4 py-3">{m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {articles.filter((a) => ["diabetes-diet-kenyan-meal-planning", "hypertension-diet-dash-kenyan-foods"].includes(a.slug)).map((a) => (
              <ArticleCard key={a.slug} article={a} />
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
    </div>
  );
}
