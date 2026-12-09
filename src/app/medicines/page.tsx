import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { getPublishedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Medicines, Alcohol, Smoking & Herbs and Kidney Health",
  description:
    "Plain-language, evidence-based guide for Kenya on NSAIDs and painkillers, alcohol including chang'aa, smoking and miraa, herbal remedies, and safe use of prescribed medicines to protect kidneys.",
};

function HabitFigure({ src, alt, caption, credit, w, h, tall = false }: { src: string; alt: string; caption: string; credit: string; w: number; h: number; tall?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
      <Image src={src} alt={alt} width={w} height={h} className={`w-full object-cover ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`} loading="lazy" />
      <figcaption className="px-4 py-3">
        <span className="block text-sm font-semibold text-navy/80">{caption}</span>
        <span className="mt-1 block text-[11px] text-navy/50">{credit}</span>
      </figcaption>
    </figure>
  );
}

export default async function MedicinesPage() {
  const articles = await getPublishedArticles();
  const bySlug = (s: string) => articles.find((a) => a.slug === s);
  const related = [
    "painkillers-nsaids-kidney-damage-avoid",
    "hypertension-medicines-adherence-tips",
    "diabetes-medicines-kidney-safety-metformin",
  ].map(bySlug).filter((a) => !!a);

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Kidney Health in Kenya — Medicines & Habits"
        title="Medicines, alcohol, smoking & herbs — what harms kidneys and what protects them"
        description="Many kidney injuries in Kenya start at the chemist, market or bar — not in hospital. This guide explains which common medicines and habits strain kidneys and how you and your clinician can keep treatment safe."
        crumbs={[{ label: "Medical Education", href: "/medical-education" }, { label: "Medicines & Habits" }]}
      />
      <Container className="pt-12 md:pt-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
          <div className="min-w-0">
            <section className="rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Painkillers" title="NSAIDs: effective for pain, risky for kidneys" />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  In Kenya, many people buy painkillers over the counter for back pain, joint pain, headache or flu.
                  Some of these — non-steroidal anti-inflammatory drugs (NSAIDs) — ease pain by blocking chemicals
                  called prostaglandins. That same action lowers blood flow to the kidneys. Brief use in a healthy,
                  well-hydrated adult may carry low risk, but in others it can cause sudden kidney injury needing
                  hospital care.
                </p>
                <p>
                  Risk is highest with chronic kidney disease, heart failure, diabetes, dehydration from vomiting,
                  diarrhoea, heat or heavy work without fluids, and in older adults. Risk also rises when NSAIDs
                  combine with water tablets (diuretics) and blood-pressure medicines such as ACE inhibitors and ARBs.
                  If you live with these conditions, avoid repeated self-treatment and ask your clinician or pharmacist
                  about safer options and kidney monitoring.
                </p>
                <p>
                  Other hospital medicines can also injure kidneys, but monitoring is your team&apos;s task — including
                  certain strong antibiotics such as aminoglycosides and vancomycin, and contrast dye used in some
                  scans. If you need a contrast scan, tell the team you have kidney disease and follow their hydration
                  protocol.
                </p>
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Alcohol" title="Blood pressure, dehydration and sudden injury" />
              <div className="mt-4 grid gap-6 md:grid-cols-[1fr_240px] md:items-start">
                <div className="space-y-4 leading-8 text-navy/75">
                  <p>
                    Alcohol raises blood pressure dose-dependently — the more and the more often you drink, the higher
                    it tends to go. Over time this damages the kidneys&apos; filters, strains the heart and worsens
                    blood sugar. After heavy episodes, kidneys can fail suddenly from dehydration, low pressure,
                    vomiting and muscle injury.
                  </p>
                  <p>
                    In Kenya, unregulated brews such as chang&apos;aa add extra danger: they may contain methanol and
                    contaminants that cause blindness, severe acidity, sudden kidney injury and death. Less is better,
                    and many people with kidney disease are advised to avoid alcohol completely. If cutting back is
                    hard, tell your clinician, pharmacist or counsellor — there is no shame in asking for support.
                  </p>
                </div>
                <HabitFigure
                  src="/habits/beer.jpg" alt="Beer bottles"
                  caption="Alcohol raises blood pressure dose-dependently — less is better for kidneys, heart and sugar."
                  credit="CC BY-SA 3.0 via Wikimedia Commons" w={777} h={2032} tall
                />
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Smoking & miraa" title="No safe amount for kidneys and heart" />
              <div className="mt-4 grid gap-6 md:grid-cols-[1fr_240px] md:items-start">
                <div className="space-y-4 leading-8 text-navy/75">
                  <p>
                    There is no safe amount of tobacco for kidneys. Smoking narrows vessels, raises pressure, worsens
                    protein in urine and speeds loss of kidney function — including cigarettes, shisha and other
                    tobacco. Quitting helps at any age, and your clinician can link you to support.
                  </p>
                  <p>
                    Miraa (khat) also strains kidneys and heart: chewing can raise pressure and heart rate, disturb
                    sleep, suppress appetite and cause dehydration when long sessions replace water and meals. Tell
                    your team openly if you smoke or use miraa — it helps them read your pressure correctly and choose
                    medicines wisely.
                  </p>
                </div>
                <HabitFigure
                  src="/habits/smoking.jpg" alt="Person smoking a cigarette"
                  caption="No safe amount: tobacco accelerates kidney decline and blocks healing."
                  credit="CC BY 4.0 via Wikimedia Commons" w={950} h={1067}
                />
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Herbal remedies" title="Natural does not always mean kidney-safe" />
              <div className="mt-4 grid gap-6 md:grid-cols-[1fr_240px] md:items-start">
                <div className="space-y-4 leading-8 text-navy/75">
                  <p>
                    Herbal and traditional remedies are widely used and respected in Kenya, and no one should feel
                    shamed for using them. Still, some preparations contain aristolochic acid — a plant chemical that
                    scars kidneys — or heavy metals such as lead, mercury or cadmium, and others hide undisclosed
                    ingredients. New swelling, less urine, unusual fatigue, nausea or rising creatinine after starting
                    a remedy needs prompt review.
                  </p>
                  <p>
                    Always tell your clinician and pharmacist everything you take — roots, barks, powders, teas and
                    chemist mixtures — bringing the packet or a photo if possible. Decisions to continue, pause or stop
                    any remedy alongside treatment belong to you together with your clinician.
                  </p>
                </div>
                <HabitFigure
                  src="/habits/herbal.jpg" alt="Roots and barks for herbal concoctions at a market"
                  caption="Natural is not automatically kidney-safe — always tell your clinician everything you take."
                  credit="TeslimOlakunle · CC BY-SA 4.0 via Wikimedia Commons" w={1280} h={905}
                />
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-gold/40 bg-gold-100/40 p-8 shadow-card">
              <SectionHeading eyebrow="Adherence" title="Taking prescribed medicines safely" />
              <div className="mt-4 grid gap-6 md:grid-cols-[1fr_240px] md:items-start">
                <div className="space-y-4 leading-8 text-navy/75">
                  <p>
                    Pressure, diabetes and kidney medicines only protect when taken consistently and monitored. Use one
                    pharmacy so one record shows all medicines, keep one updated list on paper or phone, use a weekly
                    pill organiser, and set alarms linked to meals or prayers. Never start, stop or switch treatment
                    because you feel better or worse.
                  </p>
                  <p>
                    Agree a sick-day plan in advance, before illness: ask what to do when vomiting, diarrhoea, fever
                    or inability to drink normally strikes — who to call and when to return — and write it down so
                    family can help you act fast. Do not invent pause rules from the internet.
                  </p>
                </div>
                <HabitFigure
                  src="/habits/meds.jpg" alt="Weekly pill organiser with tablets"
                  caption="One organiser, one pharmacy, one list: the adherence system that works."
                  credit="Dvortygirl · CC BY-SA 3.0 via Wikimedia Commons" w={1280} h={960}
                />
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="At a glance" title="Kidney-risk check" />
              <div className="mt-6 overflow-hidden rounded-2xl border border-navy/10">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-navy text-white font-heading text-xs uppercase tracking-wider">
                      <th className="px-4 py-3">Substance / situation</th>
                      <th className="px-4 py-3">Why kidneys care</th>
                      <th className="px-4 py-3">Safer move</th>
                    </tr>
                  </thead>
                  <tbody className="text-navy/75">
                    {[
                      ["NSAIDs & repeated OTC painkillers", "Reduce kidney blood flow; high risk in CKD, heart failure, elderly, dehydration, with diuretics or ACEi/ARBs", "Avoid self-medication for ongoing pain; ask clinician/pharmacist"],
                      ["Alcohol, binge drinking, chang'aa", "Raises pressure; dehydration and sudden injury; chang'aa may add methanol toxicity", "Drink less; many with kidney disease advised to avoid; seek support"],
                      ["Tobacco and miraa", "Accelerates decline, harms vessels; miraa raises pressure and promotes dehydration", "Plan quitting with clinician; disclose use for correct interpretation"],
                      ["Herbal remedies", "Possible aristolochic acid, heavy metals, hidden ingredients, interactions", "Disclose all herbs with packet/photo; joint decision on use"],
                      ["Dehydration & contrast scans", "Low fluids plus dye stresses kidneys, especially in CKD", "Inform scan team; hydrate per protocol; sick-day plan agreed in advance"],
                    ].map(([s, w, m]) => (
                      <tr key={s} className="border-t border-navy/10">
                        <td className="px-4 py-3 font-bold text-navy">{s}</td>
                        <td className="px-4 py-3">{w}</td>
                        <td className="px-4 py-3">{m}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-8">
              <SectionHeading eyebrow="Common questions" title="Medicines FAQ" />
              <div className="mt-6 grid gap-4">
                {[
                  ["Is paracetamol safer than NSAIDs?", "Clinicians often discuss paracetamol-type options differently because NSAIDs directly reduce kidney blood flow — but no painkiller is automatically safe. Liver issues, alcohol, other medicines and existing disease all matter. Describe your pain and conditions to your clinician or pharmacist and let them decide."],
                  ["Can I drink alcohol with kidney disease?", "Alcohol raises pressure, dehydrates and changes how medicines work; binge drinking and chang'aa carry extra sudden-injury risks. Many with kidney disease are advised to avoid it, but advice is individual — ask your own clinician honestly."],
                  ["Why keep taking medicines when I feel better?", "Pressure, diabetes and kidney medicines protect quietly — stopping lets damage continue silently and can cause rebound illness. Report side effects, costs or pill burden instead of stopping alone; your clinician can simplify the routine with you."],
                ].map(([q, a]) => (
                  <details key={q} className="group rounded-2xl border border-navy/10 bg-white shadow-card">
                    <summary className="cursor-pointer list-none px-6 py-5 font-heading font-bold text-navy flex items-center justify-between gap-4">
                      {q}
                      <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist font-bold text-teal transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <div className="px-6 pb-6 text-[15px] leading-7 text-navy/75">{a}</div>
                  </details>
                ))}
              </div>
            </section>

            <div className="mt-10">
              <Disclaimer />
              <p className="mt-4 text-sm leading-6 text-navy/60">
                Educational only — always ask your clinician or pharmacist before starting, stopping or changing any medicine, herb or habit.
              </p>
            </div>
          </div>

          <aside className="grid gap-5 lg:sticky lg:top-24">
            <section className="rounded-3xl border border-gold/40 bg-white p-6 shadow-card">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">Remember</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-navy/70">
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">0 — tobacco:</strong> no safe amount for kidneys and heart.</li>
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">1 pharmacy, 1 list, 1 organiser:</strong> keep every medicine in one record.</li>
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">1 sick-day plan:</strong> agreed in advance — who to call, what to ask.</li>
              </ul>
              <Link href="/consult" className="mt-4 block rounded-full bg-gold px-5 py-3 text-center font-heading text-sm font-bold text-navy hover:bg-gold-200">
                Review your medicines →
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
          See also: <Link href="/kidney-health" className="font-bold text-teal underline">Kidney Health</Link> ·{" "}
          <Link href="/chronic-diseases/hypertension" className="font-bold text-teal underline">Hypertension guide</Link> ·{" "}
          <Link href="/chronic-diseases/diabetes" className="font-bold text-teal underline">Diabetes guide</Link> ·{" "}
          <Link href="/blog/painkillers-nsaids-kidney-damage-avoid" className="font-bold text-teal underline">NSAIDs & kidneys</Link>
        </div>
      </Container>
    </div>
  );
}
