import { img, type Img } from "./images";

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Experiences", href: "/experiences" },
  { label: "Dining", href: "/dining" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const extraNavLinks = [
  { label: "Spa & Wellness", href: "/spa" },
  { label: "Offers", href: "/offers" },
  { label: "FAQs", href: "/faqs" },
];

// ───────────────────────── Experiences ─────────────────────────

export interface Experience {
  id: string;
  title: string;
  short: string;
  description: string;
  details: string[];
  image: Img;
  href: string;
  cta: string;
}

export const experiences: Experience[] = [
  {
    id: "swimming-pool",
    title: "Infinity Pool",
    short: "A sweeping pool that meets the horizon, with shaded loungers and poolside service.",
    description:
      "Our signature infinity pool is the resort's social and visual heart — a place to swim at sunrise, read in the shade or toast the evening as the sky turns gold.",
    details: ["Open daily 07:00 – 20:00 (sample)", "Shaded cabanas and loungers", "Poolside refreshments", "Separate shallow area for children"],
    image: img.heroPool,
    href: "/experiences#swimming-pool",
    cta: "Enquire about the pool",
  },
  {
    id: "spa-wellness",
    title: "Spa & Wellness",
    short: "Unhurried treatments and quiet spaces designed for rest and renewal.",
    description:
      "A calm sanctuary of treatment rooms, relaxation lounges and gentle rituals, created to help you slow down and feel restored.",
    details: ["Signature massage rituals (sample)", "Relaxation lounge", "Couples treatment room", "Wellness programme enquiries"],
    image: img.spaMassage,
    href: "/spa",
    cta: "Explore the spa",
  },
  {
    id: "fine-dining",
    title: "Fine Dining",
    short: "Seasonal cooking, thoughtful wine pairings and beautiful settings from sunrise to starlight.",
    description:
      "From long, slow breakfasts to candlelit dinners, every table at LUXORA is set for conversation and good company.",
    details: ["Signature restaurant", "Garden breakfast", "Lounge and cocktail hour", "Private dining on request"],
    image: img.diningCourse,
    href: "/dining",
    cta: "Explore dining",
  },
  {
    id: "private-celebrations",
    title: "Private Celebrations",
    short: "Anniversaries, proposals and intimate gatherings set in beautiful surroundings.",
    description:
      "Our team can help shape intimate celebrations — from candlelit garden dinners to poolside gatherings — with every detail considered.",
    details: ["Garden and terrace setups", "Floral and table styling (sample)", "Tailored menus on request", "Dedicated planning contact"],
    image: img.celebrationGarden,
    href: "/experiences#private-celebrations",
    cta: "Plan a celebration",
  },
  {
    id: "nature-experiences",
    title: "Nature Walks",
    short: "Guided and self-guided trails through peaceful landscapes at a gentle pace.",
    description:
      "Wander quiet paths beyond the gardens, accompanied by a local guide or at your own pace, and rediscover the simple pleasure of being outdoors.",
    details: ["Sunrise walks (sample)", "Guided nature trails", "Picnic baskets on request", "Suitable for most ability levels"],
    image: img.natureForest,
    href: "/experiences#nature-experiences",
    cta: "Enquire about walks",
  },
  {
    id: "fitness",
    title: "Fitness & Recreation",
    short: "A bright, well-equipped fitness studio plus outdoor activities for every energy level.",
    description:
      "Stay active in our fitness studio or take to the grounds for outdoor movement, from morning stretching to light recreation.",
    details: ["Open 06:00 – 22:00 (sample)", "Cardio and strength equipment", "Outdoor stretching sessions (sample)", "Towels and water provided"],
    image: img.gym,
    href: "/experiences#fitness",
    cta: "Enquire about fitness",
  },
];

/** Additional detailed experiences for /experiences (family, outdoor, romantic). */
export const extraExperiences: Experience[] = [
  {
    id: "outdoor-activities",
    title: "Outdoor Activities",
    short: "Garden games, guided outings and relaxed recreation.",
    description:
      "Beyond the pool, the grounds invite gentle exploration — from garden strolls and outdoor yoga-style stretching to guided outings arranged by our team.",
    details: ["Garden strolls and viewpoints", "Guided outings (sample)", "Seasonal activity programme (sample)", "Equipment provided where relevant"],
    image: img.path,
    href: "/experiences#outdoor-activities",
    cta: "Enquire about activities",
  },
  {
    id: "family-activities",
    title: "Family Activities",
    short: "Easy, memorable moments for guests of every age.",
    description:
      "Shallow-water pool time, garden treasure trails, creative workshops and family dining — a sample programme designed so every generation feels welcome.",
    details: ["Children's pool area", "Garden treasure trails (sample)", "Family dining options", "Interconnecting rooms on request"],
    image: img.poolPalms,
    href: "/experiences#family-activities",
    cta: "Enquire about family stays",
  },
  {
    id: "romantic-experiences",
    title: "Romantic Experiences",
    short: "Quiet, beautifully staged moments for two.",
    description:
      "Private dinners beneath the stars, couples' spa time and sunset terrace moments — our team can help shape a romantic stay around you.",
    details: ["Candlelit private dining", "Couples spa time (sample)", "In-room flowers on request", "Proposal and anniversary planning"],
    image: img.celebrationTable,
    href: "/experiences#romantic-experiences",
    cta: "Plan a romantic stay",
  },
];

// ───────────────────────── Offers ─────────────────────────

export interface Offer {
  slug: string;
  title: string;
  tag: string;
  description: string;
  inclusions: string[];
  price: number;
  priceNote: string;
  image: Img;
}

export const offers: Offer[] = [
  {
    slug: "weekend-escape",
    title: "Weekend Escape",
    tag: "2 nights · Friday to Sunday",
    description: "Two unhurried nights to reset, with breakfast each morning and a late check-out to stretch the weekend.",
    inclusions: ["Daily breakfast for two", "Late check-out until 2:00 PM (subject to availability)", "Welcome drink on arrival", "Poolside towel service"],
    price: 289,
    priceNote: "per night, Deluxe Room (demo price)",
    image: img.poolTrees,
  },
  {
    slug: "romantic-retreat",
    title: "Romantic Retreat",
    tag: "3 nights · For two",
    description: "A quietly romantic stay with a candlelit dinner, couples' time at the spa and flowers waiting in your room.",
    inclusions: ["Candlelit dinner for two (sample)", "Couples relaxation session (sample)", "Flowers and sparkling welcome", "Daily breakfast"],
    price: 459,
    priceNote: "per night, Premium Room (demo price)",
    image: img.celebrationCandles,
  },
  {
    slug: "family-getaway",
    title: "Family Getaway",
    tag: "4 nights · Families",
    description: "Space, comfort and easy days together, with family-friendly dining and activities woven in.",
    inclusions: ["Garden View Room or Suite", "Children's breakfast included", "Family activity pack (sample)", "Extra bed on request"],
    price: 519,
    priceNote: "per night, Garden View Room (demo price)",
    image: img.villasPool,
  },
  {
    slug: "extended-stay",
    title: "Extended Stay",
    tag: "7+ nights",
    description: "Stay longer and enjoy a gentle benefit — ideal for slow travel, remote work or a proper break.",
    inclusions: ["One complimentary spa credit (sample)", "Daily breakfast", "Laundry service for two items per day (sample)", "Flexible room refresh schedule"],
    price: 219,
    priceNote: "per night, Deluxe Room, 7+ nights (demo price)",
    image: img.terrace,
  },
];

// ───────────────────────── Dining ─────────────────────────

export interface DiningVenue {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  details: string[];
  sample: string[];
  image: Img;
}

export const diningVenues: DiningVenue[] = [
  {
    id: "signature",
    title: "Signature Dining",
    eyebrow: "The restaurant",
    description:
      "Our signature restaurant celebrates seasonal produce with a modern, unfussy approach. Expect generous tables, considered pairings and an atmosphere that invites you to linger.",
    details: ["Dinner · 18:30 – 22:00 (sample)", "Indoor and terrace seating", "Vegetarian and allergy-aware options on request"],
    sample: ["Seared coastal catch, citrus beurre blanc", "Slow-roasted garden vegetables, herb oil", "Saffron risotto with shellfish", "Warm chocolate with sea salt"],
    image: img.diningRisotto,
  },
  {
    id: "breakfast",
    title: "Breakfast",
    eyebrow: "Morning light",
    description:
      "Begin the day in the garden pavilion with freshly baked pastries, seasonal fruit, cooked-to-order dishes and good coffee, served at an easy pace.",
    details: ["Daily · 07:00 – 10:30 (sample)", "Garden pavilion seating", "In-room breakfast on request"],
    sample: ["Freshly baked croissants and breads", "Seasonal fruit and yoghurt", "Eggs prepared to order", "Single-origin coffee and teas"],
    image: img.breakfastBuffet,
  },
  {
    id: "fine-dining",
    title: "Fine Dining",
    eyebrow: "An evening to remember",
    description:
      "For special occasions, our tasting-style evenings bring together several small courses and optional wine pairings in an intimate, candlelit setting.",
    details: ["Select evenings (sample)", "Advance enquiry recommended", "Private tables available"],
    sample: ["Five-course tasting journey (sample)", "Optional wine pairing", "Seasonal petit fours", "Private celebration cake on request"],
    image: img.diningCourse,
  },
  {
    id: "lounge",
    title: "Lounge Experience",
    eyebrow: "Golden hour",
    description:
      "As the day softens, the lounge opens for hand-crafted cocktails, fine wines and light bites — a relaxed prelude to the evening.",
    details: ["Daily · 16:00 – 00:00 (sample)", "Indoor lounge and terrace", "Non-alcoholic signature drinks"],
    sample: ["Signature citrus and herb spritz", "Barrel-aged classics", "Zero-proof botanical cooler", "Small plates to share"],
    image: img.loungeBar,
  },
];

// ───────────────────────── Spa ─────────────────────────

export const spaTreatments = [
  { title: "Massage Rituals", text: "Unhurried full-body massage using warm oils, tailored to your preferred pressure and pace.", image: img.spaMassage },
  { title: "Facial Rituals", text: "Gentle, cleansing facial treatments using botanical-inspired products and soothing touch.", image: img.spaOils },
  { title: "Body Treatments", text: "Exfoliating scrubs and wraps designed to leave skin feeling soft and refreshed.", image: img.spaCandles },
  { title: "Couples Time", text: "A private treatment suite for two, with side-by-side relaxation and quiet refreshments.", image: img.spaRelax },
  { title: "Mindful Moments", text: "Guided breathing and stretching sessions to help you slow down and feel present.", image: img.spaRoom },
  { title: "Wellness Journeys", text: "Multi-day, spa-led stays pairing treatments, light movement and nourishing dining (sample).", image: img.spaCandleBoard },
];

// ───────────────────────── Gallery ─────────────────────────

export type GalleryCategory = "Rooms" | "Architecture" | "Dining" | "Pool" | "Spa" | "Nature";
export const galleryCategories: ("All" | GalleryCategory)[] = ["All", "Rooms", "Architecture", "Dining", "Pool", "Spa", "Nature"];

export interface GalleryItem {
  image: Img;
  category: GalleryCategory;
  caption: string;
  tall?: boolean;
}

export const galleryItems: GalleryItem[] = [
  { image: img.heroPool, category: "Pool", caption: "The infinity pool at midday" },
  { image: img.roomDeluxe, category: "Rooms", caption: "Deluxe Room" },
  { image: img.diningSeafood, category: "Dining", caption: "Seasonal seafood course", tall: true },
  { image: img.archWhite, category: "Architecture", caption: "Resort architecture in white and palm" },
  { image: img.spaMassage, category: "Spa", caption: "Spa massage ritual", tall: true },
  { image: img.natureForest, category: "Nature", caption: "Forest pathway in the morning mist" },
  { image: img.roomSuite, category: "Rooms", caption: "Luxury Suite bedroom" },
  { image: img.poolCouple, category: "Pool", caption: "Looking out from the pool edge" },
  { image: img.breakfastBuffet, category: "Dining", caption: "Garden breakfast" },
  { image: img.archPool, category: "Architecture", caption: "Poolside architecture" },
  { image: img.spaCandles, category: "Spa", caption: "Candlelit relaxation" },
  { image: img.naturePath, category: "Nature", caption: "A quiet forest trail", tall: true },
  { image: img.roomPremium, category: "Rooms", caption: "Premium Room" },
  { image: img.sunset, category: "Pool", caption: "Sunset over the pool" },
  { image: img.diningRisotto, category: "Dining", caption: "Risotto and white wine" },
  { image: img.aerial, category: "Architecture", caption: "Garden Villa from above" },
  { image: img.spaRoom, category: "Spa", caption: "Spa room details" },
  { image: img.natureHike, category: "Nature", caption: "Stone steps through the forest" },
  { image: img.roomGardenView, category: "Rooms", caption: "Garden View Room" },
  { image: img.terrace, category: "Architecture", caption: "Terrace overlooking the sea" },
  { image: img.loungeBar, category: "Dining", caption: "The lounge bar" },
  { image: img.poolTrees, category: "Pool", caption: "Calm waters among the trees" },
  { image: img.path, category: "Nature", caption: "Garden path toward the villas" },
  { image: img.celebrationGarden, category: "Dining", caption: "Candlelit garden dinner" },
];

// ───────────────────────── Testimonials ─────────────────────────

export const testimonials = [
  {
    quote: "We arrived tired and left completely unwound. The quiet, the light and the attention to small details made every hour feel unhurried.",
    name: "Sample Guest A.",
    context: "Fictional example · Weekend stay",
  },
  {
    quote: "Breakfast on the garden terrace became the best part of each morning. Warm, thoughtful service without any fuss.",
    name: "Sample Guest B.",
    context: "Fictional example · Romantic retreat",
  },
  {
    quote: "Our family felt genuinely welcome. The children loved the pool and we loved having space to relax together.",
    name: "Sample Guest C.",
    context: "Fictional example · Family getaway",
  },
];

// ───────────────────────── FAQs ─────────────────────────

export interface FaqGroup {
  category: string;
  items: { q: string; a: string }[];
}

export const faqGroups: FaqGroup[] = [
  {
    category: "Reservations",
    items: [
      { q: "How do I make a reservation?", a: "Use the Booking Enquiry form or contact our reservations team. In this demo, enquiries are not sent to a real property and no booking is created. Once configured for a real hotel, the team would reply with availability and rates." },
      { q: "Is availability shown live on the website?", a: "No. This demo has no live availability or booking engine. The Check Availability panel only prepares a booking enquiry for review." },
      { q: "Do I need to pay when I send an enquiry?", a: "No. Sending an enquiry is free and the website never asks for payment details." },
    ],
  },
  {
    category: "Rooms",
    items: [
      { q: "What room types are available?", a: "The demo collection includes Deluxe, Premium and Garden View Rooms, a Luxury Suite, a Garden Villa and a Presidential Suite. All details are fictional samples." },
      { q: "Can I request an extra bed or interconnecting rooms?", a: "Yes, as a sample policy: add your request in the special request field and the team would confirm what is possible." },
      { q: "Are the prices on the website real?", a: "No. All prices are fictional demo prices intended to show how a real rate card would be presented." },
    ],
  },
  {
    category: "Check-in and Check-out",
    items: [
      { q: "What are the check-in and check-out times?", a: "Sample times are check-in from 3:00 PM and check-out by 11:00 AM." },
      { q: "Can I check in early or check out late?", a: "As a sample policy, early check-in and late check-out are subject to availability and can be requested in advance." },
      { q: "What do I need to bring at check-in?", a: "A valid photo ID and your enquiry reference (sample policy)." },
    ],
  },
  {
    category: "Dining",
    items: [
      { q: "Are dietary requirements catered for?", a: "In this sample policy, yes — please mention requirements in your enquiry so the kitchen can prepare in advance." },
      { q: "Do I need to reserve a table?", a: "Reservations are recommended for dinner and special evenings (sample policy)." },
      { q: "Are the menus on the website real?", a: "No. All menu items shown are demo examples and do not represent an actual menu." },
    ],
  },
  {
    category: "Experiences",
    items: [
      { q: "Are experiences included in the room rate?", a: "Sample policy: pool and fitness studio access are included. Spa treatments, guided walks and private celebrations are enquired and priced separately." },
      { q: "Can you arrange a private celebration?", a: "Yes, as a sample service. Send an enquiry describing the occasion, guest numbers and preferred date." },
      { q: "Are activities suitable for children?", a: "A selection of family-friendly activities is shown as sample content. Age guidelines would be confirmed by a real property." },
    ],
  },
  {
    category: "Cancellations",
    items: [
      { q: "What is the cancellation policy?", a: "This is a sample policy: free changes up to 7 days before arrival, after which charges may apply. A real property would publish its own policy." },
      { q: "How do I amend an enquiry?", a: "Contact the reservations team with your enquiry reference. In this demo no reference is stored." },
    ],
  },
  {
    category: "General Information",
    items: [
      { q: "Is this a real resort?", a: "No. LUXORA RESORTS is a demonstration brand and website. All names, details and contact information are fictional." },
      { q: "Is Wi-Fi available?", a: "Complimentary Wi-Fi is part of the sample amenity list." },
      { q: "Where are the photos from?", a: "Illustrative stock imagery from Pexels, used under its free licence. The photos do not depict a real property." },
    ],
  },
];

// ───────────────────────── Misc ─────────────────────────

export const values = [
  { title: "Genuine warmth", text: "Hospitality that feels personal, never performed. Every guest is welcomed as someone we have been expecting." },
  { title: "Quiet refinement", text: "Luxury expressed through texture, light, space and service — not excess." },
  { title: "Respect for place", text: "Design and operations that sit gently within the landscape and celebrate local character." },
  { title: "Attention to detail", text: "The small things — a warm towel, a handwritten note, a chair placed just so — shape the memory of a stay." },
];
