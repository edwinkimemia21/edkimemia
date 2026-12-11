import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { ArticleCard } from "@/components/cards";
import { GuideBanner } from "@/components/guide/GuidePromo";
import { getPublishedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kidney Health",
  description:
    "Evidence-based kidney health education: CKD, AKI, hypertension, diabetes, dialysis, kidney function tests and prevention.",
};

const PD_CREDIT = "Public domain · Gray's Anatomy (1918) via Wikimedia Commons";
const BLAUSEN_CREDIT = "Blausen.com staff (2014), WikiJournal of Medicine · CC BY 3.0 via Wikimedia Commons";
const CORPUSCLE_CREDIT = "M. Komorniczak / Shypoetess · CC BY-SA 3.0 via Wikimedia Commons";

function Figure({
  src,
  alt,
  caption,
  credit,
  w,
  h,
}: {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  w: number;
  h: number;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-card">
      <Image src={src} alt={alt} width={w} height={h} className="w-full object-cover" loading="lazy" />
      <figcaption className="px-5 py-3">
        <span className="block text-sm font-semibold text-navy/80">{caption}</span>
        <span className="mt-1 block text-[11px] text-navy/50">{credit}</span>
      </figcaption>
    </figure>
  );
}

const SECTIONS = [
  {
    id: "ckd",
    icon: "CKD",
    title: "Chronic Kidney Disease (CKD)",
    body: "CKD means kidney structure or function has been abnormal for 3+ months. Staging combines eGFR (G1–G5) with albuminuria (A1–A3). Diabetes and hypertension are the leading causes. Early detection with eGFR + uACR, blood pressure and diabetes control, and timely nephrology referral slow progression.",
    image: { src: "/nephro/kidney-anatomy.png", alt: "Labelled diagram of kidney anatomy: cortex, medulla, pyramids, pelvis and ureter", caption: "Know the parts: cortex, medulla and pyramids filter blood; the pelvis and ureter carry urine away.", credit: BLAUSEN_CREDIT, w: 1600, h: 1200 },
  },
  {
    id: "aki",
    icon: "AKI",
    title: "Acute Kidney Injury (AKI)",
    body: "AKI is a sudden fall in kidney function — often from reduced perfusion (pre-renal), intrinsic injury, or obstruction (post-renal). Always exclude obstruction first, review fluids, sepsis, medicines and blood pressure, track creatinine trends, and escalate hyperkalaemia, acidosis or overload urgently.",
    image: { src: "/nephro/renal-tubule.png", alt: "Diagram of the renal tubule and its blood supply", caption: "The tubules and their blood supply — where acute tubular injury happens in AKI.", credit: PD_CREDIT, w: 602, h: 600 },
  },
  {
    id: "tests",
    icon: "LAB",
    title: "Kidney Function Tests",
    body: "eGFR estimates filtration from creatinine (interpret with muscle mass and trends); uACR detects albumin leakage early; urinalysis adds direction; ultrasound assesses size and obstruction. Bring a full medication list to every kidney review and avoid NSAIDs unless advised.",
    image: { src: "/nephro/renal-corpuscle.svg", alt: "Diagram of the renal corpuscle: glomerulus, Bowman's capsule and arterioles", caption: "The filter itself: the renal corpuscle. eGFR reflects how well it filters; uACR catches leaks early.", credit: CORPUSCLE_CREDIT, w: 1122, h: 764 },
  },
  {
    id: "dialysis",
    icon: "KRT",
    title: "Dialysis & Kidney Replacement",
    body: "When kidneys can no longer clear waste and fluid adequately, options include haemodialysis (centre-based blood filtering), peritoneal dialysis (home-based, using the peritoneal membrane), kidney transplantation for eligible patients, and supportive conservative care. Access planning starts early.",
    image: { src: "/nephro/hemodialysis.png", alt: "Illustration of a haemodialysis circuit", caption: "Haemodialysis in outline: blood passes through the dialyser, which clears waste and extra fluid.", credit: BLAUSEN_CREDIT, w: 1024, h: 768 },
  },
  {
    id: "prevention",
    icon: "PRV",
    title: "Prevention",
    body: "Control blood pressure and blood sugar, reduce salt, stay active, maintain healthy weight, avoid smoking, limit alcohol, avoid nephrotoxins (especially NSAIDs), and screen with eGFR + uACR if you live with diabetes, hypertension or family kidney disease.",
    image: { src: "/nephro/kidney-stones.png", alt: "Illustration of kidney stones", caption: "Cutting salt and drinking enough water also lowers kidney-stone risk — prevention protects in more ways than one.", credit: BLAUSEN_CREDIT, w: 1420, h: 1074 },
  },
];

