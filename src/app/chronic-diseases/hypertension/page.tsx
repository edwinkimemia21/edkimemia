import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { ArticleCard } from "@/components/cards";
import { getPublishedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hypertension & Kidney Health",
  description:
    "A detailed, evidence-based guide to high blood pressure: thresholds, correct measurement, the two-way link with kidney disease, treatment pillars, resistant hypertension and when to seek urgent care.",
};

export default async function HypertensionPage() {
  const articles = await getPublishedArticles();
  const related = articles.filter((a) => a.category === "hypertension").slice(0, 3);

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Chronic Diseases · Hypertension"
        title="Hypertension & the kidney"
        description="High blood pressure damages kidneys over years — and kidney disease makes pressure harder to control. Understanding both halves of this loop is the key to protecting heart, brain and kidneys together."
        crumbs={[{ label: "Chronic Diseases", href: "/chronic-diseases" }, { label: "Hypertension" }]}
      />
      <Container className="pt-12 md:pt-14">

        <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
          <div className="min-w-0">
            <section className="rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="What counts as high" title="Blood pressure thresholds" description="Two major guideline systems exist. In Kenya, clinics generally use 140/90 mmHg and above (office) as hypertension." />
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-sm">
                  <thead>
                    <tr className="text-left font-heading text-xs uppercase tracking-wider text-navy/50">
                      <th className="p-3">Category</th>
                      <th className="p-3">Office reading</th>
                      <th className="p-3">What it means</th>
                    </tr>
                  </thead>
                  <tbody className="text-navy/75">
                    {[
                      ["Optimal", "< 120/80", "Keep habits that keep it here"],
                      ["Normal / elevated", "120–139 / 80–89", "Lifestyle review; recheck on schedule"],
                      ["Hypertension", "≥ 140/90", "Diagnosis confirmed over visits — needs a plan"],
                      ["Severe / urgency", "> 180/120", "Seek same-day care, urgently if symptoms"],
                    ].map(([c, r, m]) => (
                      <tr key={c} className="border-t border-navy/10">
                        <td className="p-3 font-bold text-navy">{c}</td>
                        <td className="p-3 font-bold">{r}</td>
                        <td className="p-3">{m}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-navy/55">Simplified from ESC hypertension guidance; US (ACC/AHA) guidance uses ≥ 130/80. Home averages of ≥ 135/85 are generally considered high. One reading never diagnoses — patterns over visits do.</p>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="The kidney loop" title="A two-way relationship" />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  Sustained high pressure injures the small vessels of the kidney, thickening their walls and narrowing
                  the channel blood flows through. Filtration falls gradually — often silently for years. That is why
                  hypertension is among the top causes of chronic kidney disease worldwide.
                </p>
                <p>
                  The loop runs the other way too: diseased kidneys retain salt and water and activate hormonal systems
                  (including the renin-angiotensin pathway) that raise pressure further. This is why blood pressure in
                  CKD can be stubborn — and why controlling pressure is simultaneously kidney treatment, heart treatment
                  and brain treatment.
                </p>
              </div>
              <figure className="mt-6 overflow-hidden rounded-2xl border border-navy/10">
                <Image src="/nephro/kidney-anatomy.png" alt="Labelled diagram of kidney anatomy" width={1600} height={1200} className="w-full object-cover" loading="lazy" />
                <figcaption className="px-5 py-3">
                  <span className="block text-sm font-semibold text-navy/80">Pressure injures these vessels first — protection starts decades before symptoms.</span>
                  <span className="mt-1 block text-[11px] text-navy/50">Blausen.com staff (2014), WikiJournal of Medicine · CC BY 3.0 via Wikimedia Commons</span>
                </figcaption>
              </figure>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Get the number right" title="Correct measurement technique" description="Most 'uncontrolled' readings improve once technique is fixed. Treat every reading like a small procedure." />
              <ul className="mt-6 space-y-2.5 text-[15px] leading-7 text-navy/75">
                <li>• Rest seated for 5 minutes, back supported, feet flat, arm at heart level — correct cuff size matters</li>
                <li>• No caffeine, exercise, smoking or full bladder for 30 minutes before; empty bladder, stay silent during</li>
                <li>• Take two readings 1–2 minutes apart and record both; bring home + clinic lists to every review</li>
                <li>• Check both arms at first assessment; use a validated, periodically calibrated device</li>
                <li>• White-coat (high in clinic only) and masked (normal in clinic, high at home) hypertension are both real — home logs settle the question</li>
              </ul>
            </section>

            <section className="mt-8 rounded-3xl border border-gold/40 bg-gold-100/40 p-8 shadow-card">
              <SectionHeading eyebrow="Daily control" title="The five pillars that lower pressure" />
              <ol className="mt-6 grid gap-4 md:grid-cols-2">
                {[
                  ["Less salt, Kenyan-style", "Aim below ~5 g salt (~2 g sodium) daily. Flavour with kachumbari, lemon, garlic and herbs; watch bread, processed meats, instant noodles and restaurant food."],
                  ["Move and maintain weight", "150 minutes of brisk walking weekly plus everyday activity; gradual weight loss if overweight — even a few kilos move readings."],
                  ["Limit alcohol, stop smoking", "Less alcohol lowers pressure dose-dependently; there is no safe amount of tobacco for vessels or kidneys."],
                  ["Take medicines daily", "Daily adherence matters more than any single agent. Use one pharmacy, a pill organiser or phone alarm — and never start, stop or skip doses without your clinician."],
                  ["Review pressor substances", "NSAIDs, decongestants, some herbal products, excess alcohol and oral steroids can all raise pressure — declare everything you take."],
                ].map(([t, d], i) => (
                  <li key={t} className="rounded-2xl bg-white p-5 shadow-card">
                    <span className="font-heading text-xl font-bold text-teal">{i + 1}</span>
                    <p className="mt-1 font-heading font-bold text-navy">{t}</p>
                    <p className="mt-1 text-sm leading-6 text-navy/65">{d}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="When control fails" title="Resistant and secondary hypertension" description="Uncontrolled on three medicines including a diuretic at optimal doses — or controlled only on four or more — is called resistant hypertension and needs deeper evaluation." />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  Before labelling resistance, clinicians confirm technique, adherence and home averages, then look for
                  secondary causes: chronic kidney disease, primary aldosteronism, sleep apnoea (loud snoring, gasping,
                  daytime sleepiness), thyroid disease, renal artery narrowing, and pressor medicines or substances.
                </p>
                <p>
                  Medicines that protect kidneys and heart — such as ACE inhibitors or ARBs where albuminuria or heart
                  failure coexist — are chosen and monitored by your clinician with potassium and creatinine checks.
                  Pregnancy changes everything: some pressure medicines must be avoided, and new hypertension after
                  20 weeks with proteinuria or organ signs may be pre-eclampsia — an emergency.{" "}
                  <Link href="/chronic-diseases/diabetes" className="font-bold text-teal underline">Diabetes</Link>{" "}
                  commonly travels alongside; managing both together protects kidneys fastest.
                </p>
              </div>
            </section>

            <section className="mt-8">
              <SectionHeading eyebrow="Red flags" title="When to seek urgent care" />
              <div className="mt-6 grid gap-4">
                {[
                  ["Reading above 180/120 with symptoms", "Chest pain, breathlessness, confusion, vision changes, severe headache or weakness — go to casualty immediately."],
                  ["Pregnancy warning signs", "Severe headache, visual spots, sudden swelling of face/hands, upper abdominal pain or very high readings — urgent assessment for pre-eclampsia."],
                  ["Sudden change on treatment", "Fainting, very low readings with symptoms, swelling with breathlessness, or sharply reduced urine — seek prompt review, and never adjust doses alone."],
                ].map(([t, d]) => (
                  <details key={t} className="group rounded-2xl border border-navy/10 bg-white shadow-card">
                    <summary className="cursor-pointer list-none px-6 py-5 font-heading font-bold text-navy flex items-center justify-between gap-4">
                      {t}
                      <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist font-bold text-teal transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <div className="px-6 pb-6 text-[15px] leading-7 text-navy/75">{d}</div>
                  </details>
                ))}
              </div>
            </section>

            <div className="mt-10">
              <Disclaimer />
              <p className="mt-4 text-sm leading-6 text-navy/60">
                Educational content only — not medical advice. Blood pressure targets and medicines are individual:
                confirm yours with your clinician, and never start, stop or change therapy based on an article alone.
              </p>
            </div>
          </div>

          <aside className="grid gap-5 lg:sticky lg:top-24">
            <section className="rounded-3xl border border-gold/40 bg-white p-6 shadow-card">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">Your numbers</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-navy/70">
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">Clinic:</strong> below 140/90 is the usual Kenyan target</li>
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">Home average:</strong> below 135/85</li>
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">Kidney checks:</strong> eGFR + uACR yearly if hypertensive</li>
              </ul>
              <Link href="/consult" className="mt-4 block rounded-full bg-gold px-5 py-3 text-center font-heading text-sm font-bold text-navy hover:bg-gold-200">
                Clarify your readings →
              </Link>
            </section>
            <section className="rounded-3xl border border-navy/10 bg-white p-6 shadow-card">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">Deeper reading</p>
              <div className="mt-4 grid gap-3">
                {related.map((a) => (
                  <Link key={a.slug} href={`/blog/${a.slug}`} className="group block rounded-2xl bg-mist p-4 hover:bg-teal-50">
                    <span className="block font-heading text-[15px] font-bold leading-snug text-navy group-hover:text-teal-600">{a.title}</span>
                    <span className="mt-1 block text-xs text-navy/55">{a.readMinutes} min read</span>
                  </Link>
                ))}
              </div>
              <Link href="/blog" className="mt-4 inline-block text-sm font-bold text-teal underline">Browse all articles →</Link>
            </section>
          </aside>
        </div>

        <div className="mt-10 text-sm text-navy/60">
          See also: <Link href="/chronic-diseases/diabetes" className="font-bold text-teal underline">Diabetes guide</Link> ·{" "}
          <Link href="/kidney-health" className="font-bold text-teal underline">Kidney Health</Link> ·{" "}
          <Link href="/chronic-diseases" className="font-bold text-teal underline">Chronic diseases overview</Link>
        </div>
      </Container>
    </div>
  );
}
