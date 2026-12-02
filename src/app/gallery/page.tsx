import { GalleryGrid } from "@/components/GalleryGrid";
import { CtaBanner } from "@/components/Sections";
import { PageHero } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "Browse the LUXORA RESORTS gallery: rooms, architecture, dining, pool, spa and nature. Illustrative photography for a fictional resort.",
  path: "/gallery",
  image: "/images/pool-couple.jpg",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A Glimpse of Luxora."
        text="Rooms, architecture, dining, pool, spa and nature — filter by category and open any image to view it larger."
        image={img.poolCouple}
      />
      <section className="section">
        <div className="container-x">
          <GalleryGrid />
          <p className="mx-auto mt-12 max-w-2xl text-center text-xs leading-relaxed text-charcoal/65">{siteConfig.notices.photography}</p>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
