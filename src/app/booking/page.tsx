import { Info, ShieldCheck } from "lucide-react";
import { BookingForm, type BookingPrefill } from "@/components/BookingForm";
import { DemoNote, PageHero } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { offers } from "@/data/content";
import { img } from "@/data/images";
import { getRoom } from "@/data/rooms";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Booking Enquiry",
  description:
    "Send a booking enquiry to LUXORA RESORTS (demo). Choose dates, guests and room preference. No payment, no live availability and no booking confirmation.",
  path: "/booking",
  image: "/images/resort-terrace.jpg",
});

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const digits = (v: string, fallback: string) => (/^\d{1,2}$/.test(v) ? v : fallback);
const isoDate = (v: string) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "");

export default async function BookingPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const prefill: BookingPrefill = {};

  const checkIn = isoDate(one(sp.checkIn));
  const checkOut = isoDate(one(sp.checkOut));
  if (checkIn) prefill.checkIn = checkIn;
  if (checkOut) prefill.checkOut = checkOut;
  if (one(sp.adults)) prefill.adults = digits(one(sp.adults), "2");
  if (one(sp.children)) prefill.children = digits(one(sp.children), "0");
  if (one(sp.rooms)) prefill.rooms = digits(one(sp.rooms), "1");

  const room = getRoom(one(sp.room));
  if (room) prefill.roomPreference = room.name;

  const offer = offers.find((o) => o.slug === one(sp.offer));
  const topic = one(sp.topic).replace(/[\r\n]+/g, " ").slice(0, 80);
  if (offer) prefill.message = `I am interested in the "${offer.title}" sample offer.`;
  else if (topic) prefill.message = `I would like to enquire about: ${topic}.`;

  return (
    <>
      <PageHero
        eyebrow="Booking enquiry"
        title="Plan Your Stay."
        text="Tell us about your ideal visit. This is a demonstration enquiry form — it checks your details but does not create a booking."
        image={img.terrace}
      />
      <section className="section scroll-mt-24" id="enquiry">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <DemoNote className="mb-10">{siteConfig.notices.booking}</DemoNote>
            <BookingForm prefill={prefill} />
          </div>
          <aside className="space-y-6 lg:col-span-4" aria-label="Enquiry information">
            <div className="border border-sand bg-white p-7">
              <h2 className="flex items-center gap-3 text-2xl">
                <Info className="h-5 w-5 text-gold-deep" aria-hidden="true" /> How it works
              </h2>
              <ol className="mt-5 space-y-4 text-sm text-charcoal/85">
                <li>
                  <strong className="text-forest">1. Send your enquiry.</strong> Share dates, guests and preferences.
                </li>
                <li>
                  <strong className="text-forest">2. Team review.</strong> In a live version, reservations would check availability manually or via a booking engine.
                </li>
                <li>
                  <strong className="text-forest">3. Personal reply.</strong> You would receive options and rates by email — nothing is booked until you agree.
                </li>
              </ol>
            </div>
            <div className="border border-sand bg-white p-7">
              <h2 className="flex items-center gap-3 text-2xl">
                <ShieldCheck className="h-5 w-5 text-gold-deep" aria-hidden="true" /> Your privacy
              </h2>
              <p className="mt-4 text-sm text-charcoal/85">We never ask for card or payment information. Please do not enter any in this form.</p>
            </div>
            <div className="border border-sand bg-white p-7">
              <h2 className="text-2xl">Prefer to chat?</h2>
              <p className="mt-3 text-sm text-charcoal/85">Reach the demo reservations desk on WhatsApp ({siteConfig.whatsapp.demoDisplayNumber}).</p>
              <div className="mt-5">
                <WhatsAppButton subject="a booking enquiry" />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
