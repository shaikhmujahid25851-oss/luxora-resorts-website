import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BedDouble, Check, Clock, Eye, Maximize2, Users } from "lucide-react";
import { RoomCard } from "@/components/RoomCard";
import { RoomGallery } from "@/components/RoomGallery";
import { DemoBadge, DemoNote } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { formatPrice, siteConfig } from "@/config/site";
import { getRelatedRooms, getRoom, rooms } from "@/data/rooms";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) return { title: "Room not found", robots: { index: false } };
  return pageMetadata({
    title: `${room.name} — Demo Room`,
    description: `${room.short} ${room.size} m², ${room.occupancy.toLowerCase()}. Demo room with fictional pricing.`,
    path: `/rooms/${room.slug}`,
    image: room.images[0].src,
  });
}

export default async function RoomPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();
  const related = getRelatedRooms(room.slug);

  const specs = [
    { icon: Maximize2, label: "Room size", value: `${room.size} m²` },
    { icon: Users, label: "Occupancy", value: room.occupancy },
    { icon: BedDouble, label: "Bed type", value: room.bed },
    { icon: Eye, label: "View", value: room.view },
  ];

  return (
    <>
      <div className="border-b border-sand bg-white">
        <nav aria-label="Breadcrumb" className="container-x py-4 text-xs tracking-wide text-charcoal/70">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-gold-deep">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/rooms" className="hover:text-gold-deep">
                Rooms
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-forest">
              {room.name}
            </li>
          </ol>
        </nav>
      </div>

      <section className="py-10 lg:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <RoomGallery images={room.images} roomName={room.name} />

            <div className="mt-12">
              <p className="eyebrow">{room.tagline}</p>
              <h1 className="h-section mt-3">{room.name}</h1>
              <span aria-hidden="true" className="mt-6 block h-px w-16 bg-gold" />
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-charcoal/85">
                {room.description.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <dl className="mt-10 grid gap-px border border-sand bg-sand sm:grid-cols-2">
              {specs.map((s) => (
                <div key={s.label} className="flex items-start gap-4 bg-white p-5">
                  <s.icon className="mt-1 h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
                  <div>
                    <dt className="field-label !mb-1">{s.label}</dt>
                    <dd className="text-charcoal">{s.value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-12 grid gap-10 md:grid-cols-2">
              <div>
                <h2 className="text-3xl">Amenities</h2>
                <ul className="mt-5 space-y-3">
                  {room.amenities.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-3xl">Room features</h2>
                <ul className="mt-5 space-y-3">
                  {room.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 border border-sand bg-white p-6 sm:p-8">
              <h2 className="flex items-center gap-3 text-3xl">
                <Clock className="h-6 w-6 text-gold-deep" aria-hidden="true" /> Check-in &amp; check-out
              </h2>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="field-label">Check-in</dt>
                  <dd>From {siteConfig.stay.checkInTime}</dd>
                </div>
                <div>
                  <dt className="field-label">Check-out</dt>
                  <dd>By {siteConfig.stay.checkOutTime}</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-charcoal/70">Sample policy. Early check-in and late check-out would be subject to availability at a real property.</p>
            </div>
          </div>

          <aside className="lg:col-span-4" aria-label="Pricing and enquiry">
            <div className="border border-sand bg-white p-7 lg:sticky lg:top-32">
              <DemoBadge>Fictional demo price</DemoBadge>
              <p className="mt-5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-charcoal/65">From</p>
              <p>
                <span className="font-serif text-5xl text-forest">{formatPrice(room.price)}</span>
                <span className="text-sm text-charcoal/65"> / night</span>
              </p>
              <p className="mt-2 text-xs text-charcoal/65">Sample rate for illustration only. Taxes and fees not shown.</p>
              <div className="mt-6 flex flex-col gap-3">
                <Link href={`/booking?room=${room.slug}#enquiry`} className="btn btn-forest">
                  Send Booking Enquiry
                </Link>
                <WhatsAppButton variant="outline" subject={`the ${room.name}`} className="w-full" />
              </div>
              <DemoNote className="mt-6 !text-xs">
                This room is demo content and is not an actual bookable property. No availability is shown and no payment is taken.
              </DemoNote>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-sand/55" aria-labelledby="related-title">
        <div className="container-x">
          <p className="eyebrow">You may also like</p>
          <h2 id="related-title" className="h-section mt-3">
            Related Rooms
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <RoomCard room={r} preview={2} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
