import { CtaBanner } from "@/components/Sections";
import { ButtonLink, DemoBadge, DemoNote, PageHero, Photo, SectionHeading } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { diningVenues } from "@/data/content";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Dining",
  description:
    "Explore sample dining at LUXORA RESORTS: signature dining, garden breakfast, fine dining evenings and a golden-hour lounge. All menus are demo examples.",
  path: "/dining",
  image: "/images/dining-tokyo.jpg",
});

const foodGallery = [img.diningSeafood, img.diningRisotto, img.diningPlate, img.diningTable, img.breakfastCoffee, img.loungeCocktail];

export default function DiningPage() {
  return (
    <>
      <PageHero
        eyebrow="Dining"
        title="Exceptional Flavours. Beautiful Moments."
        text="Seasonal cooking, thoughtful pairings and beautiful settings from the first coffee to the last candle."
        image={img.diningTable}
      />

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Dining philosophy" title="Simple Ingredients, Generous Tables." />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-charcoal/85 lg:col-span-7">
            <p>
              Our approach to dining is about warmth and care: ingredients treated with respect, flavours that are clear and honest, and
              tables arranged for conversation.
            </p>
            <p>Every setting — garden, terrace, restaurant or lounge — is designed to help you slow down and enjoy the moment.</p>
            <DemoNote>Venues, hours and menu items below are demo examples for a fictional property. No real menus, chef awards or restaurant certifications are implied.</DemoNote>
          </div>
        </div>
      </section>

      {diningVenues.map((v, i) => (
        <section key={v.id} id={v.id} className={`section scroll-mt-28 ${i % 2 === 0 ? "bg-sand/55" : ""}`} aria-labelledby={`${v.id}-title`}>
          <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
            <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <Photo image={v.image} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] lg:aspect-[5/4]" />
            </div>
            <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <p className="eyebrow mb-4">{v.eyebrow}</p>
              <h2 id={`${v.id}-title`} className="h-section">
                {v.title}
              </h2>
              <span aria-hidden="true" className="mt-6 block h-px w-16 bg-gold" />
              <p className="mt-6 text-lg leading-relaxed text-charcoal/85">{v.description}</p>
              <ul className="mt-5 space-y-1 text-sm text-charcoal/80">
                {v.details.map((d) => (
                  <li key={d}>— {d}</li>
                ))}
              </ul>
              <div className="mt-7 border border-sand bg-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl">Sample menu highlights</h3>
                  <DemoBadge>Demo menu</DemoBadge>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-charcoal/85">
                  {v.sample.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section" aria-labelledby="food-gallery">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Food gallery" title={<span id="food-gallery">A Taste of the Table</span>} text="Illustrative photography of dishes, drinks and settings." />
          <ul className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
            {foodGallery.map((g) => (
              <li key={g.src}>
                <Photo image={g} sizes="(min-width: 1024px) 33vw, 50vw" className="aspect-square" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-forest py-16 text-center text-ivory">
        <div className="container-x">
          <h2 className="h-section text-ivory">Dining Enquiry</h2>
          <p className="mx-auto mt-4 max-w-xl text-ivory/85">Share your occasion, date and dietary preferences. This is a demo enquiry — no table is reserved.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="/booking?topic=Dining%20enquiry#enquiry" variant="gold">
              Send Dining Enquiry
            </ButtonLink>
            <WhatsAppButton variant="light" subject="dining" />
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
