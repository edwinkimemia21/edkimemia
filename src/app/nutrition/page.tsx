import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { getPublishedArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Kidney-Friendly Nutrition in Kenya",
  description:
    "Evidence-based kidney nutrition guide for Kenya — build a balanced Kenyan plate with ugali, sukuma wiki, githeri and fish, cut salt, and manage protein, potassium, phosphorus and fluids.",
};

function FoodFigure({ src, alt, caption, credit, w, h }: { src: string; alt: string; caption: string; credit: string; w: number; h: number }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-navy/10 bg-white">
      <Image src={src} alt={alt} width={w} height={h} className="aspect-[4/3] w-full object-cover" loading="lazy" />
      <figcaption className="px-4 py-3">
        <span className="block text-sm font-semibold text-navy/80">{caption}</span>
        <span className="mt-1 block text-[11px] text-navy/50">{credit}</span>
      </figcaption>
    </figure>
  );
}

export default async function NutritionPage() {
  const articles = await getPublishedArticles();
  const bySlug = (s: string) => articles.find((a) => a.slug === s);
  const related = [
    "salt-sodium-kidney-blood-pressure-kenya-diet",
    "hypertension-diet-dash-kenyan-foods",
    "diabetes-diet-kenyan-meal-planning",
  ].map(bySlug).filter((a) => !!a);

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Kidney Nutrition in Kenya"
        title="Eat Kenyan foods, protect your kidneys"
        description="Learn how everyday staples like ugali, sukuma wiki, githeri and tilapia can fit into a kidney-friendly, diabetes- and blood-pressure-friendly eating pattern — without giving up your food culture."
        crumbs={[{ label: "Medical Education", href: "/medical-education" }, { label: "Nutrition" }]}
      />
      <Container className="pt-12 md:pt-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px] lg:items-start">
          <div className="min-w-0">
            <section className="rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="The Kenyan kidney plate" title="Familiar foods, balanced portions" />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  You do not need imported health foods to eat well for your kidneys. Market foods many Kenyan
                  families already buy — maize meal, sukuma wiki and traditional greens, beans, tomatoes and onions,
                  and fish — can form a balanced plate. Aim for half the plate vegetables, a fist-sized starch, and a
                  palm-sized protein, with water to drink. This pattern also helps blood sugar and blood pressure, the
                  two biggest drivers of kidney damage.
                </p>
                <p>
                  Keep starch in its place. Ugali, brown rice, nduma, sweet potato or matoke give energy, and one
                  fist-sized portion per meal is enough for many adults. Fill the rest with colour and lean protein:
                  lightly cooked greens, rotating beans, githeri, lentils, tilapia, omena, eggs or lean chicken
                  without skin. Keep red and processed meats small and infrequent.
                </p>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <FoodFigure
                  src="/foods/ugali.jpg" alt="A mound of ugali, Kenya's staple maize meal"
                  caption="Ugali — the fist rule: one fist-sized portion per meal."
                  credit="CC0 · safaritravelplus via Wikimedia Commons" w={1280} h={853}
                />
                <FoodFigure
                  src="/foods/ugali-sukuma.jpg" alt="Ugali served with sukuma wiki greens"
                  caption="Half the plate greens, cooked light — flavour with lemon and herbs so salt stays low."
                  credit="Paresh Jai · CC BY 2.0 via Wikimedia Commons" w={576} h={380}
                />
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Salt is the biggest lever" title="Protect blood pressure and kidneys" />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  The World Health Organization recommends less than 2g sodium per day — about 5g salt, roughly one
                  level teaspoon total from all cooking, processed foods and table salt. Many households exceed this
                  through added salt, stock cubes, soy sauce, sausages and smokies, bread, crisps and salty meat
                  soups. Cook with less, taste before adding, and keep the shaker off the table.
                </p>
                <p>
                  Keep flavour without extra salt: season with onions, tomatoes, garlic, ginger, dhania, lemon,
                  vinegar, black pepper or pilipili. Choose legumes and fish prepared simply — grill, boil, steam or
                  stew rather than deep-fry, and take soup on the side so you control the salty portion.
                </p>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <FoodFigure
                  src="/foods/githeri.jpg" alt="A bowl of githeri — maize and beans"
                  caption="Githeri: affordable protein and fibre; portion beans to your potassium plan in advanced CKD."
                  credit="CC0 · safaritravelplus via Wikimedia Commons" w={1280} h={853}
                />
                <FoodFigure
                  src="/foods/tilapia.jpg" alt="Grilled tilapia with banku and peppers"
                  caption="Fish first: grill, boil or stew — deep-frying and salty soups undo the good."
                  credit="sshreeves · CC BY 2.0 via Wikimedia Commons" w={1280} h={956}
                />
              </div>
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Personal rules" title="Protein, potassium and phosphorus" />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  Protein needs are individual in kidney disease: enough to keep muscle and fight infection, but
                  excess creates extra waste for failing kidneys. Potassium limits are also individual, not automatic
                  — restriction is only needed if labs show high potassium or a clinician advises it. Phosphorus
                  trouble comes mainly from colas and processed foods, so fresh home cooking beats packaged food.
                  Confirm all of these with your clinician or dietitian, especially in advanced CKD.
                </p>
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
                      ["Salt", "Under ~5g salt (~2g sodium) daily total", "Flavour with lemon, garlic, ginger, dhania and pilipili; keep cubes and salty soups small"],
                      ["Potassium", "Limit only if labs high or clinician advises", "Don't ban fruits/vegetables blanket-style; boil greens and drain if advised"],
                      ["Protein", "Enough, not excess — dietitian-guided", "Palm-sized fish/eggs or portioned beans; giant nyama platters less often"],
                      ["Phosphorus", "Cut colas and processed foods", "Water not soda; fresh cooking over sausages, smokies and fast food"],
                      ["Fluids", "Drink to thirst unless restricted", "Pale-yellow urine is a good sign; restrictions are clinician-set"],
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
            </section>

            <section className="mt-8 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
              <SectionHeading eyebrow="Budget & diabetes" title="Eating well on a tight budget" />
              <div className="mt-4 space-y-4 leading-8 text-navy/75">
                <p>
                  Buy seasonal greens, tomatoes and onions; buy dry beans and lentils in bulk and cook with little
                  salt; choose omena when tilapia is costly. Water should be the main drink — keep sugary sodas,
                  sweetened juices and heavy alcohol use out. If weight falls without trying, swelling appears, or
                  pressure and sugar stay high despite effort, diet alone is not enough — seek care promptly.
                </p>
              </div>
            </section>

            <section className="mt-8">
              <SectionHeading eyebrow="Red flags" title="When diet alone is not enough" />
              <div className="mt-6 grid gap-4">
                {[
                  ["Swelling, breathlessness or very low urine", "Face or leg swelling, breathlessness, very low or no urine, persistent vomiting or confusion can signal advanced kidney or heart strain — go to a health facility with your medicines and recent labs."],
                  ["See a dietitian when", "CKD stage 3+, high potassium or phosphorus, diabetes plus CKD, unintentional weight loss, or dialysis. Bring creatinine/eGFR, urine tests, potassium, pressure readings and your medicine list."],
                  ["Diabetes plus CKD eating", "Same balanced plate: half vegetables, fist starch, palm lean protein, water. Whole fruit over juice, low salt, medicines as prescribed — portions individualised by your clinician or dietitian."],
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
                General education only — confirm with your clinician or dietitian, especially in advanced CKD, before changing your diet.
              </p>
            </div>
          </div>

          <aside className="grid gap-5 lg:sticky lg:top-24">
            <section className="rounded-3xl border border-gold/40 bg-white p-6 shadow-card">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-600">Daily anchors</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-navy/70">
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">Salt limit (WHO):</strong> under 2g sodium — about 5g salt or one level teaspoon daily total.</li>
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">Half-plate rule:</strong> half vegetables, one fist starch, one palm protein — water to drink.</li>
                <li className="rounded-2xl bg-mist p-4"><strong className="text-navy">Personalise in advanced CKD:</strong> potassium, protein, phosphorus and fluids depend on your labs.</li>
              </ul>
              <Link href="/consult" className="mt-4 block rounded-full bg-gold px-5 py-3 text-center font-heading text-sm font-bold text-navy hover:bg-gold-200">
                Ask about your diet →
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
          <Link href="/chronic-diseases/hypertension" className="font-bold text-teal underline">Hypertension guide</Link> ·{" "}
          <Link href="/kidney-health" className="font-bold text-teal underline">Kidney Health</Link> ·{" "}
          <Link href="/medical-education" className="font-bold text-teal underline">Medical education</Link>
        </div>
      </Container>
    </div>
  );
}
