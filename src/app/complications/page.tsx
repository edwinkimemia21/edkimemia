import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { getPublishedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Complications of Kidney Disease",
  description:
    "Plain-language, evidence-based guide for Kenya on complications of chronic kidney disease: anaemia and fatigue, bone and mineral disorder, heart risk, high potassium, fluid overload, acidosis and uraemia — and when to seek care.",
};

function CompFigure({ src, alt, caption, credit, w, h }: { src: string; alt: string; caption: string; credit: string; w: number; h: number }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
      <Image src={src} alt={alt} width={w} height={h} className="w-full object-cover" loading="lazy" />
      <figcaption className="px-4 py-3">
        <span className="block text-sm font-semibold text-navy/80">{caption}</span>
        <span className="mt-1 block text-[11px] text-navy/50">{credit}</span>
      </figcaption>
    </figure>
  );
}

export default async function ComplicationsPage() {
  const articles = await getPublishedArticles();
  const bySlug = (s: string) => articles.find((a) => a.slug === s);
  const related = [
    "anaemia-chronic-kidney-disease-explained",
    "bone-health-ckd-mineral-disorder",
    "hyperkalaemia-high-potassium-emergency-approach",
  ].map(bySlug).filter((a) => !!a);

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Kidney complications, explained"
        title="Complications of kidney disease — and what to do about each"
        description="Chronic kidney disease affects far more than urine. This guide explains why anaemia, bone weakness, heart disease, potassium and fluid problems, and uraemia happen in CKD, and how clinicians in Kenya evaluate and manage them."
        crumbs={[{ label: "Medical Education", href: "/medical-education" }, { label: "Complications" }]}
      />
      <Container className="pt-12 md:pt-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
          <div className="min-w-0">
            <section className="rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Blood" title="Anaemia & fatigue" />
              <div className="mt-4 grid gap-6 md:grid-cols-[1fr_240px] md:items-start">
                <div className="space-y-4 leading-8 text-navy/75">
                  <p>
                    Healthy kidneys make erythropoietin, which tells bone marrow to make red blood cells. As CKD
                    advances, less is made and fewer red cells are produced. This anaemia of CKD often shows as
                    persistent tiredness, poor tolerance for walking or work, pallor, dizziness or poor concentration —
                    developing so gradually it is easily blamed on a busy life.
                  </p>
                  <p>
                    Not all fatigue in CKD is kidney anaemia. Iron deficiency, blood loss, pregnancy, hookworm,
                    chronic inflammation, thyroid disease and other blood disorders can cause or worsen it — a
                    frontline clinician investigates diet, bleeding, medicines and infections first. Iron replacement
                    or red-cell-stimulating medicines are prescription-only, hospital-monitored treatments considered
                    only after full assessment.
                  </p>
                </div>
                <CompFigure
                  src="/nephro/rbc.jpg" alt="Red blood cells under the microscope"
                  caption="CKD anaemia: kidneys make less erythropoietin, so fewer red cells are produced — fatigue is often the first clue."
                  credit="Scootdive · CC BY-SA 3.0 via Wikimedia Commons" w={1280} h={1067}
                />
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Bones & minerals" title="Mineral and bone disorder" />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  Kidneys keep phosphate, calcium and vitamin D in balance. When filters scar, phosphate is retained,
                  less active vitamin D is made, and parathyroid hormone (PTH) rises. This weakens bone — causing pain,
                  muscle weakness, slower growth in children, more fractures and calcium deposits in vessels — often
                  with no early symptoms.
                </p>
                <p>
                  Bone pain should never be assumed to be CKD or ageing, and self-treatment with calcium, vitamin D
                  products or phosphate binders is unsafe. Discuss bone symptoms early at your hypertension, diabetes
                  or renal clinic; children, pregnant women and anyone with fracture or severe bone pain need prompt
                  review. All bone medicines in CKD require individual prescription and monitoring.
                </p>
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Heart & vessels" title="Cardiovascular risk leads" />
              <div className="mt-4 grid gap-6 md:grid-cols-[1fr_240px] md:items-start">
                <div className="space-y-4 leading-8 text-navy/75">
                  <p>
                    Cardiovascular disease — heart attack, heart failure, stroke and sudden cardiac death — is the
                    leading cause of death in people with CKD, more common than progression to kidney failure itself.
                    Shared drivers include high blood pressure, diabetes, smoking, excess weight, anaemia, fluid
                    overload and chronic inflammation. Both protein in urine and falling kidney function independently
                    raise future heart risk.
                  </p>
                  <p>
                    Breathlessness, leg swelling, chest discomfort, palpitations or waking at night short of breath in
                    CKD needs same-day assessment. Protection happens through consistent control: treatment taken as
                    directed, no smoking, less salt, walking as tolerated — and never stopping heart or pressure
                    medicines without clinician guidance.
                  </p>
                </div>
                <CompFigure
                  src="/nephro/heart.png" alt="Diagram of the human heart"
                  caption="Heart and kidneys fail together: most people with CKD face higher cardiovascular risk than kidney-failure risk."
                  credit="CC BY-SA 4.0 via Wikimedia Commons" w={600} h={600}
                />
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Salts & water" title="Potassium, acid & fluid balance" />
              <div className="mt-4 grid gap-6 md:grid-cols-[1fr_240px] md:items-start">
                <div className="space-y-4 leading-8 text-navy/75">
                  <p>
                    Scarred filters handle potassium, acid and salt-water poorly, and these problems cluster. Potassium
                    can rise with advanced CKD, ACE inhibitors and ARBs, trimethoprim and potassium-based salt
                    substitutes. High potassium is often silent until dangerous heart-rhythm changes occur — levels
                    above about 6.0–6.5 mmol/L or any ECG changes mean emergency hospital care with monitoring, never
                    home management.
                  </p>
                  <p>
                    Salt and water retention brings swollen feet and face, rapid weight gain, higher blood pressure and
                    breathlessness. Take medicines consistently, tell every prescriber you have CKD, avoid salt
                    substitutes unless advised, and report new swelling or breathlessness early. In Kenya, go directly
                    to casualty or the nearest county emergency unit for these red flags.
                  </p>
                </div>
                <CompFigure
                  src="/nephro/glomerulus.svg" alt="Diagram of a glomerulus"
                  caption="As filters scar, waste, acid and potassium handling all deteriorate — complications cluster."
                  credit="Public domain · Gray's Anatomy (1918) via Wikimedia Commons" w={578} h={768}
                />
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-gold/40 bg-gold-100/40 p-8 shadow-card">
              <SectionHeading eyebrow="Late signs" title="Uraemia — when kidneys can no longer cope" />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  Uraemia is the build-up of wastes healthy kidneys would clear, developing late when function is
                  severely reduced. Clues include persistent nausea or metallic taste, poor appetite with weight loss,
                  intense generalised itch without rash, restless legs at night, daytime sleepiness, poor
                  concentration and later confusion or very low urine output. These late signs need prompt review, not
                  home observation.
                </p>
                <p>
                  This is also when the broader plan is reviewed: haemodialysis or peritoneal dialysis,
                  transplantation for eligible patients, or conservative and supportive care. In Kenya, planning runs
                  through renal and medical clinics with referral to county or national dialysis centres. Early
                  discussion with family gives more choices than crisis presentation.
                </p>
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="At a glance" title="Complication quick table" />
              <div className="mt-6 overflow-hidden rounded-2xl border border-navy/10">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-navy text-white font-heading text-xs uppercase tracking-wider">
                      <th className="px-4 py-3">Complication</th>
                      <th className="px-4 py-3">Typical clues</th>
                      <th className="px-4 py-3">What helps</th>
                    </tr>
                  </thead>
                  <tbody className="text-navy/75">
                    {[
                      ["Anaemia", "Fatigue, pallor, dizziness, poor concentration", "Clinician investigates iron, bleeding, inflammation and CKD; county workup; prescription-only treatment if indicated"],
                      ["Bone-mineral disorder", "Often silent; later bone pain, fractures", "Calcium/phosphate/PTH interpreted together; no self-treatment with calcium, vitamin D or binders"],
                      ["Cardiovascular risk", "Breathlessness, swelling, chest discomfort", "Consistent pressure/diabetes care, no smoking; urgent review for chest symptoms; don't stop heart medicines"],
                      ["High potassium", "Usually silent; weakness, slow pulse, fainting", "Avoid salt substitutes; emergency hospital care with monitoring for severe rises"],
                      ["Fluid overload & uraemia", "Weight gain, swelling, nausea, itch, confusion", "Early report; hospital-only emergency care; timely dialysis/transplant/conservative counselling"],
                    ].map(([c, t, h]) => (
                      <tr key={c} className="border-t border-navy/10">
                        <td className="px-4 py-3 font-bold text-navy">{c}</td>
                        <td className="px-4 py-3">{t}</td>
                        <td className="px-4 py-3">{h}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-8">
              <SectionHeading eyebrow="Common questions" title="Complications FAQ" />
              <div className="mt-6 grid gap-4">
                {[
                  ["I have CKD and feel tired — is it always kidney anaemia?", "No. Anaemia from low erythropoietin is common, but tiredness also comes from iron deficiency, blood loss, infections, thyroid problems, poor sleep and many medicines. Your clinician must check the full picture before calling it kidney anaemia."],
                  ["What does itching mean in kidney disease?", "Generalised itching without rash can occur in advanced CKD from waste build-up and mineral imbalance and deserves review — especially with poor appetite, nausea or reduced urine. But most itching is from skin, allergy or liver causes, not kidneys."],
                  ["When is dialysis discussed?", "Usually when function is severely reduced, uraemic symptoms appear, or potassium, acid or fluid problems become hard to control — not on one lab number alone. Early counselling with family covers transport, costs, SHA processes and personal values."],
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
                Education only — discuss symptoms, test results and treatment options with a qualified clinician.
              </p>
            </div>
          </div>

          <aside className="grid gap-5 lg:sticky lg:top-24">
            <section className="rounded-3xl border border-gold/40 bg-white p-6 shadow-card">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">Key messages</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-navy/70">
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">Heart first:</strong> cardiovascular disease is the leading cause of death in CKD.</li>
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">Fatigue has many causes:</strong> iron deficiency, bleeding and inflammation must be ruled out.</li>
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">Potassium emergencies are hospital emergencies:</strong> never managed at home.</li>
              </ul>
              <Link href="/consult" className="mt-4 block rounded-full bg-gold px-5 py-3 text-center font-heading text-sm font-bold text-navy hover:bg-gold-200">
                Understand your labs →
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
          <Link href="/blog/dialysis-basics-haemodialysis-peritoneal" className="font-bold text-teal underline">Dialysis basics</Link>
        </div>
      </Container>
    </div>
  );
}
