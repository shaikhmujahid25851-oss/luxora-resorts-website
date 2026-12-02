import { DemoNote, PageHero } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Sample terms and conditions for the LUXORA RESORTS demonstration website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" text="Please read these sample terms for using this demonstration website." image={img.archPool} />
      <section className="section">
        <div className="container-x max-w-3xl">
          <DemoNote>These are sample terms for a demonstration website. They do not form a binding agreement and must be replaced by a real property&apos;s own terms.</DemoNote>
          <div className="prose-lux mt-10">
            <h2>1. Demonstration website</h2>
            <p>
              {siteConfig.name} is a fictional brand. All rooms, rates, offers, facilities, policies, images and contact details are sample
              content for demonstration purposes.
            </p>
            <h2>2. No bookings or payments</h2>
            <p>
              Submitting an enquiry does not create a reservation. The website shows no live availability, issues no booking confirmations and
              takes no payment.
            </p>
            <h2>3. Sample policies</h2>
            <ul>
              <li>Check-in from {siteConfig.stay.checkInTime}; check-out by {siteConfig.stay.checkOutTime}.</li>
              <li>Cancellation, deposit and no-show terms would be published here by a real property.</li>
              <li>Offers would be subject to availability and stated conditions.</li>
            </ul>
            <h2>4. Intellectual property</h2>
            <p>The LUXORA wordmark and icon are original demo artwork. Photography is illustrative stock imagery from Pexels, used under its free licence.</p>
            <h2>5. Limitation</h2>
            <p>The demo is provided as is. No guarantees are given about accuracy, availability or fitness for any purpose.</p>
            <h2>6. Contact</h2>
            <p>Demo contact: {siteConfig.contact.email} (placeholder).</p>
          </div>
        </div>
      </section>
    </>
  );
}
