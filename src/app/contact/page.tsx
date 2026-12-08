import type { Metadata } from "next";
import Image from "next/image";
import { Container, SectionHeading, PageHero } from "@/components/ui";
import ContactForm from "./form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Professional enquiries, teaching collaborations and speaking invitations for ED Kimemia.",
};

export default function ContactPage() {
  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Contact"
        title="Professional enquiries"
        description="For collaborations, medical education, research and speaking invitations. Clinical questions about personal health cannot be answered here — please see your own clinician."
        crumbs={[{ label: "Contact" }]}
      />
      <Container className="pt-12 md:pt-14">

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="rounded-3xl border border-navy/10 bg-white p-8 shadow-card">
            <ContactForm />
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
            </div>
            <div className="rounded-3xl bg-navy p-8 text-white">
              <SectionHeading eyebrow="Direct" title="What to include" />
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-white/80">
                <li>• Who you are and your organisation</li>
                <li>• Nature of the enquiry (teaching, research, speaking)</li>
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
