import type { Metadata } from "next";
import Image from "next/image";
import { Container, SectionHeading, Disclaimer, PageHero } from "@/components/ui";
import { readDb } from "@/lib/store";

export const metadata: Metadata = {
  title: "About",
  description: "Biography, academic background, clinical training, professional experience and research interests of ED Kimemia.",
};

export default async function AboutPage() {
  const db = await readDb();
  const bio = db.biography;

  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="About · Biography"
        title={bio.fullName}
        description={`${bio.tagline} ${bio.intro}`}
        crumbs={[{ label: "About" }]}
      />
      <Container className="pt-12 md:pt-14">

        <div className="mt-10 grid gap-8 lg:grid-cols-[380px_1fr]">
          <div>
            <div className="overflow-hidden rounded-3xl shadow-card ring-2 ring-gold/60">
              <Image
                src="/image.png"
                alt="Professional portrait of ED Kimemia"
                width={1254}
                height={1254}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <aside className="mt-5 h-fit rounded-3xl bg-navy p-8 text-white">
              <p className="font-heading text-sm font-bold uppercase tracking-widest text-gold-200">At a glance</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/80">
              <li><strong className="text-white">Role:</strong> Registered Clinical Officer specialising in nephrology</li>
              <li><strong className="text-white">Focus:</strong> Clinical nephrology & kidney health</li>
              <li><strong className="text-white">Also:</strong> Hypertension, diabetes, cardio-kidney health</li>
              <li><strong className="text-white">Work:</strong> Medical education & research communication</li>
              <li><strong className="text-white">Base:</strong> Kenya · Africa-relevant resources</li>
              <li><strong className="text-white">Site:</strong> edkimemia.co.ke</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {bio.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-bold hover:bg-white hover:text-navy"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </aside>
        </div>
          <div className="space-y-5">
            {bio.bioLong.map((p, i) => (
              <p key={i} className="text-[1.05rem] leading-8 text-navy/80">
                {p}
              </p>
            ))}
            <div className="mt-6">
              <Disclaimer />
            </div>
          </div>
        </div>

        <div className="mt-14">
          <SectionHeading eyebrow="Background" title="Academic background & clinical training" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {bio.training.map((t, i) => (
              <div key={i} className="rounded-3xl border border-navy/10 bg-white p-7 shadow-card">
                <p className="text-xs font-bold uppercase tracking-widest text-teal">{t.period}</p>
                <h3 className="mt-2 font-heading text-lg font-bold">{t.title}</h3>
                <p className="text-sm font-semibold text-navy/60">{t.institution}</p>
                <p className="mt-3 text-sm leading-6 text-navy/70">{t.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <SectionHeading eyebrow="Experience" title="Professional experience" />
          <div className="mt-8 grid gap-5">
            {bio.experience.map((e, i) => (
              <div key={i} className="rounded-3xl border border-navy/10 bg-white p-7 shadow-card">
                <p className="text-xs font-bold uppercase tracking-widest text-teal">{e.period}</p>
                <h3 className="mt-2 font-heading text-lg font-bold">{e.role} — {e.organisation}</h3>
                <p className="mt-2 text-sm leading-6 text-navy/70">{e.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
          <SectionHeading eyebrow="Scholarship" title="Research interests" />
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {bio.researchInterests.map((r) => (
              <li key={r} className="rounded-2xl bg-mist px-5 py-4 text-[15px] font-medium text-navy/80">
                • {r}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-navy/60">
            Registered Clinical Officer specialising in nephrology. Nothing here claims a specialist physician title — educational content only, not medical advice.
          </p>
        </div>
      </Container>
    </div>
  );
}
