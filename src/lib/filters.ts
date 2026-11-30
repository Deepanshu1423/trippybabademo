import type { TravelPackage } from '@/types';
export type Filters = { destination: string; region: string; month: string; category: string; maxPrice: number; duration: string; sort: string };
export const defaultFilters: Filters = { destination: '', region: '', month: '', category: '', maxPrice: 60000, duration: '', sort: 'recommended' };
export function filterPackages(data: TravelPackage[], filters: Filters) {
  return data.filter(p => {
    const term = filters.destination.toLowerCase().trim();
    return (!term || `${p.destination} ${p.destinationSlug} ${p.title}`.toLowerCase().includes(term))
      && (!filters.region || p.region === filters.region)
      && (!filters.month || p.months.includes(filters.month))
      && (!filters.category || (filters.category === 'International Trips' ? p.region === 'international' : filters.category === 'Domestic Trips' ? p.region === 'domestic' : p.category === filters.category))
      && p.price <= filters.maxPrice
      && (!filters.duration || (filters.duration === 'short' ? p.duration <= 4 : filters.duration === 'medium' ? p.duration >= 5 && p.duration <= 6 : p.duration >= 7));
  }).sort((a, b) => filters.sort === 'price-asc' ? a.price - b.price : filters.sort === 'price-desc' ? b.price - a.price : Number(a.id.slice(3)) - Number(b.id.slice(3)));
}
