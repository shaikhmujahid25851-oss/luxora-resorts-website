import { DemoNote, PageHero } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Sample privacy policy for the LUXORA RESORTS demonstration website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" text="How this demonstration website treats the information you enter." image={img.poolPalms} />
      <section className="section">
        <div className="container-x max-w-3xl">
          <DemoNote>This is a sample privacy policy for a demonstration website. A real property must replace it with a policy reviewed for its jurisdiction and actual data practices.</DemoNote>
          <div className="prose-lux mt-10">
            <p>Last updated: sample document.</p>
            <h2>1. Overview</h2>
            <p>
              {siteConfig.name} is a fictional brand used to demonstrate a hospitality website. This policy describes how the demo handles the
              details you enter into its forms.
            </p>
            <h2>2. Information you provide</h2>
            <p>
              The booking enquiry and contact forms ask for your name, email address, phone number, travel preferences and optional message. In
              this demonstration, details are validated and acknowledged but are <strong>not stored, emailed or shared</strong>.
            </p>
            <h2>3. Payment information</h2>
            <p>This website never requests, processes or stores payment information. Please do not enter card details anywhere on the site.</p>
            <h2>4. If configured for a real property</h2>
            <ul>
              <li>Details would be used only to respond to enquiries and manage reservations.</li>
              <li>Retention periods, processors and your rights (access, correction, deletion) would be stated here.</li>
              <li>Analytics or marketing cookies would require appropriate consent.</li>
            </ul>
            <h2>5. Third-party services</h2>
            <p>If WhatsApp is enabled, messages are handled by WhatsApp under its own terms and privacy policy. Fonts are served through Next.js font optimisation.</p>
            <h2>6. Contact</h2>
            <p>
              Demo contact: {siteConfig.contact.email}. This is a placeholder address.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
