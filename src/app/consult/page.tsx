import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, ButtonLink, Disclaimer, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Consult",
  description:
    "Book a one-to-one educational consultation with ED Kimemia — kidney health, hypertension, diabetes and chronic disease guidance. Educational only, not a substitute for clinical care.",
};

const WA = (text: string) => `https://wa.me/254729396174?text=${encodeURIComponent(text)}`;

export default function ConsultPage() {
  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Consult · One-to-one"
        title="Book a consultation"
        description="One-to-one educational consultations on kidney health, blood pressure, diabetes and chronic disease understanding — for learners, patients seeking clarity, and families supporting a loved one."
        crumbs={[{ label: "Consult" }]}
      />
      <Container className="pt-12 md:pt-14">

        <div className="flex flex-col gap-5 rounded-3xl border border-gold/40 bg-white p-6 shadow-card sm:flex-row sm:items-center">
          <Image
            src="/image.png"
            alt="Portrait of ED Kimemia, your consultation educator"
            width={1254}
            height={1254}
            className="h-20 w-20 shrink-0 rounded-2xl object-cover object-top ring-2 ring-gold/60"
          />
          <div>
            <p className="font-heading font-bold text-navy">Your educator — ED Kimemia</p>
            <p className="mt-1 text-sm leading-6 text-navy/65">
              Healthcare professional and nephrology educator. Sessions are one-to-one, unhurried and in plain
              language — <Link href="/about" className="font-bold text-teal underline">read the full biography</Link>.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["01", "Kidney health reviews", "Understanding your kidney labs, CKD stage, and what questions to ask your own doctor."],
            ["02", "Pressure & sugar clarity", "Making sense of hypertension, diabetes and their link to kidney and heart health."],
            ["03", "Learning & speaking", "Teaching sessions, case walkthroughs and health talks for groups and institutions."],
          ].map(([icon, t, d]) => (
            <div key={t} className="rounded-3xl border border-navy/10 bg-white p-7 shadow-card">
              <span className="inline-flex h-11 min-w-[2.75rem] items-center justify-center rounded-2xl bg-navy px-3 font-heading text-sm font-bold tracking-wider text-gold-200 ring-1 ring-gold/50">{icon}</span>
              <h2 className="mt-3 font-heading text-xl font-bold">{t}</h2>
              <p className="mt-2 text-[15px] leading-7 text-navy/70">{d}</p>
            </div>
          ))}
        </div>

        <section className="mt-10 rounded-[2rem] bg-navy-900 p-8 md:p-12 text-white border border-gold/30">
          <SectionHeading eyebrow="How to book" title="Two quick steps" description="Consultations are arranged directly — no payment is taken on this page." />
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            <li className="rounded-2xl bg-white/10 p-6">
              <p className="font-heading text-lg font-bold"><span className="text-gold-200">1.</span> Message on WhatsApp</p>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Send your name, what you'd like to discuss, and your preferred days/times to{" "}
                <strong className="text-white">0729 396 174</strong>.
              </p>
              <a
                href={WA("Hello ED Kimemia, I'd like to book a consultation. My name is ___, I'd like to discuss ___, and I'm available ___.")}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block rounded-full bg-[#25D366] px-6 py-3 font-heading text-sm font-bold text-white hover:brightness-110"
              >
                WhatsApp 0729 396 174
              </a>
            </li>
            <li className="rounded-2xl bg-white/10 p-6">
              <p className="font-heading text-lg font-bold"><span className="text-gold-200">2.</span> Or send an enquiry</p>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Prefer email-style? Use the contact form with topic “Consultation” and you'll receive a reply within
                3–5 working days.
              </p>
              <div className="mt-4">
                <ButtonLink href="/contact">Go to contact form</ButtonLink>
              </div>
            </li>
          </ol>
        </section>

        <div className="mt-10">
          <Disclaimer />
          <p className="mt-4 text-sm leading-6 text-navy/60">
            Consultations here are <strong>educational</strong> — they help you understand your health and your
            questions. They are not a substitute for diagnosis or treatment: keep your own clinician for personal
            medical decisions, prescriptions and emergencies.
          </p>
        </div>
      </Container>
    </div>
  );
}
