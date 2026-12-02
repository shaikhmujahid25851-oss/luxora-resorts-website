export interface Img {
  src: string;
  alt: string;
}

const i = (file: string, alt: string): Img => ({ src: `/images/${file}.jpg`, alt });

/** Central image catalogue — all files live in /public/images (illustrative stock photography). */
export const img = {
  heroPool: i("hero-pool", "Infinity pool curving toward a turquoise ocean horizon, with sun loungers and windswept palm trees"),
  poolCouple: i("pool-couple", "Two guests enjoying the coastline view from the edge of an infinity pool"),
  poolTrees: i("pool-trees", "Calm infinity pool reflecting the sky, with lush trees and the sea beyond"),
  poolPalms: i("pool-palms", "Resort pool lined with palm trees under a clear sky"),
  villasPool: i("resort-villas-pool", "Poolside sun loungers with villas and palm trees in the background"),
  aerial: i("resort-aerial", "Aerial view of a private villa and pool surrounded by tropical greenery"),
  path: i("resort-path", "Garden pathway leading through tropical landscape toward resort villas and the ocean"),
  sunset: i("resort-sunset", "Resort pool and palm trees at sunset with a colourful sky"),
  terrace: i("resort-terrace", "Covered terrace with sofas and an infinity pool overlooking the sea"),

  roomDeluxe: i("room-deluxe", "Elegant bedroom with a plush bed and soft seating area"),
  roomPremium: i("room-premium", "Bright, modern bedroom interior with refined furnishings and a view"),
  roomGardenView: i("room-garden-view", "Contemporary hotel room with a chandelier and large window"),
  roomSuite: i("room-suite", "Spacious suite bedroom in soft daylight with a made bed"),
  roomVilla: i("room-villa", "Private tropical villa set among palm trees"),
  roomDetail1: i("room-detail-1", "Hotel room with fresh towels on the bed and a bottle of wine"),
  roomDetail2: i("room-detail-2", "Spacious room with two comfortable twin beds"),
  roomDetail3: i("room-detail-3", "Stylish suite with a bed, mirrors and soft decorative details"),
  roomDetail4: i("room-detail-4", "Modern hotel room with stylish furniture and warm light fixtures"),

  spaMassage: i("spa-massage", "Therapist preparing massage oil beside a guest in a calm spa treatment room"),
  spaOils: i("spa-oils", "Aromatherapy oils, candle and massage tools arranged on a table"),
  spaCandles: i("spa-candles", "Lit candles, soft towels and fresh flowers in a spa setting"),
  spaRoom: i("spa-room", "Serene spa room with a folded towel and greenery"),
  spaRelax: i("spa-relax", "Tranquil spa relaxation room with calming products"),
  spaCandleBoard: i("spa-candle-board", "Single candle in a ceramic holder with plush towels"),

  diningSeafood: i("dining-seafood", "Artfully plated seafood dish"),
  diningRisotto: i("dining-risotto", "Shrimp risotto served with a glass of white wine"),
  diningCourse: i("dining-tokyo", "Elegantly plated fine dining courses on a restaurant table"),
  diningTable: i("dining-table", "Fine dining table with gourmet dishes and wine"),
  diningPlate: i("dining-plate", "Gourmet main course with sauce on a decorative plate"),
  breakfastBuffet: i("breakfast-buffet", "Breakfast display of fresh croissants and bread baskets"),
  breakfastCoffee: i("breakfast-coffee", "Coffee being poured beside fresh pastries at a breakfast table"),
  loungeCocktail: i("lounge-cocktail", "Cocktail glass on a softly lit bar counter"),
  loungeBar: i("lounge-bar", "Illuminated lounge bar with modern decor"),

  celebrationTable: i("celebration-table", "Table set with lit candles and glassware for a private celebration"),
  celebrationGarden: i("celebration-garden", "Candlelit dinner table in a garden setting"),
  celebrationCandles: i("celebration-candles", "Elegant candlelit table decorated with flowers"),

  natureForest: i("nature-forest", "Misty forest pathway lined with green trees"),
  naturePath: i("nature-path", "Quiet forest trail surrounded by tall trees and soft mist"),
  natureHike: i("nature-hike", "Hiker on a stone staircase through a foggy forest"),

  gym: i("fitness-gym", "Bright fitness studio with modern exercise equipment"),
  gymWeights: i("fitness-weights", "Fitness room with dumbbells and benches reflected in a mirror"),

  archWhite: i("arch-white", "White modern hotel building surrounded by palm trees under a blue sky"),
  archPool: i("arch-pool", "Modern resort architecture beside a swimming pool and palm trees"),
  archBalcony: i("arch-balcony", "Elegant white building with balconies and palm trees"),
};
