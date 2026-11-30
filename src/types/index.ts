export type Region = 'domestic' | 'international';
export type TravelPackage = {
  id: string; slug: string; title: string; destination: string; destinationSlug: string;
  region: Region; category: string; duration: number; originalPrice: number; price: number;
  images: string[]; description: string; highlights: string[];
  itinerary: { day: number; title: string; description: string }[];
  inclusions: string[]; exclusions: string[]; departures: { date: string; seats: number }[];
  start: string; end: string; months: string[]; badge: string;
};
export type Destination = { name: string; slug: string; region: Region; image: string; mood: string; description: string };
export type Blog = { slug: string; title: string; category: string; image: string; excerpt: string; readTime: string; paragraphs: { title: string; text: string }[] };
