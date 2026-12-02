import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { ButtonLink, DemoBadge, Photo, TextLink } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { Img } from "@/data/images";
import type { Experience } from "@/data/content";
import { img } from "@/data/images";

/** Full-width closing call-to-action. */
export function CtaBanner({
  title = "Your Next Beautiful Escape Begins Here.",
  text = "Tell us when you would like to visit and our team will help shape a stay around you. This is a demo enquiry — no payment, no live availability.",
  image = img.sunset,
  primary = { label: "Explore Rooms", href: "/rooms" },
  secondary = { label: "Send Booking Enquiry", href: "/booking" },
  whatsappSubject,
}: {
  title?: string;
  text?: string;
  image?: Img;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  whatsappSubject?: string;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-forest-deep py-24 text-center text-ivory lg:py-32" aria-labelledby="cta-title">
      <Image src={image.src} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-forest-deep/75" />
      <div className="container-x">
        <p className="eyebrow mb-5">Reserve your stay</p>
        <h2 id="cta-title" className="h-section mx-auto max-w-3xl text-ivory">
          {title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-ivory/85">{text}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href={primary.href} variant="gold">
            {primary.label}
          </ButtonLink>
          <ButtonLink href={secondary.href} variant="outline-light">
            {secondary.label}
          </ButtonLink>
          {whatsappSubject && <WhatsAppButton variant="light" subject={whatsappSubject} />}
        </div>
      </div>
    </section>
  );
}

/** Alternating image / copy feature row. */
export function FeatureSplit({
  id,
  eyebrow,
  title,
  paragraphs,
  list,
  image,
  secondImage,
  reverse = false,
  tone = "light",
  children,
  headingLevel = "h2",
}: {
  id?: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  list?: string[];
  image: Img;
  secondImage?: Img;
  reverse?: boolean;
  tone?: "light" | "sand" | "dark";
  children?: ReactNode;
  headingLevel?: "h2" | "h3";
}) {
  const Tag = headingLevel;
  const bg = tone === "dark" ? "on-dark bg-forest text-ivory" : tone === "sand" ? "bg-sand/55" : "";
  return (
    <section id={id} className={`section scroll-mt-28 ${bg}`}>
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <div className={`relative lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
          <Photo image={image} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]" />
          {secondImage && (
            <Photo
              image={secondImage}
              sizes="(min-width: 1024px) 22vw, 45vw"
              className={`absolute -bottom-8 hidden aspect-square w-2/5 border-8 sm:block ${
                tone === "dark" ? "border-forest" : "border-ivory"
              } ${reverse ? "-left-6 lg:-left-10" : "-right-6 lg:-right-10"}`}
            />
          )}
        </div>
        <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <Tag className={`h-section ${tone === "dark" ? "!text-ivory" : ""}`}>{title}</Tag>
          <span aria-hidden="true" className="mt-6 block h-px w-16 bg-gold" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed opacity-90">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {list && (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {list.map((l) => (
                <li key={l} className="flex items-start gap-3 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          )}
          {children && <div className="mt-8 flex flex-wrap items-center gap-5">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function ExperienceCard({ item, priority = false }: { item: Experience; priority?: boolean }) {
  return (
    <article className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden bg-forest-deep text-ivory">
      <div className="img-zoom absolute inset-0 -z-10">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/95 via-forest-deep/40 to-transparent" />
      <div className="on-dark p-7">
        <h3 className="h-card text-ivory">
          <Link href={item.href} className="after:absolute after:inset-0">
            {item.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/85">{item.short}</p>
        <span className="mt-5 inline-flex items-center gap-2 border-b border-gold pb-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-gold transition-all group-hover:gap-4">
          Discover →
        </span>
      </div>
    </article>
  );
}

export function OfferCard({
  offer,
  formatPrice,
  detailed = false,
}: {
  offer: { slug: string; title: string; tag: string; description: string; inclusions: string[]; price: number; priceNote: string; image: Img };
  formatPrice: (n: number) => string;
  detailed?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col border border-sand bg-white">
      <div className="relative">
        <Photo image={offer.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" />
        <DemoBadge className="absolute left-3 top-3">Demo offer</DemoBadge>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="eyebrow">{offer.tag}</p>
        <h3 className="h-card mt-2">{offer.title}</h3>
        <p className="mb-6 mt-3 text-sm leading-relaxed text-charcoal/80">{offer.description}</p>
        {detailed && (
          <ul className="mb-6 space-y-2">
            {offer.inclusions.map((inc) => (
              <li key={inc} className="flex items-start gap-3 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                {inc}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-sand pt-5">
          <p>
            <span className="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-charcoal/60">From (demo)</span>
            <span className="font-serif text-3xl text-forest">{formatPrice(offer.price)}</span>
            <span className="block text-xs text-charcoal/65">{offer.priceNote}</span>
          </p>
          <TextLink href={`/booking?offer=${offer.slug}#enquiry`}>Enquire</TextLink>
        </div>
      </div>
    </article>
  );
}
