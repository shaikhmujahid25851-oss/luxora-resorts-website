import { Plus } from "lucide-react";
import { CtaBanner } from "@/components/Sections";
import { DemoNote, PageHero } from "@/components/ui";
import { faqGroups } from "@/data/content";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about reservations, rooms, check-in, dining, experiences and cancellations at LUXORA RESORTS. All policies are sample/demo policies.",
  path: "/faqs",
});

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQs" title="Good Questions, Gentle Answers." text="Find quick answers about planning and enjoying your stay." image={img.roomDeluxe} />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav aria-label="FAQ categories" className="lg:sticky lg:top-32">
              <p className="eyebrow mb-4">Categories</p>
              <ul className="flex flex-wrap gap-2 lg:block lg:space-y-2">
                {faqGroups.map((g) => (
                  <li key={g.category}>
                    <a
                      href={`#${slug(g.category)}`}
                      className="block border border-sand bg-white px-4 py-2.5 text-sm font-semibold text-forest transition-colors hover:border-gold hover:text-gold-deep lg:border-0 lg:border-l-2 lg:bg-transparent lg:px-4 lg:py-1.5"
                    >
                      {g.category}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="space-y-14 lg:col-span-9">
            <DemoNote>All policies and answers below are sample / demo policies until configured by a real property.</DemoNote>
            {faqGroups.map((g) => (
              <section key={g.category} id={slug(g.category)} className="scroll-mt-32" aria-labelledby={`${slug(g.category)}-h`}>
                <h2 id={`${slug(g.category)}-h`} className="text-4xl">
                  {g.category}
                </h2>
                <div className="mt-6 divide-y divide-sand border-y border-sand">
                  {g.items.map((item) => (
                    <details key={item.q} className="group">
                      <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-left font-serif text-2xl text-forest hover:text-gold-deep focus-visible:outline-2">
                        <span>{item.q}</span>
                        <Plus className="faq-icon h-5 w-5 shrink-0 text-gold-deep transition-transform duration-300" aria-hidden="true" />
                      </summary>
                      <p className="max-w-3xl pb-6 text-charcoal/85">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner title="Still Have a Question?" text="Send us a message and we will help — demo contact only." primary={{ label: "Contact Us", href: "/contact" }} secondary={{ label: "Send Booking Enquiry", href: "/booking" }} />
    </>
  );
}