export default async function KidneyHealthPage() {
  const articles = await getPublishedArticles();
  const related = articles.filter((a) => ["kidney-health", "clinical-pearls"].includes(a.category)).slice(0, 3);

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Kidney Health"
        title="Understanding your kidneys"
        description="Clear, evidence-based explainers on CKD, AKI, hypertension, diabetes, dialysis, kidney function tests and prevention — written for learners, clinicians and the public."
        crumbs={[{ label: "Kidney Health" }]}
      />
      <Container className="pt-12 md:pt-14">

        {/* Anatomy first */}
        <div className="mt-10 rounded-3xl border border-gold/40 bg-white p-6 md:p-8 shadow-card">
          <SectionHeading eyebrow="Anatomy first" title="Meet your kidneys" description="Two fist-sized organs behind your abdomen filter about 180 litres of blood-derived fluid daily. Each kidney holds around a million nephrons — the microscopic filtering units." />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <Figure
              src="/nephro/kidney-section.png"
              alt="Vertical section of a kidney with numbered parts: adrenal gland, pyramid, hilum, papilla, pelvis, cortex and ureter"
              caption="Inside a kidney: 1 adrenal gland · 2 pyramid · 3 hilum · 4 papilla · 5 pelvis · 6 cortex · 7 ureter."
              credit={PD_CREDIT}
              w={417}
              h={700}
            />
            <Figure
              src="/nephro/nephron.png"
              alt="Diagram of a nephron, the microscopic filtering unit of the kidney"
              caption="The nephron: glomerulus filters, tubule fine-tunes water and salts, collecting duct drains to the pelvis."
              credit={PD_CREDIT}
              w={1028}
              h={722}
            />
          </div>
        </div>

        <div className="mt-10 grid gap-5">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 rounded-3xl border border-navy/10 bg-white p-6 md:p-8 shadow-card">
              <div className="grid gap-6 md:grid-cols-[1fr_300px] md:items-start">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 min-w-[3rem] items-center justify-center rounded-2xl bg-navy px-3 font-heading text-sm font-bold tracking-wider text-gold-200 ring-1 ring-gold/50">{s.icon}</span>
                    <h2 className="font-heading text-2xl font-bold">{s.title}</h2>
                  </div>
                  <p className="mt-4 leading-8 text-navy/75">{s.body}</p>
                </div>
                {s.image ? (
                  <Figure
                    src={s.image.src}
                    alt={s.image.alt}
                    caption={s.image.caption}
                    credit={s.image.credit}
                    w={s.image.w}
                    h={s.image.h}
                  />
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14">
          <SectionHeading eyebrow="Common questions" title="Kidney health FAQs" description="Short answers to the questions people ask most. Each links deeper where relevant." />
          <div className="mt-8 grid gap-4">
            {[
              ["What exactly is chronic kidney disease?", "CKD means your kidneys have been damaged or working below capacity for more than three months. It is staged using eGFR (filtering ability) plus urine albumin (uACR). Early stages often have no symptoms — which is why screening matters.", "/blog/understanding-chronic-kidney-disease"],
              ["What causes kidney failure most often?", "Worldwide, diabetes and high blood pressure cause the majority of CKD. Less common causes include glomerular diseases, inherited conditions, repeated AKI episodes and long-term NSAID use.", "/kidney-health#ckd"],
              ["How do I know if my kidneys are okay?", "The two core checks are a blood test for creatinine (reported as eGFR) and a urine test for albumin (uACR). One can be abnormal while the other is normal — you need both, plus a clinician to interpret trends.", "/blog/kidney-function-tests-explained-egfr-acr"],
              ["Can kidney disease be reversed?", "Acute kidney injury is often reversible if the cause is treated promptly. Chronic CKD generally cannot be reversed, but its progression can be slowed substantially with pressure and diabetes control, the right medicines and timely nephrology input.", "/blog/aki-clinical-pearl-prerenal-intrinsic-postrenal"],
              ["Is dialysis the only option in kidney failure?", "No. Options include haemodialysis, peritoneal dialysis, kidney transplantation for eligible patients, and supportive conservative care focused on symptoms and quality of life. The right path is deeply personal — discuss it with your nephrology team.", "/blog/dialysis-basics-haemodialysis-peritoneal"],
              ["When should I see a doctor urgently?", "Seek prompt care for very low or no urine, swelling with breathlessness, confusion, persistent vomiting, or a sudden change if you already live with kidney disease. This site educates — it never replaces your clinician.", "/contact"],
            ].map(([q, a, href]) => (
              <details key={q} className="group rounded-2xl border border-navy/10 bg-white shadow-card">
                <summary className="cursor-pointer list-none px-6 py-5 font-heading font-bold text-navy flex items-center justify-between gap-4">
                  {q}
                  <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mist font-bold text-teal transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-6 pb-6 text-[15px] leading-7 text-navy/75">
                  {a}{" "}
                  <a href={href} className="font-bold text-teal underline">Read more →</a>
                </div>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-gold/40 bg-white p-8 shadow-card">
          <SectionHeading
            eyebrow="Visual guide"
            title="The CKD heat map: GFR × albuminuria"
            description="Clinicians stage CKD on two axes at once — filtering ability (G, rows) and albumin leakage (A, columns). Risk rises toward the bottom-right. Find your eGFR and uACR with your clinician."
          />
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-center text-sm">
              <thead>
                <tr>
                  <th className="p-2 text-left font-heading text-xs uppercase tracking-wider text-navy/50">GFR (eGFR)</th>
                  {["A1 · normal", "A2 · moderate", "A3 · severe"].map((h) => (
                    <th key={h} className="p-2 font-heading text-xs uppercase tracking-wider text-navy/60">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["G1 · ≥90", [["Low", "bg-emerald-100 text-emerald-900"], ["Moderate", "bg-amber-100 text-amber-900"], ["High", "bg-orange-200 text-orange-900"]]],
                  ["G2 · 60–89", [["Low", "bg-emerald-100 text-emerald-900"], ["Moderate", "bg-amber-100 text-amber-900"], ["High", "bg-orange-200 text-orange-900"]]],
                  ["G3a · 45–59", [["Moderate", "bg-amber-100 text-amber-900"], ["High", "bg-orange-200 text-orange-900"], ["Very high", "bg-red-200 text-red-900"]]],
                  ["G3b · 30–44", [["High", "bg-orange-200 text-orange-900"], ["Very high", "bg-red-200 text-red-900"], ["Very high", "bg-red-300 text-red-950"]]],
                  ["G4 · 15–29", [["High", "bg-red-200 text-red-900"], ["Very high", "bg-red-300 text-red-950"], ["Very high", "bg-red-400 text-white"]]],
                  ["G5 · <15", [["Very high", "bg-red-300 text-red-950"], ["Very high", "bg-red-400 text-white"], ["Very high", "bg-red-500 text-white"]]],
                ].map(([row, cells]) => (
                  <tr key={row as string}>
                    <th className="p-2 text-left font-heading text-xs text-navy/70">{row}</th>
                    {(cells as string[][]).map(([label, c], i) => (
                      <td key={i} className={`border border-white p-3 font-bold ${c}`}>
                        {label}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-emerald-200" /> Low risk</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-amber-200" /> Moderately increased</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-orange-300" /> High</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-red-400" /> Very high</span>
          </div>
          <p className="mt-3 text-xs text-navy/55">Simplified from the KDIGO CKD heat map for education. Staging needs clinical context — discuss your results with your clinician.</p>
        </div>

        <div className="mt-14">
          <SectionHeading eyebrow="Keep reading" title="Related articles" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>

        <div className="mt-10">
          <Disclaimer />
          <p className="mt-4 text-sm text-navy/60">
            See also: <Link href="/chronic-diseases" className="font-bold text-teal underline">Chronic diseases</Link> ·{" "}
            <Link href="/medical-education" className="font-bold text-teal underline">Medical education</Link>
          </p>
        </div>
      </Container>
      <div className="mt-14">
        <GuideBanner heading="Want the full picture? Get the complete Kidney Health Education Guide." />
      </div>
    </div>
  );
}
