import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for edkimemia.co.ke — educational content, intellectual property, book orders and acceptable use.",
};

export default function TermsPage() {
  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        description="Last updated: December 2026. By using edkimemia.co.ke you agree to these terms."
        crumbs={[{ label: "Terms of Use" }]}
      />
      <Container className="pt-12 md:pt-14">
        <div className="prose-med max-w-3xl">
          <h2>Educational purpose</h2>
          <p>All content on edkimemia.co.ke is general educational information by ED Kimemia. It is not medical advice, diagnosis or treatment. Always consult your own clinician for personal health decisions. See the full medical disclaimer page.</p>
          <h2>Intellectual property</h2>
          <p>Articles, text, cover graphics and site design are original works of ED Kimemia unless credited otherwise. You may share links and quote short excerpts with attribution and a link back. Republishing full articles without written permission is not allowed.</p>
          <h2>Book orders</h2>
          <p>Softcopy KSh 499 is delivered digitally; hardcopy KSh 999 plus KSh 300 delivery within Kenya via M-Pesa STK push. Delivery timelines are communicated on WhatsApp 0729 396 174. Refunds for damaged or undelivered hardcopies are handled case by case on proof of payment.</p>
          <h2>Consultations</h2>
          <p>One-to-one sessions booked via this site are educational only. They do not create a doctor-patient relationship, and no prescriptions are issued. Emergencies should go to your nearest facility.</p>
          <h2>Acceptable use</h2>
          <p>Do not misuse contact forms, submit false information, attempt to disrupt the site, or scrape content at scale. Comments or messages containing abuse, spam or patient-identifiable data may be removed.</p>
          <h2>External links</h2>
          <p>Links to KDIGO, NKF, ISN, YouTube educators and social profiles (@edkimemia on X, YouTube and Instagram) are provided for learning. External content belongs to its owners.</p>
          <h2>Liability</h2>
          <p>The site is provided as-is. To the fullest extent allowed by Kenyan law, ED Kimemia is not liable for actions taken based on general educational content without professional advice.</p>
        </div>
      </Container>
    </div>
  );
}
