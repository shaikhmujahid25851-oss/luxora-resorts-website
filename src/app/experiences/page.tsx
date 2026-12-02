import { CtaBanner, FeatureSplit } from "@/components/Sections";
import { ButtonLink, DemoNote, PageHero } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { experiences, extraExperiences } from "@/data/content";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resort Experiences",
  description:
    "Explore sample LUXORA RESORTS experiences: infinity pool, nature walks, private celebrations, fitness, outdoor and family activities, and romantic moments. Demo content.",
  path: "/experiences",
  image: "/images/pool-trees.jpg",
});

const all = [...experiences, ...extraExperiences];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Moments Worth Travelling For."
        text="From still waters to forest trails and candlelit evenings, discover a gentle rhythm of experiences designed around you."
        image={img.poolTrees}
      />
      <section className="pt-12">
        <div className="container-x">
          <DemoNote className="max-w-4xl">All facilities, timings and activities on this page are sample / demo content for a fictional property.</DemoNote>
        </div>
      </section>
      {all.map((e, i) => (
        <FeatureSplit
          key={e.id}
          id={e.id}
          tone={i % 2 === 1 ? "sand" : "light"}
          reverse={i % 2 === 1}
          eyebrow={`Experience ${String(i + 1).padStart(2, "0")}`}
          title={e.title}
          paragraphs={[e.description]}
          list={e.details}
          image={e.image}
        >
          <ButtonLink href={`/booking?topic=${encodeURIComponent(e.title)}#enquiry`} variant="forest">
            {e.cta}
          </ButtonLink>
          <WhatsAppButton variant="outline" subject={e.title} label="WhatsApp" />
        </FeatureSplit>
      ))}
      <CtaBanner title="Shape Your Perfect Stay." text="Tell us what you would love to experience and we will help plan the details. Demo enquiry only." whatsappSubject="resort experiences" image={img.celebrationGarden} />
    </>
  );
}
