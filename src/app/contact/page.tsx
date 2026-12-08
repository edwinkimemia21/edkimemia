import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SectionHeading, PageHero } from "@/components/ui";
import ContactForm from "./form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Professional enquiries, teaching collaborations and speaking invitations for ED Kimemia. Email consult@edkimemia.co.ke or WhatsApp 0729 396 174.",
};

export default function ContactPage() {
  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Contact"
        title="Professional enquiries"
        description="For consultations, collaborations, medical education and speaking invitations. Clinical questions about personal health cannot be answered here — please see your own clinician."
        crumbs={[{ label: "Contact" }]}
      />
      <Container className="pt-12 md:pt-14">

        {/* Direct channels */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <a
            href="mailto:consult@edkimemia.co.ke?subject=Consultation%20enquiry"
            className="card-hover rounded-3xl border border-navy/10 bg-white p-6 shadow-card block"
          >
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-teal">Email — consults</p>
            <p className="mt-2 font-heading text-lg font-bold break-all">consult@edkimemia.co.ke</p>
            <p className="mt-1 text-sm text-navy/60">Consultation requests and follow-ups. Replies in 3–5 working days.</p>
            <span className="mt-3 inline-block text-sm font-bold text-teal">Write email →</span>
          </a>
          <a
            href="https://wa.me/254729396174?text=Hello%20ED%20Kimemia%2C%20I%27d%20like%20to%20make%20an%20enquiry."
            target="_blank"
            rel="noreferrer"
            className="card-hover rounded-3xl bg-[#25D366] p-6 shadow-card block text-white"
          >
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-white/80">WhatsApp — fastest</p>
            <p className="mt-2 font-heading text-lg font-bold">0729 396 174</p>
            <p className="mt-1 text-sm text-white/85">Quick questions and booking. Tap to start a chat.</p>
            <span className="mt-3 inline-block rounded-full bg-white px-5 py-2 text-xs font-bold text-navy">Chat now →</span>
          </a>
          <Link href="/consult" className="card-hover rounded-3xl border border-gold/40 bg-navy p-6 shadow-card block text-white">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold-200">Consultations</p>
            <p className="mt-2 font-heading text-lg font-bold">Book a one-to-one session</p>
            <p className="mt-1 text-sm text-white/70">Kidney, pressure and sugar clarity — see how sessions work.</p>
            <span className="mt-3 inline-block text-sm font-bold text-gold-200">How booking works →</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
            <SectionHeading eyebrow="Send a message" title="Contact form" description="Choose the right topic so your message reaches the right place. For consults, email consult@edkimemia.co.ke directly or pick “Consultation” below." />
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
          <aside className="space-y-5">
            <div className="overflow-hidden rounded-3xl shadow-card ring-2 ring-gold/60">
              <Image
                src="/image.png"
                alt="Professional portrait of ED Kimemia"
                width={1254}
                height={1254}
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <a
                href="https://wa.me/254729396174?text=Hello%20ED%20Kimemia%2C%20I%27d%20like%20to%20make%20an%20enquiry."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] px-6 py-4 font-heading text-sm font-bold text-white hover:brightness-110"
              >
                WhatsApp 0729 396 174 — fastest response
              </a>
              <a
                href="mailto:consult@edkimemia.co.ke"
                className="flex items-center justify-center gap-2 bg-navy px-6 py-4 font-heading text-sm font-bold text-white hover:bg-navy-700 break-all"
              >
                consult@edkimemia.co.ke
              </a>
            </div>
            <div className="rounded-3xl bg-navy p-8 text-white">
              <SectionHeading dark eyebrow="Direct" title="What to include" />
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-white/80">
                <li>• Who you are and your organisation</li>
                <li>• Nature of the enquiry (consultation, teaching, speaking)</li>
                <li>• Proposed dates and format</li>
                <li>• How best to reach you</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-navy/10 bg-white p-8">
              <p className="font-heading font-bold">Response time</p>
              <p className="mt-2 text-sm leading-6 text-navy/70">
                Enquiries are reviewed personally. Please allow 3–5 working days for a reply.
              </p>
              <p className="mt-4 font-heading font-bold">Elsewhere</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  ["X @edkimemia", "https://x.com/edkimemia"],
                  ["LinkedIn", "https://www.linkedin.com/in/edkimemia"],
                  ["YouTube @edkimemia", "https://www.youtube.com/@edkimemia"],
                  ["Instagram @edkimemia", "https://www.instagram.com/edkimemia"],
                ].map(([l, h]) => (
                  <a key={l} href={h} target="_blank" rel="noreferrer" className="rounded-full bg-mist border border-navy/10 px-4 py-2 text-xs font-bold hover:border-teal">
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
