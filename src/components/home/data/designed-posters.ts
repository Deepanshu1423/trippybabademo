/** Original, people-free editorial artwork; each collection has distinct designs. */
export const upcomingFeaturedIds = ['holiday-14', 'holiday-8', 'holiday-9', 'holiday-3'];
export const bestsellerFeaturedIds = ['holiday-6', 'holiday-9', 'holiday-10', 'holiday-11'];

const artworks: Record<string, string> = {
  'seasonal:tb-1': 'seasonal-kashmir',
  'seasonal:tb-3': 'seasonal-himachal',
  'seasonal:tb-10': 'seasonal-rajasthan',
  'seasonal:tb-12': 'seasonal-rishikesh',
  'backpacking:holiday-10': 'backpacking-kashmir',
  'backpacking:holiday-11': 'backpacking-meghalaya',
  'backpacking:holiday-13': 'backpacking-kerala',
  'backpacking:holiday-14': 'backpacking-andaman',
  'treks:holiday-20': 'treks-kedarkantha',
  'treks:holiday-21': 'treks-dayara-bugyal',
  'treks:holiday-22': 'treks-kuari-pass',
  'treks:holiday-23': 'treks-brahmatal',
  'upcoming:holiday-14': 'upcoming-andaman',
  'upcoming:holiday-8': 'upcoming-winter-spiti',
  'upcoming:holiday-9': 'upcoming-spiti-expedition',
  'upcoming:holiday-3': 'upcoming-himachal-explorer',
  'bestsellers:holiday-6': 'bestsellers-rajasthan',
  'bestsellers:holiday-9': 'bestsellers-spiti-expedition',
  'bestsellers:holiday-10': 'bestsellers-kashmir',
  'bestsellers:holiday-11': 'bestsellers-meghalaya',
};

export function designedPoster(collection: string, id: string) {
  const key = artworks[`${collection}:${id}`];
  return key ? `/images/home/posters/${key}.webp` : undefined;
}
