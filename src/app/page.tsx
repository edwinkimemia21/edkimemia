import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, ButtonLink, Badge, Disclaimer } from "@/components/ui";
import { ArticleCard, TopicCard } from "@/components/cards";
import { getPublishedArticles } from "@/lib/content";
import { readDb } from "@/lib/store";

export const revalidate = 3600;

export default async function HomePage() {
  const articles = await getPublishedArticles();
  const db = await readDb();
  const featured = articles.filter((a) => a.featured).slice(0, 3);
  const latest = articles.slice(0, 3);
  const bio = db.biography;
  const books = db.books || [];
  const publishedBooks = books.filter((b) => b.status === "published").length;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="hero-grid absolute inset-0 opacity-40" aria-hidden />
        <div
          className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-teal/25 blur-[120px]"
          aria-hidden
        />
        <Container className="relative grid gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="fade-up inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-2 text-xs font-bold tracking-[0.18em] uppercase text-gold-200">
              <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-gold" /> ED Kimemia · Registered Clinical Officer, Nephrology
            </p>
            <h1 className="fade-up fade-up-1 mt-6 font-heading text-4xl md:text-[3.4rem] font-bold tracking-tight leading-[1.08]">
              Advancing Kidney Health Through <span className="text-gold-200">Knowledge and Evidence.</span>
            </h1>
            <p className="fade-up fade-up-2 mt-5 max-w-xl text-[17px] leading-8 text-white/75">
              Evidence-based medical education on nephrology, kidney health and chronic disease — plus published
              books and one-to-one consultations for deeper guidance.
            </p>
            <div className="fade-up fade-up-3 mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-gold to-gold-200" aria-hidden />
            <div className="fade-up fade-up-3 mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/kidney-health">Explore Kidney Health</ButtonLink>
              <Link
                href="/consult"
                className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 font-heading text-sm font-bold text-navy hover:bg-gold-200 transition-all"
              >
                Book a Consult
              </Link>
            </div>
            <dl className="fade-up fade-up-3 mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {[
                [`${publishedBooks}`, "Authored books"],
                [`${articles.length}+`, "Evidence-based articles"],
                ["Kenya · Africa", "Context-first focus"],
              ].map(([v, l]) => (
                <div key={l} className="flex items-center gap-2.5">
                  <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-full bg-gold/20 text-[11px] font-bold text-gold-200">✓</span>
                  <div className="leading-tight">
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-heading text-sm font-bold text-white">{v} <span className="font-medium text-white/60">— {l}</span></dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Portrait / professional card */}
          <div className="fade-up fade-up-2 relative">
            <div className="rounded-[2rem] border border-gold/30 bg-white/[0.07] p-5 backdrop-blur-xl shadow-soft ring-1 ring-gold/20">
              <div className="overflow-hidden rounded-3xl ring-2 ring-gold/60">
                <Image
                  src="/image.png"
                  alt="Professional portrait of ED Kimemia"
                  width={1254}
                  height={1254}
                  priority
                  className="aspect-square w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-2 pt-5">
                <div>
                  <p className="font-heading text-lg font-bold">ED Kimemia</p>
                  <p className="text-sm text-white/70">Registered Clinical Officer · Nephrology focus</p>
                </div>
              </div>
              <div className="relative -mt-10 mr-4 flex justify-end">
                <Link href="/books" className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 font-heading text-xs font-bold text-navy shadow-card hover:bg-gold-200">
                  {publishedBooks} authored books — shop the shelf →
                </Link>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  [`${articles.length}+`, "Articles"],
                  [`${db.categories.length}`, "Topics"],
                  ["EBM", "Evidence-based"],
                ].map(([v, l]) => (
                  <div key={l} className="rounded-2xl bg-white/10 px-2 py-4">
                    <p className="font-heading text-xl font-bold text-gold-200">{v}</p>
                    <p className="text-[11px] uppercase tracking-widest text-white/60">{l}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 rounded-2xl bg-white/5 p-4 text-[13px] leading-6 text-white/70">
                “This is a personal educational platform — not a hospital, clinic, consultancy or software service.”
              </p>
            </div>
          </div>
        </Container>
        <svg viewBox="0 0 1440 70" className="relative block w-full text-mist" preserveAspectRatio="none" aria-hidden>
          <path d="M0,40 C360,90 1080,0 1440,40 L1440,70 L0,70 Z" fill="currentColor" />
        </svg>
      </section>

      {/* INTRO */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            <SectionHeading
              eyebrow="Professional introduction"
              title="A credible home for kidney health learning"
              description={bio.intro}
            />
            <div className="mt-6 space-y-4 text-navy/75 leading-8">
              <p>
                This site gathers clear, referenced explainers on kidney disease, hypertension, diabetes and the
                cardiovascular-kidney connection — written for medical learners, frontline clinicians and members of the
                public in Kenya and beyond.
              </p>
              <p>
                Every clinical page carries a medical disclaimer, protects patient confidentiality, and points you back
                to your own clinician for personal decisions.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/about" variant="secondary">
                Full biography
              </ButtonLink>
              <ButtonLink href="/medical-education" variant="ghost">
                Start learning →
              </ButtonLink>
            </div>
          </div>
          <aside className="h-fit rounded-3xl border border-navy/10 bg-white p-7 shadow-card">
            <p className="font-heading text-sm font-bold uppercase tracking-widest text-teal">Areas of interest</p>
            <ul className="mt-4 space-y-4">
              {bio.interests.map((i) => (
                <li key={i.title} className="border-l-2 border-teal pl-4">
                  <p className="font-heading font-bold text-navy">{i.title}</p>
                  <p className="text-sm text-navy/65 leading-6">{i.description}</p>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      {/* FEATURED TOPICS */}
      <section className="bg-white py-16 md:py-24 border-y border-navy/10">
        <Container>
          <SectionHeading
            eyebrow="Kidney health"
            title="Featured kidney health topics"
            description="Start with the conditions and tests that matter most in everyday practice."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <TopicCard
              icon="kidney"
              title="Chronic Kidney Disease"
              description="Stages, eGFR, albuminuria and what slows progression."
              href="/kidney-health#ckd"
            />
            <TopicCard
              icon="aki"
              title="Acute Kidney Injury"
              description="A bedside framework: obstruction, perfusion, intrinsic injury."
              href="/blog/aki-clinical-pearl-prerenal-intrinsic-postrenal"
            />
            <TopicCard
              icon="lab"
              title="Kidney Function Tests"
              description="Creatinine, eGFR, uACR and urinalysis — explained clearly."
              href="/blog/kidney-function-tests-explained-egfr-acr"
            />
            <TopicCard
              icon="heart"
              title="Hypertension & Kidney"
              description="The two-way relationship and what good control looks like."
              href="/chronic-diseases/hypertension"
            />
            <TopicCard
              icon="diabetes"
              title="Diabetes & Kidney"
              description="Screening with uACR + eGFR that saves kidneys."
              href="/chronic-diseases/diabetes"
            />
            <TopicCard
              icon="dialysis"
              title="Dialysis Basics"
              description="Haemodialysis, peritoneal dialysis, transplant and conservative care."
              href="/kidney-health#dialysis"
            />
          </div>
        </Container>
      </section>

      {/* EDUCATION */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Medical education"
            title="Learn nephrology in small, clear steps"
            description="Lessons, clinical pearls, case discussions and curated learning resources."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["book", "Nephrology lessons", "Structured explainers from CKD to electrolytes.", "/medical-education#lessons"],
              ["pearl", "Clinical pearls", "Short, practical bedside teaching points.", "/medical-education#pearls"],
              ["case", "Case discussions", "De-identified teaching cases. No patient data.", "/medical-education#cases"],
            ].map(([icon, t, d, href]) => (
              <TopicCard key={t} icon={icon} title={t} description={d} href={href} />
            ))}
          </div>
        </Container>
      </section>

      {/* BOOKS */}
      <section className="border-y border-gold/30 bg-gradient-to-b from-gold-100/70 to-white py-14 md:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-gold-600">
                Books · By the author
              </p>
              <h2 className="mt-3 font-heading text-3xl md:text-4xl font-bold tracking-tight">
                Longer reads, same evidence-first approach
              </h2>
              <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-gold to-gold-200" aria-hidden />
            </div>
            <ButtonLink href="/books" variant="secondary">
              View all books →
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {books.slice(0, 3).map((b) => {
              const wa = `https://wa.me/254729396174?text=${encodeURIComponent(`Hello Edwin Kimemia, I'd like to order "${b.title}". My preferred format is: softcopy / hardcopy. My name is ___.`)}`;
              return (
              <article key={b.id} className="card-hover flex flex-col rounded-3xl border border-gold/40 bg-white p-5 shadow-card">
                <Link href={`/books/${b.id}`} className="block overflow-hidden rounded-2xl ring-1 ring-navy/10" aria-label={`View ${b.title}`}>
                  {b.coverImage ? (
                    <Image src={b.coverImage} alt={`Cover of ${b.title}`} width={800} height={1200} className="aspect-[2/3] w-full object-cover object-top" loading="lazy" />
                  ) : null}
                </Link>
                <span className="mt-4 block h-1 w-10 rounded-full bg-gold" aria-hidden />
                {b.subtitle ? (
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-gold-600">{b.subtitle}</p>
                ) : null}
                <Link href={`/books/${b.id}`} className="mt-1.5 font-heading text-xl font-bold leading-snug hover:text-teal-600">
                  {b.title}
                </Link>
                <p className="mt-2 text-sm font-bold text-navy">
                  From KSh {(b.softPrice ?? 499).toLocaleString()} <span className="font-medium text-navy/50">· M-Pesa checkout</span>
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Link
                    href={`/books/${b.id}`}
                    className="inline-flex items-center justify-center rounded-full bg-gold px-4 py-3 font-heading text-sm font-bold text-navy hover:bg-gold-200 transition-all"
                  >
                    Buy now →
                  </Link>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border-2 border-[#25D366] px-4 py-3 font-heading text-sm font-bold text-[#0e7a3d] hover:bg-[#25D366] hover:text-white transition-all"
                  >
                    WhatsApp
                  </a>
                </div>
              </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* LATEST + FEATURED ARTICLES */}
      <section className="bg-navy py-16 md:py-24 text-white">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-teal-100 font-heading text-xs font-bold uppercase tracking-[0.22em]">
                Articles · Featured & Latest
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight mt-3">
                Evidence-based reading, referenced
              </h2>
            </div>
            <Link
              href="/blog"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-bold hover:bg-white hover:text-navy transition-all"
            >
              Browse all articles →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {(featured.length ? featured : latest).map((a) => (
              <div key={a.slug} className="[&_a]:!bg-white/[0.06] [&_a]:!border-white/10 [&_h3]:!text-white [&_p]:!text-white/70">
                <ArticleCard article={a} />
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Disclaimer />
          </div>
        </Container>
      </section>

      {/* LATEST ARTICLES + JOURNEY */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
            <Badge>Latest articles</Badge>
            <h3 className="mt-4 font-heading text-2xl font-bold">Evidence-based kidney health reading</h3>
            <p className="mt-3 text-navy/70 leading-7">
              Practical, referenced explainers on kidneys, pressure, sugar and clinical reasoning — written for
              learners, clinicians and the public in Kenya and beyond.
            </p>
            <ul className="mt-5 space-y-3">
              {articles.slice(0, 3).map((a) => (
                <li key={a.slug} className="rounded-2xl bg-mist p-4 text-sm">
                  <Link href={`/blog/${a.slug}`} className="font-bold text-navy hover:text-teal-600">
                    {a.title}
                  </Link>
                  <p className="text-navy/60">
                    {a.category.replace(/-/g, " ")} · {a.readMinutes} min read
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <ButtonLink href="/blog" variant="ghost">
                Browse all articles →
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-navy to-teal-700 p-8 text-white shadow-soft">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-teal-100">
              Professional journey
            </p>
            <h3 className="mt-3 font-heading text-2xl font-bold">Training, experience, direction</h3>
            <ol className="mt-6 space-y-4">
              {[
                ["Registered Clinical Officer", "Nephrology-focused kidney health practice in Kenya."],
                ["Kidney, pressure & sugar", "CKD, AKI, hypertension and diabetes explainers for daily care."],
                ["Education & research", "Pearls, cases and Africa-relevant scholarship."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 font-heading font-bold">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-heading font-bold">{t}</span>
                    <span className="block text-sm text-white/70">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <Link href="/about" className="font-bold text-white underline underline-offset-4 hover:text-teal-100">
                Read the full story →
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* CONSULT CTA */}
      <section className="pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 p-10 md:p-14 shadow-soft border border-gold/30">
            <div className="hero-grid absolute inset-0 opacity-20" aria-hidden />
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-[100px]" aria-hidden />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.22em] text-gold-200">
                  <span className="h-px w-6 bg-gold/70" aria-hidden /> One-to-one guidance
                </p>
                <h2 className="mt-3 max-w-xl font-heading text-3xl md:text-4xl font-bold tracking-tight text-white">
                  Book an educational consultation
                </h2>
                <p className="mt-4 max-w-xl text-white/70 leading-7">
                  Kidney health reviews, blood pressure and diabetes clarity, and teaching sessions — arranged
                  directly on WhatsApp or through the contact form.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  href="/consult"
                  className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-4 font-heading text-sm font-bold text-navy hover:bg-gold-200 transition-all whitespace-nowrap"
                >
                  Book a Consult
                </Link>
                <a
                  href="https://wa.me/254729396174?text=Hello%20ED%20Kimemia%2C%20I%27d%20like%20to%20make%20an%20enquiry."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-4 font-heading text-sm font-bold text-white hover:bg-white hover:text-navy transition-all whitespace-nowrap"
                >
                  WhatsApp 0729 396 174
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
