import test from 'node:test';
import assert from 'node:assert/strict';
import { getCatalog } from '../src/features/catalog/catalog-service';
import { getPackages, getPackageBySlug, getUpcomingTrips } from '../src/features/packages';
import { getDestinationBySlug } from '../src/features/destinations';
import { getBlogBySlug } from '../src/features/blogs';
import { submitEnquiry } from '../src/features/enquiries';
import { packageDtoSchema, mapPackage } from '../src/features/packages/schemas/package-dto';
import { readWishlist, saveWishlist } from '../src/features/wishlist';
import { createPanoramaCollections } from '../src/components/home/data/panoramic-campaigns';

test('mock services preserve catalogue records, unknown slugs and upcoming filters without networking', async () => {
  const original = globalThis.fetch;
  let requests = 0;
  globalThis.fetch = async () => { requests++; throw new Error('Demo must stay offline'); };
  try {
    const catalog = await getCatalog();
    assert.ok(catalog.packages.length >= 20);
    assert.equal(catalog.holidayPackages.length, catalog.holidayTrips.length);
    assert.deepEqual(await getPackages(), catalog.packages);
    const trip = catalog.packages[0];
    assert.deepEqual(await getPackageBySlug(trip.slug), trip);
    assert.equal(await getPackageBySlug('not-a-package'), undefined);
    assert.equal((await getDestinationBySlug(trip.destinationSlug))?.slug, trip.destinationSlug);
    assert.equal((await getBlogBySlug(catalog.blogs[0].slug))?.title, catalog.blogs[0].title);
    const rows = await getUpcomingTrips({ region: 'domestic', month: 'December', fromDate: '2026-12-01' });
    assert.ok(rows.length);
    assert.ok(rows.every(row => row.trip.region === 'domestic' && row.departure.date.startsWith('2026-12')));
    const result = await submitEnquiry({ fullName: 'Demo Traveller', email: 'traveller@example.test', mobile: '9876543210', destination: 'Kashmir', date: new Date(Date.now() + 86400000).toISOString().slice(0, 10), travellers: '2', budget: 'Under 15000', requirements: '' });
    assert.deepEqual(result, { mode: 'demo' });
    assert.equal(requests, 0);
  } finally { globalThis.fetch = original; }
});

test('package DTO mapping validates the contract and keeps UI names separate', async () => {
  const trip = (await getPackages())[0];
  const { destinationSlug, originalPrice, ...fields } = trip;
  const dto = packageDtoSchema.parse({ ...fields, destination_slug: destinationSlug, original_price: originalPrice });
  assert.deepEqual(mapPackage(dto), trip);
  assert.equal(packageDtoSchema.safeParse({ ...dto, departures: [{ date: 'bad-date', seats: -1 }] }).success, false);
});

test('wishlist storage tolerates corrupt values and keeps unique string IDs', () => {
  assert.deepEqual(readWishlist({ getItem: () => 'broken JSON' }), []);
  assert.deepEqual(readWishlist({ getItem: () => '["pkg-1",12,"pkg-1","holiday-2"]' }), ['pkg-1', 'holiday-2']);
  let saved = '';
  saveWishlist({ setItem: (_key, value) => { saved = value; } }, ['pkg-1']);
  assert.equal(saved, '["pkg-1"]');
  assert.doesNotThrow(() => saveWishlist({ setItem: () => { throw new Error('Storage blocked'); } }, []));
});

test('campaigns tolerate an empty backend collection without invented prices', () => {
  const campaigns = createPanoramaCollections([]);
  assert.ok(campaigns.backpacking.slides.every(slide => slide.price === undefined && slide.href.startsWith('/destinations/')));
});
