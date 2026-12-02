import { CtaBanner, FeatureSplit } from "@/components/Sections";
import { ButtonLink, DemoNote, PageHero, Photo, SectionHeading, TextLink } from "@/components/ui";
import { values } from "@/data/content";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Story",
  description:
    "Discover the philosophy, values, design and guest experience behind LUXORA RESORTS, a fictional luxury resort created as a premium website demonstration.",
  path: "/about",
  image: "/images/resort-aerial.jpg",
});

const guestMoments = [
  { title: "Arrival", text: "A cool towel, a quiet welcome and a calm path to your room — no queues, no fuss." },
  { title: "Settling in", text: "Rooms prepared with care, curtains drawn back to the view, and everything within reach." },
  { title: "Slow days", text: "Pool mornings, garden walks, spa afternoons and long dinners at an easy pace." },
  { title: "Farewell", text: "A gentle departure and a small gesture to carry the feeling home." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Where Luxury Meets Serenity."
        text="LUXORA RESORTS was imagined as a place where thoughtful design, natural beauty and warm hospitality quietly come together."
        image={img.aerial}
      />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="The resort" title="A Sanctuary Designed for Stillness" />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-charcoal/85 lg:col-span-7">
            <p>
              Set among gardens, palms and open water views, LUXORA brings together rooms, suites and private villas, a signature restaurant, an
              unhurried spa and a pool made for long afternoons.
            </p>
            <p>
              Our aim is to offer a premium hospitality experience that combines exceptional comfort, beautiful surroundings and thoughtful service
              — so every stay feels personal and every day feels unhurried.
            </p>
            <DemoNote>
              LUXORA RESORTS is a fictional brand. The story, history and details on this page are sample content created for a website demonstration. No awards, certifications or press coverage are claimed.
            </DemoNote>
          </div>
        </div>
      </section>

      <FeatureSplit
        tone="sand"
        eyebrow="Our philosophy"
        title="Hospitality is the Art of Paying Attention."
        paragraphs={[
          "We believe the most memorable luxury is felt, not announced. It is the quiet of a well-designed room, the right word at the right moment, and a team that notices what you need before you ask.",
          "Every decision — from linens to lighting to the pace of service — is made with one question in mind: will this help our guests feel at ease?",
        ]}
        image={img.poolTrees}
        reverse
      />

      <section className="section" aria-labelledby="values-title">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Hospitality values" title={<span id="values-title">What Guides Us</span>} />
          <ul className="mt-14 grid gap-px border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <li key={v.title} className="bg-ivory p-8">
                <span className="font-serif text-4xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-2xl">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeatureSplit
        tone="dark"
        eyebrow="Architecture & design"
        title="Light, Space and Natural Materials."
        paragraphs={[
          "The resort's architecture favours clean white lines, deep terraces and generous openings that invite the landscape inside. Interiors are layered in warm neutrals, natural textures and soft, indirect light.",
          "Gardens and water features are woven through the plan, so every pathway offers a moment of calm and a new view.",
        ]}
        list={["Open-air terraces", "Natural stone and timber textures", "Layered, low-glare lighting", "Gardens designed for shade and scent"]}
        image={img.archWhite}
        secondImage={img.archPool}
      />

      <section className="section" aria-labelledby="guest-title">
        <div className="container-x">
          <SectionHeading eyebrow="Guest experience" title={<span id="guest-title">From Arrival to Farewell</span>} text="A sample of how we imagine each stay unfolding." />
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {guestMoments.map((m, i) => (
              <li key={m.title} className="border-t border-gold pt-6">
                <p className="eyebrow">Step {i + 1}</p>
                <h3 className="mt-2 text-2xl">{m.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-sand/55" aria-labelledby="about-gallery">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Gallery" title={<span id="about-gallery">Spaces We Love</span>} />
            <TextLink href="/gallery">View full gallery</TextLink>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-3 lg:gap-4">
            {[img.terrace, img.roomDeluxe, img.naturePath].map((g) => (
              <li key={g.src}>
                <Photo image={g} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/5]" />
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ButtonLink href="/rooms" variant="forest" arrow>
              Explore the rooms
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBanner title="Come and Experience Luxora." />
    </>
  );
}
