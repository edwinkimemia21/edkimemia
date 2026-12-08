import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, ButtonLink, Disclaimer, PageHero } from "@/components/ui";
import { TopicIcon } from "@/components/cards";

export const metadata: Metadata = {
  title: "Consult",
  description:
    "Book a one-to-one educational consultation with ED Kimemia — kidney health, hypertension, diabetes and chronic disease guidance. Email consult@edkimemia.co.ke or WhatsApp 0729 396 174. Educational only, not a substitute for clinical care.",
};

const WA = (text: string) => `https://wa.me/254729396174?text=${encodeURIComponent(text)}`;
const CONSULT_EMAIL = "consult@edkimemia.co.ke";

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

        {/* Contact channels */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <a
            href={WA("Hello ED Kimemia, I'd like to book a consultation. My name is ___, I'd like to discuss ___, and I'm available ___.")}
            target="_blank"
            rel="noreferrer"
            className="card-hover rounded-3xl border border-navy/10 bg-white p-7 shadow-card block"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-white">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>
            </span>
            <h2 className="mt-3 font-heading text-lg font-bold">WhatsApp — fastest</h2>
            <p className="mt-2 text-sm leading-6 text-navy/70">0729 396 174. Send your name, topic and preferred days/times.</p>
            <span className="mt-3 inline-block text-sm font-bold text-teal">Chat now →</span>
          </a>
          <a
            href={`mailto:${CONSULT_EMAIL}?subject=${encodeURIComponent("Consultation request")}&body=${encodeURIComponent("Hello ED Kimemia,\n\nMy name is ___\nI'd like to discuss ___\nI'm available ___\n\nThank you.")}`}
            className="card-hover rounded-3xl border border-navy/10 bg-white p-7 shadow-card block"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold-200 ring-1 ring-gold/50">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            </span>
            <h2 className="mt-3 font-heading text-lg font-bold">Email — detailed</h2>
            <p className="mt-2 text-sm leading-6 text-navy/70 break-all">{CONSULT_EMAIL}. Best for longer histories and attachments.</p>
            <span className="mt-3 inline-block text-sm font-bold text-teal">Write email →</span>
          </a>
          <Link href="/contact" className="card-hover rounded-3xl border border-navy/10 bg-white p-7 shadow-card block">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal text-white">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" /></svg>
            </span>
            <h2 className="mt-3 font-heading text-lg font-bold">Contact form</h2>
            <p className="mt-2 text-sm leading-6 text-navy/70">Prefer a structured form? Choose topic “Consultation”. Replies in 3–5 working days.</p>
            <span className="mt-3 inline-block text-sm font-bold text-teal">Open form →</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            ["kidney", "Kidney health reviews", "Understanding your kidney labs, CKD stage, and what questions to ask your own doctor."],
            ["heart", "Pressure & sugar clarity", "Making sense of hypertension, diabetes and their link to kidney and heart health."],
            ["book", "Learning & speaking", "Teaching sessions, case walkthroughs and health talks for groups and institutions."],
          ].map(([icon, t, d]) => (
            <div key={t} className="rounded-3xl border border-navy/10 bg-white p-7 shadow-card">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold-200 ring-1 ring-gold/50"><TopicIcon name={icon} /></span>
              <h2 className="mt-3 font-heading text-xl font-bold">{t}</h2>
              <p className="mt-2 text-[15px] leading-7 text-navy/70">{d}</p>
            </div>
          ))}
        </div>

        {/* What to expect */}
        <section className="mt-10 rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
          <SectionHeading eyebrow="What to expect" title="How a session works" description="Unhurried, plain-language and practical — you leave with written next steps for your own clinician." />
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              ["1", "You reach out", "WhatsApp, email or form with your topic and availability."],
              ["2", "We schedule", "A time is agreed plus what to prepare (labs, medicines list)."],
              ["3", "We talk it through", "Your questions answered in plain language, no rushing."],
              ["4", "You get next steps", "A clear summary of questions and checks for your clinician."],
            ].map(([n, t, d]) => (
              <li key={t} className="rounded-2xl bg-mist p-5">
                <span className="font-heading text-2xl font-bold text-teal">{n}</span>
                <p className="mt-2 font-heading font-bold text-navy">{t}</p>
                <p className="mt-1 text-sm leading-6 text-navy/65">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10 rounded-[2rem] bg-navy-900 p-8 md:p-12 text-white border border-gold/30">
          <SectionHeading dark eyebrow="How to book" title="Three quick options" description="Consultations are arranged directly — no payment is taken on this page." />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <a
              href={WA("Hello ED Kimemia, I'd like to book a consultation. My name is ___, I'd like to discuss ___, and I'm available ___.")}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-[#25D366] p-6 text-white hover:brightness-110"
            >
              <p className="font-heading text-lg font-bold">WhatsApp</p>
              <p className="mt-2 text-sm leading-6 text-white/85">Message 0729 396 174 with your name, topic and availability.</p>
              <span className="mt-4 inline-block rounded-full bg-white px-6 py-2.5 font-heading text-sm font-bold text-navy">Chat now</span>
            </a>
            <a href={`mailto:${CONSULT_EMAIL}?subject=${encodeURIComponent("Consultation request")}`} className="rounded-2xl bg-white/10 p-6 hover:bg-white/15">
              <p className="font-heading text-lg font-bold"><span className="text-gold-200">Email</span> {CONSULT_EMAIL}</p>
              <p className="mt-2 text-sm leading-6 text-white/75 break-all">
                Write to {CONSULT_EMAIL} — include your topic, background and preferred times.
              </p>
              <span className="mt-4 inline-block rounded-full border border-white/25 px-6 py-2.5 font-heading text-sm font-bold text-white">Write email</span>
            </a>
            <div className="rounded-2xl bg-white/10 p-6">
              <p className="font-heading text-lg font-bold">Contact form</p>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Prefer email-style? Use the contact form with topic “Consultation” — reply within 3–5 working days.
              </p>
              <div className="mt-4">
                <ButtonLink href="/contact">Go to contact form</ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-10">
          <SectionHeading eyebrow="FAQs" title="Common questions" />
          <div className="mt-6 grid gap-4">
            {[
              ["Is this medical advice or treatment?", "No. Sessions are educational — they help you understand your labs, conditions and options so you can ask better questions. Your own clinician remains responsible for diagnosis, prescriptions and emergencies."],
              ["What should I prepare?", "Your recent labs (eGFR, uACR, blood pressure readings), full medication list including over-the-counter and herbal products, and your top 3 questions. Email them ahead via consult@edkimemia.co.ke if you can."],
              ["How much does it cost and how do I pay?", "Fees depend on session length and format and are confirmed when booking — no payment is taken on this page. Arrangements are made directly on WhatsApp or email."],
              ["Do you see emergencies?", "No. For breathlessness, chest pain, confusion, very low urine, severe headache in pregnancy or sudden worsening — go to your nearest casualty immediately."],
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
            Consultations here are <strong>educational</strong> — they help you understand your health and your
            questions. They are not a substitute for diagnosis or treatment: keep your own clinician for personal
            medical decisions, prescriptions and emergencies.
          </p>
        </div>
      </Container>
    </div>
  );
}
