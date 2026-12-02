import Image from "next/image";
import Link from "next/link";
import { BookingSearchPanel } from "@/components/BookingSearchPanel";
import { RoomCard } from "@/components/RoomCard";
import { CtaBanner, ExperienceCard, FeatureSplit, OfferCard } from "@/components/Sections";
import { ButtonLink, DemoNote, Photo, SectionHeading, TextLink } from "@/components/ui";
import { formatPrice, siteConfig } from "@/config/site";
import { experiences, offers, testimonials } from "@/data/content";
import { img } from "@/data/images";
import { featuredRoomSlugs, rooms } from "@/data/rooms";
import { hotelJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Luxury Resort Demo — Where Luxury Meets Serenity",
  description:
    "LUXORA RESORTS — a demonstration luxury resort website featuring refined rooms and villas, fine dining, spa and wellness, and a seamless booking enquiry experience.",
  path: "/",
});

const galleryPreview = [
  { image: img.roomSuite, label: "Rooms", className: "col-span-2 row-span-2" },
  { image: img.archWhite, label: "Interiors & Architecture", className: "" },
  { image: img.poolCouple, label: "Pool", className: "" },
  { image: img.diningSeafood, label: "Dining", className: "" },
  { image: img.spaCandles, label: "Spa", className: "" },
  { image: img.natureForest, label: "Landscapes", className: "col-span-2" },
];

