import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for edkimemia.co.ke — what data is collected, how it is used, cookies, analytics and contact details.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pb-16 md:pb-20">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated: December 2026. This policy explains what information edkimemia.co.ke collects and how it is used."
        crumbs={[{ label: "Privacy Policy" }]}
      />
      <Container className="pt-12 md:pt-14">
        <div className="prose-med max-w-3xl">
          <h2>Who we are</h2>
          <p>edkimemia.co.ke is the personal educational website of ED Kimemia, based in Nairobi, Kenya. Contact: via the contact page or WhatsApp 0729 396 174. Follow: X @edkimemia, LinkedIn /in/edkimemia, YouTube @edkimemia, Instagram @edkimemia.</p>
          <h2>What we collect</h2>
          <p>Contact enquiries: when you use the contact form or WhatsApp links, you share your name, contact details and message contents so enquiries can be answered. Book orders: when you order a book with M-Pesa, your phone number and order details are processed to complete payment and delivery. Technical data: basic, anonymised server logs and optional privacy-friendly analytics (pages visited, device type) used to improve the site.</p>
          <h2>Cookies and advertising</h2>
          <p>This site may use cookies for core functionality and, if approved, Google AdSense for advertising. Google may use cookies to serve personalised ads. You can control cookies in your browser settings and opt out of personalised advertising at Google Ad Settings. No patient health information is ever collected or published on this site.</p>
          <h2>How information is used</h2>
          <p>Information is used only to respond to enquiries, fulfil book orders, improve educational content, and comply with legal obligations. It is never sold. M-Pesa payments are processed by Safaricom; this site never sees your M-Pesa PIN.</p>
          <h2>Data retention and your rights</h2>
          <p>Enquiry messages are kept only as long as needed to respond. You may request access, correction or deletion of your personal information at any time via the contact page. Kenyan Data Protection Act principles apply.</p>
          <h2>Children</h2>
          <p>Content is general education for adults and learners. The site does not knowingly collect data from children under 13.</p>
          <h2>Changes</h2>
          <p>This policy may be updated as the site grows. Material changes will be reflected in the last-updated date above.</p>
        </div>
      </Container>
    </div>
  );
}
