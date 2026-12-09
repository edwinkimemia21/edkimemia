import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { ArticleCard } from "@/components/cards";
import { getPublishedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Diabetes & Kidney Health",
  description:
    "A detailed, evidence-based guide to diabetes: test bands, annual kidney screening with uACR + eGFR, food, medicines, hypoglycaemia, foot and heart care, and when to seek urgent help.",
};

export default async function DiabetesPage() {
  const articles = await getPublishedArticles();
  const related = articles.filter((a) => a.category === "diabetes").slice(0, 3);

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Chronic Diseases · Diabetes"
        title="Diabetes & the kidney"
        description="Diabetes is the leading cause of kidney failure worldwide — yet with early screening and steady control, the trajectory can be changed. Here is the complete picture, in plain language."
        crumbs={[{ label: "Chronic Diseases", href: "/chronic-diseases" }, { label: "Diabetes" }]}
      />
      <Container className="pt-12 md:pt-14">

        <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
          <div className="min-w-0">
            <section className="rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Know your numbers" title="Blood sugar test bands" description="Two tests define where you stand. Fasting glucose reflects the moment; HbA1c reflects the past 2–3 months." />
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-sm">
                  <thead>
                    <tr className="text-left font-heading text-xs uppercase tracking-wider text-navy/50">
                      <th className="p-3">Category</th>
                      <th className="p-3">Fasting glucose</th>
                      <th className="p-3">HbA1c</th>
                    </tr>
                  </thead>
                  <tbody className="text-navy/75">
                    {[
                      ["Normal", "< 5.6 mmol/L", "< 5.7%"],
                      ["Prediabetes", "5.6 – 6.9 mmol/L", "5.7 – 6.4%"],
                      ["Diabetes", "≥ 7.0 mmol/L", "≥ 6.5%"],
                    ].map(([c, f, h]) => (
                      <tr key={c} className="border-t border-navy/10">
                        <td className="p-3 font-bold text-navy">{c}</td>
                        <td className="p-3 font-bold">{f}</td>
                        <td className="p-3 font-bold">{h}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-navy/55">Simplified from ADA Standards of Care. Diagnosis needs confirmatory testing; anaemia and sickle-cell trait can distort HbA1c — your lab and clinician interpret.</p>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Kidney screening" title="The two tests that save kidneys" />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  Diabetic kidney disease progresses silently for years. Every person living with diabetes needs{" "}
                  <strong>annual urine albumin-to-creatinine ratio (uACR) plus eGFR</strong> — either can be abnormal
                  while the other is still normal, so both are required. Persistent albuminuria (A2–A3) or a falling
                  eGFR should trigger tighter control and, where indicated, nephrology referral — especially with heavy
                  albuminuria, rapid decline or resistant hypertension.
                </p>
              </div>
              <figure className="mt-6 overflow-hidden rounded-2xl border border-navy/10">
                <Image src="/nephro/renal-corpuscle.svg" alt="Diagram of the renal corpuscle where filtration happens" width={1122} height={764} className="w-full bg-white object-cover" loading="lazy" />
                <figcaption className="px-5 py-3">
                  <span className="block text-sm font-semibold text-navy/80">Where diabetes strikes first: high sugar injures these filters, letting albumin leak into urine — what uACR detects.</span>
                  <span className="mt-1 block text-[11px] text-navy/50">M. Komorniczak / Shypoetess · CC BY-SA 3.0 via Wikimedia Commons</span>
                </figcaption>
              </figure>
            </section>

            <section className="mt-8 rounded-3xl border border-gold/40 bg-gold-100/40 p-8 shadow-card">
              <SectionHeading eyebrow="Daily control" title="Five pillars, Kenyan plate" />
              <ol className="mt-6 grid gap-4 md:grid-cols-2">
                {[
                  ["Eat steady, not perfect", "Fist-sized ugali or brown rice, generous sukuma wiki and vegetables, beans/ndengu or fish for protein. Steady portions beat skipping meals."],
                  ["Move daily", "Brisk walking 30 minutes most days; add light resistance. Activity improves sugar, pressure, weight and mood together."],
                  ["Medicines as prescribed", "Classes are chosen for your kidneys, heart and pregnancy plans — never doses from articles. Take them daily; report side effects rather than stopping."],
                  ["Pressure, lipids, smoke", "Blood pressure and cholesterol control plus smoking cessation protect kidneys as much as sugar control does."],
                  ["Sleep and weight", "Poor sleep and excess weight raise insulin resistance. Small, sustained changes beat crash efforts."],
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
              <SectionHeading eyebrow="Safety nets" title="Hypos, feet, heart and pregnancy" />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  <strong>Low sugar (below 3.9 mmol/L):</strong> the standard first-aid is about 15 g of fast carbs
                  (glucose tablets or juice), recheck in 15 minutes and repeat if still low — then eat a snack and
                  review the cause with your clinician. Discuss driving safety and glucagon options at your reviews.
                </p>
                <p>
                  <strong>Feet and heart:</strong> check feet daily, never walk barefoot on hot ground, and treat any
                  blister or sore as urgent. Diabetes multiplies heart risk, so yearly lipid checks, blood pressure
                  control and smoking cessation are non-negotiable.
                </p>
                <p>
                  <strong>Pregnancy:</strong> screening happens around 24–28 weeks with an oral glucose test; targets
                  are clinician-set, delivery plans are individualised, and a postnatal glucose retest plus yearly
                  follow-up are essential because future type 2 diabetes and kidney risk rise.{" "}
                  <Link href="/chronic-diseases/hypertension" className="font-bold text-teal underline">Hypertension</Link>{" "}
                  often coexists — read that guide alongside this one.
                </p>
              </div>
            </section>

            <section className="mt-8">
              <SectionHeading eyebrow="Red flags" title="When to seek urgent care" />
              <div className="mt-6 grid gap-4">
                {[
                  ["Very high sugar with symptoms", "Persistent vomiting, deep rapid breathing, fruity-smelling breath, confusion or dehydration — possible emergency (DKA/HHS). Go to casualty."],
                  ["Severe or repeated hypos", "Confusion, seizures, fainting or needing someone else's help to recover — urgent review of medicines, meals and monitoring."],
                  ["Foot or kidney alarms", "A foot sore that won't heal, spreading redness, fever — or, with known kidney disease, swelling with breathlessness or sharply reduced urine."],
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
                Educational content only — not medical advice. Targets, medicines and monitoring are individual:
                confirm yours with your clinician, and never start, stop or change therapy based on an article alone.
              </p>
            </div>
          </div>

          <aside className="grid gap-5 lg:sticky lg:top-24">
            <section className="rounded-3xl border border-gold/40 bg-white p-6 shadow-card">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">Yearly minimum</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-navy/70">
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">uACR + eGFR:</strong> the kidney pair, every year</li>
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">HbA1c + pressure + lipids:</strong> the control trio</li>
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">Eyes + feet:</strong> annual checks catch silent damage</li>
              </ul>
              <Link href="/consult" className="mt-4 block rounded-full bg-gold px-5 py-3 text-center font-heading text-sm font-bold text-navy hover:bg-gold-200">
                Make sense of your labs →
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

        <div className="mt-14">
          <SectionHeading eyebrow="Keep reading" title="Related articles" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {articles.filter((a) => ["diabetes", "kidney-health"].includes(a.category)).slice(0, 3).map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>

        <div className="mt-10 text-sm text-navy/60">
          See also: <Link href="/chronic-diseases/hypertension" className="font-bold text-teal underline">Hypertension guide</Link> ·{" "}
          <Link href="/kidney-health" className="font-bold text-teal underline">Kidney Health</Link> ·{" "}
          <Link href="/chronic-diseases" className="font-bold text-teal underline">Chronic diseases overview</Link>
        </div>
      </Container>
    </div>
  );
}
