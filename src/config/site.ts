/**
 * LUXORA RESORTS — central site configuration.
 *
 * Every brand, contact and booking detail used across the website lives here.
 * To adapt the site for a real hotel client, edit this file (and the files in
 * `src/data`) and set the optional environment variables:
 *
 *   NEXT_PUBLIC_SITE_URL          → canonical production URL
 *   NEXT_PUBLIC_WHATSAPP_NUMBER   → digits only, international format (e.g. 447700900123)
 *
 * All values below are FICTIONAL DEMO CONTENT.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.luxora-resorts.example").replace(/\/$/, "");

export const siteConfig = {
  name: "LUXORA RESORTS",
  shortName: "Luxora",
  tagline: "Where Luxury Meets Serenity.",
  description:
    "LUXORA RESORTS is a demonstration luxury resort brand: refined rooms, villas, dining, spa and experiences set among peaceful surroundings.",
  url: siteUrl,
  locale: "en_US",
  /** Set to false once real property details have been configured. */
  isDemo: true,

  contact: {
    email: "reservations@luxora-resorts.example",
    phone: "+1 (555) 010-0199",
    phoneHref: "+15550100199",
    address: {
      label: "Resort address placeholder",
      lines: ["000 Sample Shoreline Road", "Demo Bay, Placeholder Region"],
      note: "This is not a real address or map location.",
    },
    hours: [
      { label: "Reservations desk", value: "Daily, 08:00 – 20:00" },
      { label: "Guest services", value: "24 hours (sample)" },
      { label: "Enquiry replies", value: "Within one business day (sample)" },
    ],
  },

  whatsapp: {
    /** Digits only, international format. Leave empty to show the demo notice instead of opening WhatsApp. */
    number: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
    /** Placeholder shown to visitors while no real number is configured. */
    demoDisplayNumber: "+1 555 010 0199",
    defaultMessage: "Hello LUXORA RESORTS, I would like to make an enquiry.",
  },

  social: [
    { name: "Instagram", url: "" },
    { name: "Facebook", url: "" },
    { name: "YouTube", url: "" },
    { name: "Pinterest", url: "" },
  ],

  stay: {
    checkInTime: "3:00 PM",
    checkOutTime: "11:00 AM",
  },

  booking: {
    /** Swap for "api" once a real booking engine is connected (see src/lib/booking-provider.ts). */
    provider: "demo" as "demo" | "api",
    currency: "USD",
    currencySymbol: "$",
    minNights: 1,
    maxNights: 30,
    maxAdults: 12,
    maxChildren: 8,
    maxRooms: 6,
  },

  announcement: {
    message: "Sample seasonal offer: Weekend Escape from $",
    offerFrom: 289,
    suffix: "per night (demo offer)",
  },

  notices: {
    demo: "Demonstration website. All rooms, prices, offers, policies and contact details are fictional sample content.",
    prices: "Prices shown are fictional demo prices and are not bookable.",
    photography:
      "Photography is illustrative stock imagery from Pexels (free to use) and does not depict a real property.",
    booking:
      "This is an enquiry request only. There is no live availability, no payment and no booking confirmation.",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export const formatPrice = (amount: number) =>
  `${siteConfig.booking.currencySymbol}${amount.toLocaleString("en-US")}`;
