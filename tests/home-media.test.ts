import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { bestsellerFeaturedIds, designedPoster, upcomingFeaturedIds } from '../src/components/home/data/designed-posters';
import { holidayTrips } from '../src/features/packages/data/seasonal';
import { createPanoramaCollections, type PanoramaSlide } from '../src/components/home/data/panoramic-campaigns';
import sharp from 'sharp';
const panoramaCollections = createPanoramaCollections(holidayTrips);

test('homepage placements use distinct image files and never repeat identical photo bytes', () => {
  const assignments: Record<string, string> = JSON.parse(readFileSync('src/config/home-media.json', 'utf8'));
  const paths = Object.values(assignments);
  assert.ok(paths.length >= 120);
  assert.equal(new Set(paths).size, paths.length, 'Every homepage placement needs its own image');
  const hashes = new Map<string, string>();
  for (const [placement, path] of Object.entries(assignments)) {
    const hash = createHash('sha256').update(readFileSync(`public${path}`)).digest('hex');
    assert.ok(!hashes.has(hash), `${placement} repeats ${hashes.get(hash)}`);
    hashes.set(hash, placement);
  }
});

test('homepage does not reuse cropped or edited aliases of the same source photo', () => {
  const sources = JSON.parse(readFileSync('public/images/home/credits.json', 'utf8')) as Record<string, { title: string }>;
  const canonical = (title: string) => title.toLowerCase().replace(/\((?:crop|edit|pano)[^)]*\)/g, '').replace(/[^a-z0-9]/g, '');
  const photos = new Map<string, string>();
  for (const [placement, source] of Object.entries(sources)) {
    const key = canonical(source.title);
    assert.ok(!photos.has(key), `${placement} repeats the source photo used at ${photos.get(key)}`);
    photos.set(key, placement);
  }
});

test('featured poster artwork is unique and points to real bookable catalogue records', () => {
  const hashes = new Set<string>();
  for (const [collection, ids] of [['upcoming', upcomingFeaturedIds], ['bestsellers', bestsellerFeaturedIds]] as const) {
    assert.equal(ids.length, 4);
    for (const id of ids) {
      const trip = holidayTrips.find(item => item.trip.id === id)?.trip;
      assert.ok(trip?.slug, `${id} needs a matching trip detail route`);
      const path = designedPoster(collection, id);
      assert.ok(path, `${collection}:${id} needs a poster`);
      const hash = createHash('sha256').update(readFileSync(`public${path}`)).digest('hex');
      assert.ok(!hashes.has(hash), 'The two collections must not repeat artwork');
      hashes.add(hash);
    }
  }
  for (const name of ['plan-smarter', 'india-tour-collage', 'international-tour-collage']) {
    const hash = createHash('sha256').update(readFileSync(`public/images/home/campaigns/${name}.webp`)).digest('hex');
    assert.ok(!hashes.has(hash), 'Promotional banners need their own original artwork');
    hashes.add(hash);
  }
  const customized = JSON.parse(readFileSync('public/images/home/customized/manifest.json', 'utf8')) as Record<string, { image: string }>;
  assert.equal(Object.keys(customized).length, 8);
  for (const artwork of Object.values(customized)) {
    const hash = createHash('sha256').update(readFileSync(`public${artwork.image}`)).digest('hex');
    assert.ok(!hashes.has(hash), 'Customized destination cards must each use distinct artwork');
    hashes.add(hash);
  }
});

test('all wide campaign assets have the requested exact 3840 by 764 dimensions', async () => {
  const slides = Object.values(panoramaCollections).flatMap<PanoramaSlide>(group => group.slides);
  assert.equal(slides.length, 11);
  const hashes = new Set<string>();
  for (const slide of slides) {
    const path = `public/images/home/panoramas-full-width/${slide.id}`;
    for (const extension of ['png', 'webp']) {
      const { width, height } = await sharp(`${path}.${extension}`).metadata();
      assert.equal(width, 3840, `${slide.id}.${extension} width`);
      assert.equal(height, 764, `${slide.id}.${extension} height`);
    }
    const hash = createHash('sha256').update(readFileSync(`${path}.webp`)).digest('hex');
    assert.ok(!hashes.has(hash), `${slide.id} must have its own artwork`);
    hashes.add(hash);
    for (const left of [0, 3832]) {
      const { channels } = await sharp(`${path}.png`).extract({ left, top: 12, width: 8, height: 740 }).stats();
      assert.ok(channels.some(channel => channel.stdev > 5), `${slide.id} must have artwork at the ${left === 0 ? 'left' : 'right'} edge, without a solid padding strip`);
    }
  }
});
