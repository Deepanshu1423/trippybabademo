import type { TravelPackage } from '@/types';
import { destinations } from './destinations';
import { slugify } from '@/lib/utils';
export const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const categories = [
  { name: 'Backpacking Trips', image: 'himachal', short: 'Backpacking' },
  { name: 'International Trips', image: 'bali', short: 'International' },
  { name: 'Domestic Trips', image: 'kashmir', short: 'Domestic' },
  { name: 'Weekend Getaways', image: 'goa', short: 'Weekend escapes' },
  { name: 'Himalayan Treks', image: 'adventure', short: 'Himalayan treks' },
  { name: 'Road Trips', image: 'ladakh', short: 'Road trips' },
  { name: 'Honeymoon Packages', image: 'maldives', short: 'Honeymoon' },
  { name: 'All Girls Trips', image: 'community', short: 'All girls trips' },
  { name: 'Customized Tours', image: 'kerala', short: 'Just your way' },
];
type Seed = [string, string, number, number, string, string[], string[]];
const seeds: Seed[] = [
  ['kashmir', 'Kashmir: A Little Piece of Paradise', 6, 15999, 'Domestic Trips', ['Srinagar', 'Gulmarg', 'Pahalgam'], ['Dal Lake shikara ride', 'Gulmarg valley walk', 'Pahalgam riverside afternoon']],
  ['bali', 'Bali: Beyond the Ordinary', 7, 32999, 'International Trips', ['Denpasar', 'Ubud', 'Nusa Penida'], ['Ubud rice terrace walk', 'Nusa Penida island day', 'Uluwatu sunset']],
  ['himachal', 'Manali & Kasol: Mountain Calling', 6, 8999, 'Backpacking Trips', ['Delhi', 'Manali', 'Kasol'], ['Old Manali café trail', 'Solang Valley landscapes', 'Parvati Valley village walk']],
  ['thailand', 'Thailand: A Tropical State of Mind', 6, 26999, 'International Trips', ['Phuket', 'Phi Phi', 'Krabi'], ['Phi Phi island excursion', 'Krabi beach day', 'Phuket old town walk']],
  ['spiti', 'Spiti Valley: The Great Escape', 8, 18999, 'Road Trips', ['Shimla', 'Kalpa', 'Kaza', 'Shimla'], ['Key Monastery visit', 'Chicham Bridge drive', 'Kibber village walk']],
  ['ladakh', 'Ladakh: Roads to Remember', 7, 22999, 'Road Trips', ['Leh', 'Nubra', 'Pangong', 'Leh'], ['Nubra Valley landscapes', 'Pangong Lake overnight', 'Leh heritage walk']],
  ['meghalaya', 'Meghalaya: Into the Clouds', 6, 17999, 'Backpacking Trips', ['Guwahati', 'Shillong', 'Cherrapunji'], ['Living root bridge trail', 'Dawki riverside visit', 'Shillong local market']],
  ['kerala', 'Kerala: Backwaters & Beautiful Days', 6, 14999, 'Domestic Trips', ['Kochi', 'Munnar', 'Alleppey'], ['Munnar tea garden walk', 'Backwater houseboat stay', 'Fort Kochi neighbourhoods']],
  ['goa', 'Goa: A Well-deserved Pause', 4, 7999, 'Weekend Getaways', ['Goa', 'North Goa', 'South Goa'], ['Fontainhas walking trail', 'Coastal café afternoons', 'South Goa beach time']],
  ['rajasthan', 'Rajasthan: Colours of the Desert', 7, 16999, 'Domestic Trips', ['Jaipur', 'Jodhpur', 'Jaisalmer'], ['Amber Fort visit', 'Jodhpur blue city walk', 'Thar desert evening']],
  ['andaman', 'Andaman: Somewhere in the Blue', 6, 23999, 'Honeymoon Packages', ['Port Blair', 'Havelock', 'Neil Island'], ['Radhanagar beach sunset', 'Island ferry experience', 'Neil Island coastal walks']],
  ['uttarakhand', 'Rishikesh: A Riverside Weekend', 3, 5999, 'Weekend Getaways', ['Delhi', 'Rishikesh', 'Delhi'], ['Ganga riverside walk', 'Guided forest trail', 'Riverside camp evening']],
  ['vietnam', 'Vietnam: Stories around Every Corner', 7, 38999, 'International Trips', ['Hanoi', 'Ha Long', 'Hoi An'], ['Hanoi old quarter trail', 'Ha Long Bay boat day', 'Hoi An lantern evening']],
  ['dubai', 'Dubai: City Lights & Desert Nights', 5, 35999, 'International Trips', ['Dubai', 'Al Fahidi', 'Dubai'], ['Al Fahidi heritage walk', 'Desert landscape excursion', 'Dubai Creek boat ride']],
  ['singapore', 'Singapore: The Curious City', 5, 42999, 'International Trips', ['Singapore', 'Sentosa', 'Singapore'], ['Gardens by the Bay', 'Neighbourhood food trail', 'Sentosa island afternoon']],
  ['bhutan', 'Bhutan: Happiness along the Way', 7, 28999, 'Backpacking Trips', ['Paro', 'Thimphu', 'Punakha'], ['Punakha valley visit', 'Thimphu heritage walk', 'Paro mountain trails']],
  ['maldives', 'Maldives: Your Own Shade of Blue', 5, 45999, 'Honeymoon Packages', ['Malé', 'Local island', 'Malé'], ['Lagoon swimming time', 'Local island exploration', 'Ocean sunset cruise']],
  ['malaysia', 'Malaysia: City, Culture & Coast', 6, 29999, 'International Trips', ['Kuala Lumpur', 'Penang', 'Langkawi'], ['Kuala Lumpur city trail', 'George Town street art', 'Langkawi beach afternoon']],
  ['uttarakhand', 'Chopta & Tungnath: Above the Everyday', 5, 9999, 'Himalayan Treks', ['Rishikesh', 'Chopta', 'Rishikesh'], ['Guided Tungnath trail', 'Forest camping experience', 'Himalayan sunrise views']],
  ['himachal', 'Triund: A Weekend under the Stars', 3, 6499, 'Himalayan Treks', ['Dharamshala', 'McLeod Ganj', 'Triund'], ['Guided Triund trek', 'Mountain camp evening', 'McLeod Ganj café time']],
  ['bali', 'Bali Together: An All Girls Escape', 7, 34999, 'All Girls Trips', ['Denpasar', 'Ubud', 'Canggu'], ['Small group island adventure', 'Ubud art market', 'Canggu sunset evening']],
  ['meghalaya', 'Meghalaya: Girls on the Go', 6, 18999, 'All Girls Trips', ['Guwahati', 'Shillong', 'Dawki'], ['Guided waterfall trails', 'Shillong café afternoon', 'Dawki riverside picnic']],
  ['kerala', 'Kerala: Your Journey, Your Pace', 7, 21999, 'Customized Tours', ['Kochi', 'Munnar', 'Kumarakom'], ['Flexible sightseeing days', 'Tea estate experience', 'A quiet backwater stay']],
  ['kashmir', 'Kashmir for Two: A Mountain Love Story', 7, 24999, 'Honeymoon Packages', ['Srinagar', 'Pahalgam', 'Gulmarg'], ['Houseboat evening', 'Private valley sightseeing', 'Unhurried mountain mornings']],
];
export const packages: TravelPackage[] = seeds.map(([slug, title, duration, price, category, route, highlights], index) => {
  const destination = destinations.find(d => d.slug === slug)!;
  const stops = [...route];
  const summerRoute = ['ladakh', 'spiti'].includes(slug) || (slug === 'uttarakhand' && title.includes('Chopta'));
  const travelMonths = summerRoute ? ['March', 'April', 'May', 'June', 'September', 'October'] : ['November', 'December', 'January', 'February', 'March', 'April'];
  const departureDates = summerRoute ? ['2027-03-13', '2027-04-10', '2027-05-15', '2027-06-12', '2027-09-11', '2027-10-09'] : ['2026-11-28', '2026-12-12', '2026-12-26', '2027-01-16', '2027-02-13', '2027-03-13'];
  return {
    id: `tb-${index + 1}`, slug: slugify(title), title, destination: destination.name, destinationSlug: slug,
    region: destination.region, category, duration, price, originalPrice: price + (destination.region === 'international' ? 7000 : 4000),
    images: [destination.image, `/images/destinations/${slug === 'bali' ? 'thailand' : slug === 'kashmir' ? 'himachal' : 'adventure'}.jpg`, '/images/hero-mountains.jpg'],
    description: `${destination.description} This ${duration}-day sample itinerary brings together ${highlights.map(h => h.toLowerCase()).join(', ')}, with time to explore at your own pace.`,
    highlights, itinerary: Array.from({ length: duration }, (_, day) => ({
      day: day + 1,
      title: day === 0 ? `Welcome to ${stops[0]}` : day === duration - 1 ? `Until next time, ${destination.name}` : `${stops[Math.min(Math.floor(day * stops.length / duration), stops.length - 1)]}: ${highlights[(day - 1) % highlights.length]}`,
      description: day === 0 ? `Arrive at ${stops[0]}, meet your trip coordinator and settle into your stay. Enjoy a relaxed orientation and a free evening to explore nearby.` : day === duration - 1 ? `Enjoy breakfast, check out and transfer to ${stops[stops.length - 1]}. Your demo journey ends here; onward travel is not included.` : `After breakfast, head out for ${highlights[(day - 1) % highlights.length].toLowerCase()}. Your coordinator will share the route and timings. Return to your stay with a little free time before dinner. Activities depend on local conditions.`,
    })),
    inclusions: ['Accommodation in twin-sharing rooms', 'Daily breakfast at the stay', 'Transfers mentioned in the itinerary', 'Local trip coordination', 'Sightseeing as specified'],
    exclusions: ['Flights and travel to the starting point', 'Visa fees and travel insurance', 'Meals not mentioned in inclusions', 'Personal expenses and optional activities', 'Applicable taxes; final quote to confirm'],
    departures: departureDates.map((date, j) => ({ date, seats: (index + j * 3) % 15 })),
    start: stops[0], end: stops[stops.length - 1],
    months: travelMonths,
    badge: index === 0 ? 'Bestseller' : index === 1 ? 'Island favourite' : index === 2 ? 'Community pick' : index === 3 ? 'Trending' : index % 3 === 0 ? 'Bestseller' : 'Curated escape',
  };
});
