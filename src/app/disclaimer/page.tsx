import type { Metadata } from "next";
import { Container, PageHero, Disclaimer } from "@/components/ui";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: "Medical disclaimer for edkimemia.co.ke — educational content only, not medical advice. When to seek urgent care.",
};

export default function DisclaimerPage() {
  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Legal · Safety"
        title="Medical Disclaimer"
        description="Education empowers your conversation with your clinician — it never replaces it."
        crumbs={[{ label: "Medical Disclaimer" }]}
      />
      <Container className="pt-12 md:pt-14">
        <div className="max-w-3xl">
          <Disclaimer />
          <div className="prose-med mt-8">
            <h2>Educational content only</h2>
            <p>Every article on edkimemia.co.ke by ED Kimemia is general health education, including kidney health, hypertension, diabetes and clinical reasoning topics. Nothing here diagnoses you, prescribes treatment, or replaces your doctor, nurse or pharmacist. Never start, stop or change medication based on an article alone.</p>
            <h2>No doctor-patient relationship</h2>
            <p>Reading articles, buying books, or booking an educational consultation does not create a doctor-patient relationship. Consultations are learning sessions that help you understand your labs and prepare questions for your own care team.</p>
            <h2>When to seek urgent care</h2>
            <p>Seek prompt in-person care for: no urine or sharply reduced urine, swollen face or legs with breathlessness, chest pain, confusion, persistent vomiting, severe headache in pregnancy, or any sudden worsening in someone with known kidney disease, hypertension or diabetes. In Kenya, go to your nearest casualty or call emergency services.</p>
            <h2>Accuracy and references</h2>
            <p>Content is prepared with reference to KDIGO guidance, major hypertension and diabetes standards, and standard medical texts, and is reviewed for clarity. Medicine evolves — guidelines change, and individual care must be personalised. Report any concern via the contact page.</p>
            <h2>Privacy</h2>
            <p>Teaching cases on this site are fictionalised composites for learning. No real patient information is ever published. Do not send identifiable patient records via the contact form.</p>
          </div>
        </div>
      </Container>
    </div>
  );
}
