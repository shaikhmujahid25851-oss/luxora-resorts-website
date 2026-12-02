import { RoomsExplorer } from "@/components/RoomsExplorer";
import { CtaBanner } from "@/components/Sections";
import { DemoNote, PageHero } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Rooms & Suites",
  description:
    "Browse the LUXORA RESORTS demo collection: Deluxe, Premium and Garden View Rooms, a Luxury Suite, Garden Villa and Presidential Suite. Filter by category, capacity and price. All prices are fictional.",
  path: "/rooms",
  image: "/images/room-suite.jpg",
});

export default function RoomsPage() {
  return (
    <>
      <PageHero
        eyebrow="Rooms & suites"
        title="Rooms Made for Rest."
        text="Six distinctive ways to stay — from calm, light-filled rooms to a private villa and our signature residence."
        image={img.roomSuite}
      />
      <section className="section">
        <div className="container-x">
          <DemoNote className="mb-10 max-w-4xl">
            {siteConfig.notices.prices} Sizes, capacities and amenities are sample information; these rooms are not real, bookable properties.
          </DemoNote>
          <RoomsExplorer />
        </div>
      </section>
      <CtaBanner title="Not Sure Which Room Suits You?" text="Send an enquiry with your dates and preferences and our team will suggest the best fit. Demo enquiry — no payment taken." primary={{ label: "Send Booking Enquiry", href: "/booking" }} secondary={{ label: "Contact Us", href: "/contact" }} image={img.terrace} />
    </>
  );
}
