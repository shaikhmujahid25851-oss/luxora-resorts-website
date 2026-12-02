import { img, type Img } from "./images";

export type RoomCategory = "Rooms" | "Suites" | "Villas";

export interface Room {
  slug: string;
  name: string;
  category: RoomCategory;
  tagline: string;
  short: string;
  description: string[];
  size: number; // m²
  maxGuests: number;
  occupancy: string;
  bed: string;
  view: string;
  price: number; // fictional nightly rate (USD)
  amenities: string[];
  features: string[];
  images: Img[];
  recommendedRank: number;
}

export const rooms: Room[] = [
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    category: "Rooms",
    tagline: "Calm, light-filled comfort",
    short: "A restful retreat in warm neutrals with a plush bed, a soft seating nook and a private balcony.",
    description: [
      "The Deluxe Room is designed around stillness: natural textures, soft lighting and a bed dressed in crisp, breathable linens.",
      "A seating nook by the window and a private balcony make it an easy place to read, unwind or simply watch the light change across the afternoon.",
    ],
    size: 38,
    maxGuests: 2,
    occupancy: "Up to 2 adults",
    bed: "1 King bed or 2 Twin beds",
    view: "Garden or courtyard view",
    price: 240,
    amenities: ["Complimentary Wi-Fi", "Rain shower", "Balcony", "Espresso machine", "In-room safe", "Air conditioning"],
    features: ["Blackout curtains and sheer drapes", "Marble-style bathroom with rain shower", "Writing desk and lounge chair", "Daily housekeeping", "Turn-down service on request"],
    images: [img.roomDeluxe, img.roomDetail1, img.roomDetail2],
    recommendedRank: 3,
  },
  {
    slug: "premium-room",
    name: "Premium Room",
    category: "Rooms",
    tagline: "More space, finer detail",
    short: "An elevated room with generous proportions, a lounge area and floor-to-ceiling windows.",
    description: [
      "The Premium Room builds on our Deluxe layout with additional space, a dedicated lounge area and larger windows that frame the grounds.",
      "Layered lighting, tactile fabrics and a deep soaking tub create a calm, considered atmosphere for longer stays.",
    ],
    size: 46,
    maxGuests: 2,
    occupancy: "Up to 2 adults + 1 child",
    bed: "1 King bed",
    view: "Pool or garden view",
    price: 320,
    amenities: ["Complimentary Wi-Fi", "Soaking tub", "Lounge area", "Espresso machine", "Minibar", "Smart TV"],
    features: ["Floor-to-ceiling windows", "Separate lounge corner", "Deep soaking tub and rain shower", "Curated minibar", "Complimentary bottled water"],
    images: [img.roomPremium, img.roomDetail4, img.roomDetail3],
    recommendedRank: 2,
  },
  {
    slug: "garden-view-room",
    name: "Garden View Room",
    category: "Rooms",
    tagline: "Green views, quiet mornings",
    short: "A bright room overlooking landscaped gardens, with a chandelier-lit interior and a generous work-and-relax corner.",
    description: [
      "Set on the garden side of the resort, this room opens to leafy views and filtered morning light.",
      "A statement chandelier, soft upholstery and an airy layout make it equally suited to a slow weekend or a few days of remote work.",
    ],
    size: 42,
    maxGuests: 3,
    occupancy: "Up to 2 adults + 1 child",
    bed: "1 King bed + sofa bed",
    view: "Landscaped garden view",
    price: 360,
    amenities: ["Complimentary Wi-Fi", "Garden outlook", "Work desk", "Sofa bed", "Espresso machine", "Rain shower"],
    features: ["Garden-facing windows", "Statement lighting", "Sofa bed for a third guest", "Dedicated work desk", "Quiet-zone location"],
    images: [img.roomGardenView, img.roomDetail1, img.path],
    recommendedRank: 4,
  },
  {
    slug: "luxury-suite",
    name: "Luxury Suite",
    category: "Suites",
    tagline: "A suite for slow, generous days",
    short: "A spacious suite with a separate living room, a dressing area and a spa-style bathroom.",
    description: [
      "The Luxury Suite separates sleeping and living spaces, giving you room to host, relax or spread out for a longer stay.",
      "A spa-style bathroom, walk-in dressing area and a private terrace create a quietly indulgent base for your visit.",
    ],
    size: 68,
    maxGuests: 4,
    occupancy: "Up to 3 adults + 1 child",
    bed: "1 King bed + sofa bed",
    view: "Pool and garden view",
    price: 540,
    amenities: ["Separate living room", "Private terrace", "Soaking tub", "Dressing area", "Minibar", "Nespresso-style coffee"],
    features: ["Separate living and sleeping areas", "Private terrace with seating", "Walk-in dressing area", "Spa-style bathroom", "Priority dining enquiries (sample)"],
    images: [img.roomSuite, img.roomDetail2, img.roomDetail1],
    recommendedRank: 1,
  },
  {
    slug: "garden-villa",
    name: "Garden Villa",
    category: "Villas",
    tagline: "Your own hideaway among the palms",
    short: "A private villa with its own pool terrace, tropical garden and open-plan living space.",
    description: [
      "The Garden Villa is a private pavilion set apart from the main resort, surrounded by tropical planting for complete seclusion.",
      "Step from the living area straight onto a pool terrace, or retreat to a bedroom designed for deep, unhurried rest.",
    ],
    size: 120,
    maxGuests: 5,
    occupancy: "Up to 4 adults + 1 child",
    bed: "1 King bed + 1 Twin bed",
    view: "Private garden and pool",
    price: 780,
    amenities: ["Private plunge pool", "Garden terrace", "Open-plan living", "Outdoor shower", "Kitchenette", "Butler-style assistance (sample)"],
    features: ["Private plunge pool and sun terrace", "Tropical garden setting", "Outdoor rain shower", "Open-plan living and dining", "Dedicated arrival experience (sample)"],
    images: [img.roomVilla, img.aerial, img.villasPool],
    recommendedRank: 5,
  },
  {
    slug: "presidential-suite",
    name: "Presidential Suite",
    category: "Suites",
    tagline: "The signature LUXORA residence",
    short: "Our most exclusive residence: multiple bedrooms, a grand lounge, a private terrace and panoramic views.",
    description: [
      "The Presidential Suite is the pinnacle of the LUXORA collection — a residence-style suite with expansive living spaces and panoramic outlooks.",
      "Designed for families, celebrations and extended stays, it pairs grand proportions with the same quiet, considered detail found throughout the resort.",
    ],
    size: 210,
    maxGuests: 6,
    occupancy: "Up to 5 adults + 1 child",
    bed: "2 King beds + 1 Twin bed",
    view: "Panoramic pool and sea view",
    price: 1450,
    amenities: ["Grand lounge", "Private terrace", "Dining room", "Two bathrooms", "Butler-style assistance (sample)", "Complimentary Wi-Fi"],
    features: ["Multiple bedrooms and bathrooms", "Grand lounge and formal dining area", "Large private terrace with sea views", "Personalised arrival (sample)", "Private celebration setups on request"],
    images: [img.roomDetail3, img.roomDetail4, img.poolCouple, img.terrace],
    recommendedRank: 6,
  },
];

export const roomCategories: ("All" | RoomCategory)[] = ["All", "Rooms", "Suites", "Villas"];

export const getRoom = (slug: string) => rooms.find((r) => r.slug === slug);

export const getRelatedRooms = (slug: string, count = 3) => {
  const current = getRoom(slug);
  if (!current) return rooms.slice(0, count);
  return [...rooms]
    .filter((r) => r.slug !== slug)
    .sort(
      (a, b) =>
        Math.abs(a.price - current.price) - Math.abs(b.price - current.price),
    )
    .slice(0, count);
};

export const featuredRoomSlugs = ["deluxe-room", "luxury-suite", "garden-villa", "presidential-suite"];

export const roomAlt = (room: Room, index: number): string =>
  `${room.name} — ${index === 0 ? "main view" : `photo ${index + 1}`} (illustrative image)`;