export default function HomePage() {
  const featured = featuredRoomSlugs.map((s) => rooms.find((r) => r.slug === s)!);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd()) }} />

      {/* Hero */}
      <section className="on-dark relative isolate flex min-h-[44rem] flex-col justify-end overflow-hidden bg-forest-deep text-ivory lg:min-h-[calc(100svh-8rem)]" aria-labelledby="hero-title">
        <div className="hero-zoom absolute inset-0 -z-10">
          <Image src={img.heroPool.src} alt={img.heroPool.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/85 via-forest-deep/35 to-forest-deep/45" />

        <div className="container-x pb-8 pt-20 lg:pt-28">
          <p className="eyebrow mb-5">Welcome to Luxora</p>
          <h1 id="hero-title" className="h-display max-w-4xl text-ivory">
            Escape the Ordinary. <em className="font-normal text-gold">Embrace the Extraordinary.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/90">
            Discover a world of refined comfort, peaceful surroundings, and unforgettable hospitality.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/rooms" variant="gold">
              Explore Our Rooms
            </ButtonLink>
            <ButtonLink href="/about" variant="outline-light">
              Discover the Resort
            </ButtonLink>
          </div>
          <div className="mt-12 lg:mt-16">
            <BookingSearchPanel />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <FeatureSplit
        eyebrow="Our philosophy"
        title="A Place to Slow Down and Feel at Home."
        paragraphs={[
          "LUXORA is imagined as a sanctuary where the pace of life softens. Sunlit rooms, quiet gardens and an unhurried team come together to create stays that feel effortless.",
          "Our approach to hospitality is simple: anticipate what matters, respect your time, and attend to the details so you can simply be present. (Demo brand story — fictional sample content.)",
        ]}
        list={["Considered, calming interiors", "Warm, attentive service", "Landscapes made for wandering", "Tables set for lingering"]}
        image={img.aerial}
        secondImage={img.spaCandles}
      >
        <ButtonLink href="/about" variant="forest" arrow>
          About Us
        </ButtonLink>
      </FeatureSplit>

      {/* Featured rooms */}
      <section className="section bg-sand/55" aria-labelledby="rooms-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Rooms & suites" title={<span id="rooms-title">Stay in Quiet Luxury</span>} text="From serene rooms to a private villa and our signature residence, each space is designed for rest." />
            <TextLink href="/rooms">View all rooms</TextLink>
          </div>
          <ul className="mt-14 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {featured.map((room, i) => (
              <li key={room.slug}>
                <RoomCard room={room} priority={i < 2} preview={2} />
              </li>
            ))}
          </ul>
          <DemoNote className="mt-10 max-w-3xl">
            Room sizes, occupancy and prices are fictional demo information, shown to illustrate a real rate presentation. Rooms are not bookable.
          </DemoNote>
        </div>
      </section>

      {/* Experiences */}
      <section className="section" aria-labelledby="experiences-title">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Resort experiences" title={<span id="experiences-title">Moments Worth Travelling For</span>} text="Whether you seek stillness or a little adventure, the resort offers a gentle rhythm of experiences to enjoy." />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((item, i) => (
              <li key={item.id}>
                <ExperienceCard item={item} priority={i < 3} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dining */}
      <FeatureSplit
        tone="dark"
        reverse
        eyebrow="Dining at Luxora"
        title="Exceptional Flavours. Beautiful Moments."
        paragraphs={[
          "From a slow garden breakfast to candlelit dinners, our tables celebrate seasonal ingredients and the pleasure of sharing a meal in beautiful surroundings.",
          "Settings range from the elegant signature restaurant to a softly lit lounge for golden-hour drinks. (Menus shown on this site are demo examples.)",
        ]}
        list={["Signature restaurant", "Garden breakfast", "Lounge & cocktails", "Private dining on request"]}
        image={img.diningCourse}
        secondImage={img.loungeCocktail}
      >
        <ButtonLink href="/dining" variant="gold" arrow>
          Explore Dining
        </ButtonLink>
      </FeatureSplit>

      {/* Spa */}
      <FeatureSplit
        eyebrow="Spa & wellness"
        title="Rest, Renew, Return to Yourself."
        paragraphs={[
          "Our spa is a quiet world of warm light, soft textures and gentle rituals. Choose a massage, a facial or an afternoon in the relaxation lounge — and let the day slow down.",
          "Our wellness philosophy is simple: create calm spaces, offer thoughtful treatments and leave you feeling relaxed and refreshed.",
        ]}
        list={["Massage & body rituals", "Facial treatments", "Relaxation lounge", "Couples spa time"]}
        image={img.spaMassage}
        secondImage={img.spaOils}
        reverse
      >
        <ButtonLink href="/spa" variant="forest" arrow>
          Explore Wellness
        </ButtonLink>
      </FeatureSplit>

      {/* Gallery preview */}
      <section className="section bg-sand/55" aria-labelledby="gallery-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Gallery" title={<span id="gallery-title">A Glimpse of Luxora</span>} text="Rooms, interiors, pool, dining, spa and landscapes — illustrative imagery that captures the spirit of the resort." />
            <TextLink href="/gallery">Open the gallery</TextLink>
          </div>
          <ul className="mt-12 grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] lg:auto-rows-[15rem] lg:grid-cols-4 lg:gap-4">
            {galleryPreview.map((g) => (
              <li key={g.image.src} className={g.className}>
                <Link href="/gallery" className="group relative block h-full overflow-hidden">
                  <Photo image={g.image} sizes="(min-width: 1024px) 25vw, 50vw" className="h-full w-full" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-3 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white sm:p-4">
                    {g.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Guest experience */}
      <section className="section" aria-labelledby="guests-title">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Guest experience" title={<span id="guests-title">Stays, Imagined</span>} />
          <p className="mx-auto mt-6 max-w-2xl border border-gold-deep/40 bg-white px-5 py-3 text-center text-sm text-charcoal/80">
            <strong className="text-forest">Fictional demonstration content.</strong> These are sample words written to show how guest stories would look. They are not real or verified reviews.
          </p>
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.name}>
                <figure className="flex h-full flex-col border border-sand bg-white p-8">
                  <span aria-hidden="true" className="font-serif text-6xl leading-none text-gold">
                    “
                  </span>
                  <blockquote className="flex-1 font-serif text-2xl leading-snug text-forest">{t.quote}</blockquote>
                  <figcaption className="mt-6 border-t border-sand pt-4 text-sm">
                    <span className="block font-bold text-forest">{t.name}</span>
                    <span className="text-charcoal/65">{t.context}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Offers */}
      <section className="section bg-sand/55" aria-labelledby="offers-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Offers" title={<span id="offers-title">Seasonal Escapes</span>} text="Sample packages that show how special offers would be presented. All offers, prices and availability on this site are demo examples." />
            <TextLink href="/offers">All offers</TextLink>
          </div>
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {offers.slice(0, 3).map((o) => (
              <li key={o.slug}>
                <OfferCard offer={o} formatPrice={formatPrice} />
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs text-charcoal/65">{siteConfig.notices.prices}</p>
        </div>
      </section>

      <CtaBanner whatsappSubject="a stay" />
    </>
  );
}
