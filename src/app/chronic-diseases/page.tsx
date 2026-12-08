import type { Metadata } from "next";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { ArticleCard } from "@/components/cards";
import { getPublishedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Chronic Diseases",
  description: "Hypertension, diabetes and cardiovascular-kidney health — the connected picture behind most CKD.",
};

export default async function ChronicDiseasesPage() {
  const articles = await getPublishedArticles();
  const related = articles.filter((a) => ["hypertension", "diabetes", "kidney-health"].includes(a.category)).slice(0, 3);

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Chronic Diseases"
        title="Heart, sugar, pressure, kidneys — one story"
        description="Most chronic kidney disease is driven by hypertension and diabetes, and CKD in turn raises cardiovascular risk. Managing them together protects the whole person."
        crumbs={[{ label: "Chronic Diseases" }]}
      />
      <Container className="pt-12 md:pt-14">

        <div className="rounded-3xl border border-gold/40 bg-white p-8 shadow-card">
          <SectionHeading eyebrow="The connection" title="How one problem becomes four" />
          <ol className="mt-6 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
            {["High blood pressure", "High blood sugar", "Kidney strain", "Heart & vessel risk"].map((s, i, arr) => (
              <li key={s} className="flex flex-1 items-center gap-3">
                <div className="flex-1 rounded-2xl bg-navy px-4 py-4 text-center">
                  <span className="font-heading text-[11px] font-bold uppercase tracking-widest text-gold-200">Step {i + 1}</span>
                  <span className="block font-heading text-sm font-bold text-white">{s}</span>
                </div>
                {i < arr.length - 1 && (
                  <span aria-hidden className="font-bold text-gold-600 max-md:rotate-90">→</span>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-navy/60">Each step amplifies the next — which is why one integrated care plan beats siloed clinics.</p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <section id="hypertension" className="scroll-mt-24 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
            <span className="inline-flex h-11 min-w-[2.75rem] items-center justify-center rounded-2xl bg-navy px-3 font-heading text-sm font-bold tracking-wider text-gold-200 ring-1 ring-gold/50">HTN</span>
            <h2 className="mt-3 font-heading text-2xl font-bold">Hypertension</h2>
            <p className="mt-3 leading-7 text-navy/75">
              High blood pressure damages kidney vessels over years; kidney disease then makes pressure harder to
              control. Good control means correct measurement technique, salt awareness, activity, adherence to daily
              therapy, and review of NSAIDs and pressor substances. Targets are individualised with your clinician —
              especially with albuminuria, pregnancy plans or advanced CKD.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-navy/70">
              <li>• Use a validated cuff, correct size, seated rest before readings</li>
              <li>• Track home + clinic readings; bring them to reviews</li>
              <li>• Never start/stop BP medicines based on an article alone</li>
            </ul>
          </section>
          <section id="diabetes" className="scroll-mt-24 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
            <span className="inline-flex h-11 min-w-[2.75rem] items-center justify-center rounded-2xl bg-navy px-3 font-heading text-sm font-bold tracking-wider text-gold-200 ring-1 ring-gold/50">T2D</span>
            <h2 className="mt-3 font-heading text-2xl font-bold">Diabetes</h2>
            <p className="mt-3 leading-7 text-navy/75">
              Diabetes is the leading cause of CKD worldwide. Annual uACR + eGFR screening catches diabetic kidney
              disease early, when glycaemic control, blood pressure control and clinician-guided therapy change the
              trajectory. Heavy albuminuria, rapid eGFR fall or resistant hypertension warrant nephrology input.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-navy/70">
              <li>• Annual uACR + eGFR for everyone living with diabetes</li>
              <li>• Steady glucose + pressure + lipid control protects kidneys</li>
              <li>• Smoking cessation and weight care are kidney care</li>
            </ul>
          </section>
        </div>

        <section className="mt-5 rounded-3xl bg-gradient-to-br from-navy to-teal-700 p-8 md:p-10 text-white">
          <h2 className="font-heading text-2xl font-bold">Cardiovascular-kidney-metabolic (CKM) health</h2>
          <p className="mt-3 max-w-3xl leading-7 text-white/80">
            Modern cardiology, diabetology and nephrology increasingly describe one connected CKM syndrome: excess
            weight, dysglycaemia, hypertension, dyslipidaemia and CKD amplify each other. The practical response is
            integrated — one care plan, one risk conversation, one follow-up rhythm — rather than siloed clinics.
          </p>
        </section>

        <div className="mt-14">
          <SectionHeading eyebrow="Reading" title="Related articles" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>

        <div className="mt-10">
          <Disclaimer />
        </div>
      </Container>
    </div>
  );
}
