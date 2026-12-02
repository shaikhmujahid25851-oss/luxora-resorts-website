import { CtaBanner, OfferCard } from "@/components/Sections";
import { DemoNote, PageHero } from "@/components/ui";
import { formatPrice, siteConfig } from "@/config/site";
import { offers } from "@/data/content";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Offers & Packages",
  description:
    "Sample LUXORA RESORTS offers: Weekend Escape, Romantic Retreat, Family Getaway and Extended Stay. All offers and prices are fictional demo content.",
  path: "/offers",
  image: "/images/pool-trees.jpg",
});

export default function OffersPage() {
  return (
    <>
      <PageHero
        eyebrow="Offers"
        title="Seasonal Escapes."
        text="Sample packages that illustrate how special offers would be presented for a real property."
        image={img.celebrationCandles}
      />
      <section className="section">
        <div className="container-x">
          <DemoNote className="mb-10 max-w-4xl">
            Every offer, inclusion and price below is fictional demo content. There is no live availability, and offers cannot be booked. {siteConfig.notices.prices}
          </DemoNote>
          <ul className="grid gap-8 md:grid-cols-2">
            {offers.map((o) => (
              <li key={o.slug}>
                <OfferCard offer={o} formatPrice={formatPrice} detailed />
              </li>
            ))}
          </ul>
          <p className="mt-10 text-xs text-charcoal/65">
            Sample terms: offers are shown for illustration, subject to availability, and cannot be combined (sample policy).
          </p>
        </div>
      </section>
      <CtaBanner title="Found an Offer You Like?" text="Send an enquiry mentioning the package and our team (in a live version) would confirm what is possible." whatsappSubject="a seasonal offer" />
    </>
  );
}
