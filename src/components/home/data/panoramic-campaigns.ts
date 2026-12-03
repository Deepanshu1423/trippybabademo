import type { HolidayTrip } from '@/features/packages/types';

export type PanoramaSlide = {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  eyebrow?: string;
  accent?: string;
  href?: string;
  enquiry?: string;
  price?: number;
  cta: string;
  alt: string;
};

export function createPanoramaCollections(holidayTrips: HolidayTrip[]) {
  const destinationOffer = (destination: string) => holidayTrips.find(item => item.trip.destinationSlug === destination && item.artwork.endsWith(`poster-${destination === 'meghalaya' ? 'meghalaya-offbeat' : destination}.webp`))?.trip;
  const kerala = destinationOffer('kerala');
  const andaman = destinationOffer('andaman');
  const meghalaya = destinationOffer('meghalaya');

  return {
    seasonal: {
      label: 'Seasonal travel offers', className: 'campaign-wrap',
      slides: [
        { id: 'winter-panorama', label: 'winter campaign', title: 'India’s best winter', subtitle: 'Backpacking trips', href: '/christmas-new-year', cta: 'View all trips', alt: 'Original winter panorama with snowy mountains, expedition equipment and curved temple, Buddha and camel destination panels' },
        { id: 'island-panorama', label: 'tropical campaign', title: 'A little further.', subtitle: 'A little bluer.', eyebrow: 'THE ISLAND COLLECTION', accent: 'Turquoise water. Slow island days. A little more you.', href: '/destinations/andaman', cta: 'Explore island escapes', alt: 'Original turquoise island panorama with a white sand beach, palms and an empty wooden boat' },
      ],
    },
    packages: {
      label: 'Explore travel collections', className: 'package-campaigns',
      slides: [
        { id: 'planning-panorama', label: 'Personal travel planning', title: 'Travel now.', subtitle: 'Plan smarter!', accent: 'Your next adventure, built around your budget.', href: '/customized-trips', cta: 'Plan my trip', alt: 'Blue and white travel scrapbook with three destination photographs, a compass and travel equipment' },
        { id: 'india-panorama', label: 'India tour packages', title: 'India tour packages', subtitle: 'North India · South India · North East India', accent: 'Experience India, your way.', href: '/packages/domestic', cta: 'View all India packages', alt: 'Original ivory paper panorama of Indian palaces, temples and Himalayan monasteries' },
        { id: 'international-panorama', label: 'International tour packages', title: 'International', subtitle: 'Tour Packages', accent: 'Bali · Thailand · Vietnam · Singapore · Malaysia · Maldives · Bhutan', href: '/packages/international', cta: 'View international packages', alt: 'Original cyan international panorama with an unbranded airplane and Singapore, Bali and Bhutan destination photographs' },
      ],
    },
    backpacking: {
      label: 'Backpacking destination offers', className: 'backpacking-campaigns',
      slides: [
        { id: 'kerala-panorama', label: 'Kerala backpacking poster', title: 'Kerala', eyebrow: 'God’s Own Country', subtitle: kerala ? `${kerala.duration} days backpacking trip` : 'Backpacking trip', price: kerala?.price, href: kerala ? `/christmas-new-year/${kerala.slug}` : '/destinations/kerala', cta: 'View itinerary', alt: 'Original Kerala cultural panorama with a Kathakali ceremonial craft display, flowing red silk, a traditional houseboat and an Asian elephant' },
        { id: 'andaman-panorama', label: 'Andaman backpacking poster', title: 'Andaman', eyebrow: andaman ? `${andaman.duration} days backpacking trip` : 'Island backpacking', subtitle: 'Countless shades of blue & you', price: andaman?.price, href: andaman ? `/christmas-new-year/${andaman.slug}` : '/destinations/andaman', cta: 'View itinerary', alt: 'Original aerial Andaman panorama with a white beach, emerald island, jetty and empty white yachts' },
        { id: 'meghalaya-panorama', label: 'Meghalaya backpacking poster', title: 'Meghalaya’s', eyebrow: 'Explore', subtitle: 'Best kept secrets', accent: meghalaya ? `${meghalaya.duration} days of offbeat Meghalaya exploration` : 'Offbeat Meghalaya exploration', price: meghalaya?.price, href: meghalaya ? `/christmas-new-year/${meghalaya.slug}` : '/destinations/meghalaya', cta: 'View itinerary', alt: 'Original Meghalaya river gorge panorama with lush forest, sunlit limestone cliffs and clear emerald water' },
      ],
    },
    treks: {
      label: 'Himalayan trekking adventures', className: 'home-trek-campaign',
      slides: [
        { id: 'annapurna-panorama', label: 'Annapurna Base Camp poster', title: 'Annapurna Base Camp', eyebrow: '9 days trek · Pokhara to Pokhara', subtitle: 'Where the glacier meets the sky at 4,130 m.', enquiry: 'Annapurna Base Camp', cta: 'Book now', alt: 'Original Annapurna base camp panorama with snowy Himalayan peaks, an empty alpine trail, stone cairn and prayer flags' },
        { id: 'sandakphu-panorama', label: 'Sandakphu Trek poster', title: 'Sandakphu Trek', eyebrow: '7 days trek · NJP to NJP', subtitle: 'One trek. Views of four mighty 8,000 m peaks.', enquiry: 'Sandakphu Trek', cta: 'Book now', alt: 'Original Sandakphu sunrise panorama with warm orange alpenglow on the Kanchenjunga massif and deep blue Himalayan ridges' },
        { id: 'everest-panorama', label: 'Everest Base Camp poster', title: 'Everest Base Camp', subtitle: '14 days trek · 17,600 feet · Kathmandu to Kathmandu', enquiry: 'Everest Base Camp', cta: 'Book now', alt: 'Original Everest base camp approach panorama with snowy Khumbu peaks, rocky glacier valley, a small orange trail marker and prayer flags' },
      ],
    },
  } satisfies Record<string, { label: string; className: string; slides: PanoramaSlide[] }>;

}
export type PanoramaCollection = keyof ReturnType<typeof createPanoramaCollections>;
