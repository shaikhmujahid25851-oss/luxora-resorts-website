import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { DemoNote, PageHero } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact LUXORA RESORTS (demo). Demo email, phone, WhatsApp and contact hours, plus a contact form. All contact details are fictional placeholders.",
  path: "/contact",
  image: "/images/resort-terrace.jpg",
});

export default function ContactPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We Would Love to Hear From You."
        text="Questions about rooms, dining, spa or celebrations? Send a message or reach us through the demo channels below."
        image={img.terrace}
      />
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <DemoNote className="mb-8">All contact information on this page is demo / placeholder information for a fictional property.</DemoNote>
            <h2 className="text-4xl">Get in touch</h2>
            <ul className="mt-8 space-y-7">
              <li className="flex gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="field-label !mb-1">Email (demo)</p>
                  <a href={`mailto:${contact.email}`} className="break-all hover:text-gold-deep">
                    {contact.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="field-label !mb-1">Phone (demo)</p>
                  <a href={`tel:${contact.phoneHref}`} className="hover:text-gold-deep">
                    {contact.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="field-label !mb-1">{contact.address.label}</p>
                  {contact.address.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                  <p className="text-xs text-charcoal/65">{contact.address.note}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="field-label !mb-1">Contact hours (sample)</p>
                  {contact.hours.map((h) => (
                    <p key={h.label}>
                      {h.label}: <span className="text-charcoal/80">{h.value}</span>
                    </p>
                  ))}
                </div>
              </li>
            </ul>
            <div className="mt-8">
              <WhatsAppButton subject="a general question" label="WhatsApp Enquiry" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-sand bg-white p-6 sm:p-10">
              <h2 className="mb-6 text-3xl">Send a message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28" aria-labelledby="map-title">
        <div className="container-x">
          <h2 id="map-title" className="sr-only">
            Map placeholder
          </h2>
          <div
            role="img"
            aria-label="Map placeholder — no real location is shown"
            className="relative flex h-72 items-center justify-center overflow-hidden border border-sand bg-sand/70 sm:h-96"
            style={{
              backgroundImage:
                "linear-gradient(rgba(24,59,53,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(24,59,53,.08) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          >
            <div className="max-w-md bg-ivory/95 p-6 text-center">
              <MapPin className="mx-auto h-8 w-8 text-gold-deep" aria-hidden="true" />
              <p className="mt-3 font-serif text-2xl text-forest">Map placeholder</p>
              <p className="mt-2 text-sm text-charcoal/80">
                LUXORA RESORTS is a fictional property, so no real address or map location is shown. Embed a map here once a real location is configured.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
