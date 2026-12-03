import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { TravelPackage } from '../src/types';
import { downloadTripDocument } from '../src/features/packages/utils/trip-download';

const trip: TravelPackage = {
  id: 'holiday-test', slug: 'snowy-mountains', title: 'Snowy Mountains: Café (winter) \\ trails',
  destination: 'Himachal', destinationSlug: 'himachal', region: 'domestic', category: 'Backpacking',
  duration: 3, originalPrice: 15000, price: 12000, images: [], description: 'Fresh snow, mountain walks and a warm café.',
  highlights: ['A snowy mountain trail', 'A riverside afternoon'],
  itinerary: [
    { day: 1, title: 'Arrival', description: 'Arrive and check in to your sample accommodation.' },
    { day: 2, title: 'Alpine discovery', description: 'Explore a mountain trail and visit a local market.' },
    { day: 3, title: 'Homeward journey', description: 'Leave after breakfast and travel home.' },
  ],
  inclusions: ['Accommodation on a twin-sharing basis', 'Local transfers'], exclusions: ['Personal expenses', 'Applicable taxes'],
  departures: [{ date: '2026-12-24', seats: 10 }], start: 'Delhi', end: 'Manali', months: ['December'], badge: 'Winter',
};

function pdfText(pdf: string) {
  return Array.from(pdf.matchAll(/\(((?:\\.|[^\\)])*)\) Tj/g), match => match[1].replace(/\\([\\()])/g, '$1')).join(' ');
}

test('default text download keeps the itinerary filename, complete data and chosen preferences', async () => {
  const document = downloadTripDocument(trip, { departure: '2026-12-29', occupancy: 'Triple sharing', edition: 'Christmas special' });
  assert.equal(document.filename, 'snowy-mountains-itinerary.txt');
  assert.equal(document.blob.type, 'text/plain;charset=utf-8');
  const text = await document.blob.text();
  for (const expected of [trip.title, trip.description, '29 Dec 2026', 'Triple sharing', 'Christmas special', '₹12,000', 'NOT A BOOKING CONFIRMATION', ...trip.highlights, ...trip.inclusions, ...trip.exclusions]) assert.ok(text.includes(expected), expected);
  for (const day of trip.itinerary) { assert.ok(text.includes(day.title)); assert.ok(text.includes(day.description)); }
});

test('PDF paginates the complete trip and has valid object offsets, stream lengths and trailer', async () => {
  const longTrip = { ...trip, itinerary: Array.from({ length: 25 }, (_, index) => ({ day: index + 1, title: `Unique journey ${index + 1}`, description: `${trip.description} ${'A complete description with scenic mountain views and time to explore. '.repeat(15)}` })) };
  const document = downloadTripDocument(longTrip, { format: 'pdf', departure: '2026-12-29', occupancy: 'Twin sharing', edition: 'New Year' });
  assert.equal(document.filename, 'snowy-mountains-itinerary.pdf');
  assert.equal(document.blob.type, 'application/pdf');
  const pdf = await document.blob.text();
  assert.ok(pdf.startsWith('%PDF-1.4\n'));
  assert.match(pdf, /%%EOF\n$/);
  assert.doesNotMatch(pdf, /[^\x00-\x7f]/);
  const pageCount = Number(pdf.match(/\/Type \/Pages \/Count (\d+)/)?.[1]);
  assert.ok(pageCount > 1);
  assert.equal(Array.from(pdf.matchAll(/\/Type \/Page\b/g)).length, pageCount);
  const text = pdfText(pdf);
  for (const expected of ['Cafe (winter) \\ trails', 'INR 12,000', '29 Dec 2026', 'Twin sharing', 'New Year', 'NOT A BOOKING CONFIRMATION', ...trip.inclusions, ...trip.exclusions]) assert.ok(text.includes(expected), expected);
  for (const day of longTrip.itinerary) assert.ok(text.includes(day.title), day.title);
  assert.ok(text.includes(`Page ${pageCount} of ${pageCount}`));
  const startxref = Number(pdf.match(/startxref\n(\d+)\n%%EOF/)?.[1]);
  const xref = pdf.slice(startxref).split('\n');
  assert.equal(xref[0], 'xref');
  const objectCount = Number(xref[1].split(' ')[1]);
  assert.equal(xref[2], '0000000000 65535 f ');
  for (let id = 1; id < objectCount; id++) {
    const offset = Number(xref[id + 2].slice(0, 10));
    assert.ok(pdf.slice(offset).startsWith(`${id} 0 obj\n`), `xref for object ${id}`);
  }
  for (const stream of pdf.matchAll(/<< \/Length (\d+) >>\nstream\n([\s\S]*?)endstream/g)) assert.equal(Buffer.byteLength(stream[2], 'ascii'), Number(stream[1]));
  assert.match(pdf.slice(startxref), new RegExp(`/Size ${objectCount} /Root 1 0 R /Info ${objectCount - 1} 0 R`));
});

test('stays PDF uses supplied accommodation details and states what needs confirmation', async () => {
  const document = downloadTripDocument(trip, { kind: 'stays', format: 'pdf', occupancy: 'Private room' });
  assert.equal(document.filename, 'snowy-mountains-stays.pdf');
  const text = pdfText(await document.blob.text());
  assert.ok(text.includes('SAMPLE STAYS'));
  assert.ok(text.includes('Accommodation on a twin-sharing basis'));
  assert.ok(text.includes('Arrive and check in to your sample accommodation.'));
  assert.ok(text.includes('Hotel and property names, addresses, room categories and confirmed stay allocations are not provided'));
  assert.ok(text.includes('Private room'));
  assert.ok(text.includes('preference only'));
  assert.ok(!text.includes('Alpine discovery'));
  const empty = downloadTripDocument({ ...trip, departures: [], inclusions: [], itinerary: [] }, { kind: 'stays' });
  assert.match(await empty.blob.text(), /No accommodation-specific inclusions have been supplied/);
});
