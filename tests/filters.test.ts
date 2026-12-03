import { months } from '../src/config/travel';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { packages } from '../src/features/packages/data/packages';
import { destinations } from '../src/features/destinations/data/destinations';
import { defaultFilters, filterPackages } from '../src/features/packages/utils/filters';

test('package catalogue and local photos cover every destination', () => {
  assert.ok(packages.length >= 24);
  assert.equal(new Set(packages.map(p => p.slug)).size, packages.length);
  for (const destination of destinations) assert.ok(packages.some(p => p.destinationSlug === destination.slug));
  for (const trip of packages) {
    assert.equal(trip.itinerary.length, trip.duration);
    for (const src of trip.images) assert.ok(existsSync(`public${src}`), src);
    for (const departure of trip.departures) assert.ok(trip.months.includes(months[Number(departure.date.slice(5, 7)) - 1]));
  }
});
test('search combines destination, budget, duration and season', () => {
  const results = filterPackages(packages, { ...defaultFilters, destination: '  KASHMIR ', maxPrice: 20000, month: 'December', duration: 'medium' });
  assert.equal(results.length, 1);
  assert.equal(results[0].destinationSlug, 'kashmir');
  assert.equal(filterPackages(packages, { ...defaultFilters, destination: 'no such place' }).length, 0);
});
test('region categories and price sorting work together', () => {
  const results = filterPackages(packages, { ...defaultFilters, category: 'International Trips', sort: 'price-desc' });
  assert.ok(results.length > 1);
  assert.ok(results.every(p => p.region === 'international'));
  assert.ok(results.every((p, i) => i === 0 || results[i - 1].price >= p.price));
  const girls = filterPackages(packages, { ...defaultFilters, region: 'domestic', category: 'All Girls Trips' });
  assert.equal(girls.length, 1);
  assert.equal(girls[0].destinationSlug, 'meghalaya');
});
