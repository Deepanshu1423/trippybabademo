import { packages } from './packages';
import { slugify } from '@/lib/utils';
import type { TravelPackage } from '@/types';

export type HolidayTrip = { trip: TravelPackage; artwork: string; group: 'north' | 'northeast' | 'south' | 'international' | 'treks'; girls?: boolean; biking?: boolean };
type Seed = [string, string, number, number, number, HolidayTrip['group'], string, string?, boolean?];
const seeds: Seed[] = [
  ['himachal', 'Himachal Backpacking Trip to Manali Kasol Jibhi', 7, 18500, 19500, 'north', 'himachal', 'Delhi'],
  ['himachal', 'All Girls Himachal Backpacking Trip Manali Kasol Jibhi', 7, 17500, 18500, 'north', 'all-girls', 'Delhi', true],
  ['himachal', 'Himachal Explorer Edition', 11, 35500, 37500, 'north', 'himachal-explorer', 'Delhi'],
  ['uttarakhand', 'Uttarakhand Explorer Edition', 10, 35000, 38000, 'north', 'uttarakhand-explorer', 'Delhi'],
  ['uttarakhand', 'Uttarakhand Backpacking Auli Chopta Rishikesh', 8, 21500, 22500, 'north', 'uttarakhand-backpacking', 'Delhi'],
  ['rajasthan', 'Rajasthan Backpacking to Jaipur Udaipur Jodhpur Jaisalmer', 8, 27500, 29500, 'north', 'rajasthan', 'Jaipur'],
  ['himachal', 'Himachal Backpacking Trip - Mcleodganj Triund Bir', 6, 14500, 15500, 'north', 'mcleodganj', 'Delhi'],
  ['spiti', 'Winter Spiti Trip', 9, 23000, 24000, 'north', 'spiti', 'Delhi'],
  ['spiti', 'Spiti Winter Expedition 4X4', 9, 40500, 42500, 'north', 'spiti-expedition', 'Delhi'],
  ['kashmir', 'Kashmir Winter Trip', 6, 25000, 26500, 'north', 'kashmir', 'Srinagar'],
  ['meghalaya', 'Meghalaya Backpacking - Offbeat Meghalaya Circuit', 9, 27500, 29500, 'northeast', 'meghalaya-offbeat', 'Guwahati'],
  ['meghalaya', 'Tawang Winter Road Trip', 7, 22500, 24500, 'northeast', 'tawang', 'Guwahati'],
  ['kerala', 'Kerala Backpacking - Munnar Thekkady Alleppey Varkala', 8, 24500, 26500, 'south', 'kerala', 'Cochin'],
  ['andaman', 'Andaman Backpacking - Port Blair Havelock Neil Island', 6, 46000, 48000, 'south', 'andaman', 'Port Blair'],
  ['bali', 'Bali with Gili Islands', 8, 55900, 58900, 'international', 'bali-gili', 'Denpasar'],
  ['thailand', 'Thailand Christmas & New Year Escape', 7, 49900, 52900, 'international', 'thailand', 'Phuket'],
  ['bhutan', 'Bhutan Backpacking Trip', 7, 39500, 42500, 'international', 'bhutan', 'Bagdogra'],
  ['bali', 'Bali New Year Island Adventure', 7, 48900, 51900, 'international', 'bali', 'Denpasar'],
  ['vietnam', 'Vietnam Christmas & New Year Trip', 8, 59900, 62900, 'international', 'vietnam', 'Hanoi'],
  ['uttarakhand', 'Kedarkantha Winter Trek', 6, 9500, 10500, 'treks', 'kedarkantha', 'Dehradun'],
  ['uttarakhand', 'Dayara Bugyal Snow Trek', 6, 10500, 11500, 'treks', 'dayara-bugyal', 'Dehradun'],
  ['uttarakhand', 'Kuari Pass Winter Trek', 6, 11500, 12500, 'treks', 'kuari-pass', 'Rishikesh'],
  ['uttarakhand', 'Brahmatal Winter Trek', 6, 10500, 11500, 'treks', 'brahmatal', 'Rishikesh'],
];

export const holidayTrips: HolidayTrip[] = seeds.map(([destination, title, duration, price, originalPrice, group, art, start, girls], index) => {
  const base = packages.find(p => p.destinationSlug === destination)!;
  const itinerary = Array.from({ length: duration }, (_, i) => ({
    day: i + 1,
    title: i === 0 ? `Welcome to ${start}` : i === duration - 1 ? `Journey home from ${base.destination}` : base.itinerary[Math.min(i, base.itinerary.length - 2)].title,
    description: i === duration - 1 ? 'Breakfast, check-out and the return transfer complete this sample itinerary. Confirm the final schedule and inclusions with your trip planner.' : base.itinerary[Math.min(i, base.itinerary.length - 1)].description,
  }));
  return { artwork: `/images/seasonal/poster-${art}.webp`, group, girls, biking: art === 'spiti-expedition' || art === 'spiti', trip: {
    ...base, id: `holiday-${index + 1}`, slug: slugify(title), title, duration, price, originalPrice,
    start: start || base.start, end: start || base.end,
    category: girls ? 'All Girls Trips' : group === 'treks' ? 'Himalayan Treks' : group === 'international' ? 'International Trips' : 'Backpacking Trips',
    months: ['December', 'January'], departures: [{ date: '2026-12-24', seats: 10 }, { date: '2026-12-29', seats: 10 }],
    images: [base.images[0], ...base.images.slice(1)], itinerary,
    description: `${base.destination} for the festive season: snowy trails, new places and good company. ${base.description} Christmas and New Year experiences vary by departure; this is a sample holiday collection, with final inclusions confirmed in your quote.`,
  } };
});
export const holidayPackages = holidayTrips.map(item => item.trip);
