import rawCatalog from './catalog.json';

export type HoneymoonTour = {
  slug: string; title: string; destination: string; image: string; nights: number; price: number;
  route: string; region: 'domestic' | 'international'; bestseller?: boolean; originalPrice?: number; hasArtwork?: boolean;
};

type Catalog = { domestic: Record<string, HoneymoonTour[]>; international: Record<string, HoneymoonTour[]>; easyEscapes: Record<string, HoneymoonTour[]>; recommended: HoneymoonTour[]; destinationImages: Record<string, string> };
const catalog = rawCatalog as Catalog;
export const himachalTours = catalog.domestic.Himachal;
export const recommendedTours = catalog.recommended;
export const easyEscapeTours = catalog.easyEscapes;
export const indiaDestinations = Object.keys(catalog.domestic);
export const internationalDestinations = Object.keys(catalog.international);
export const destinationImages = catalog.destinationImages;
export function destinationTours(name: string): HoneymoonTour[] {
  return catalog.domestic[name] || catalog.international[name] || catalog.easyEscapes[name] || [];
}
export const allHoneymoonTours = [...new Map([...Object.values(catalog.domestic).flat(), ...Object.values(catalog.international).flat(), ...Object.values(catalog.easyEscapes).flat(), ...recommendedTours].map(tour => [tour.slug, tour])).values()];

export const honeymoonFaqs = [
  ['What is included in a honeymoon tour package?', 'Your personalised quote sets out your stays, transfers, meals and sightseeing. You can request private experiences, a candlelight dinner or room decorations when we plan your trip.'],
  ['How much does a honeymoon package cost?', 'The sample starting prices on this page help you compare options. Your final quote depends on dates, hotels, duration, flights and the experiences you choose.'],
  ['Which honeymoon destination should we choose?', 'Choose the kind of days you enjoy together: Kashmir and Himachal for mountain views, Kerala for backwaters, or Bali, Andaman and Mauritius for island time.'],
  ['Can I customise my honeymoon package and itinerary?', 'Yes. Tell us your dates, preferred pace, budget and wish list. You can request different hotels, extra nights, private transfers and activities.'],
  ['Do honeymoon packages include flights and airport transfers?', 'Inclusions vary between itineraries. Check your personalised quote for airport transfers and flights; ask for them to be added when you enquire.'],
  ['How many days should we plan for our honeymoon?', 'Five to seven days gives you time to enjoy a destination without rushing. A longer trip works well if you want to combine islands or cities.'],
  ['When should we start planning?', 'Start once you know your preferred dates, especially if a particular hotel or private villa is on your wish list. We can help compare the options available for your trip.'],
  ['Can we include a surprise for our partner?', 'Share your idea in the enquiry form. We can help explore options such as a sunset dinner, a special stay or a relaxed day planned around your interests.'],
];
