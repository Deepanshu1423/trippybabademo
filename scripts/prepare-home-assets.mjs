import { categories } from '../src/config/travel.ts';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { packages } from '../src/features/packages/data/packages.ts';
import { destinations } from '../src/features/destinations/data/destinations.ts';
import { holidayTrips } from '../src/features/packages/data/seasonal.ts';

const folder = 'public/images/home';
await mkdir(folder, { recursive: true });
const groups = {};
function slot(key, destination) { (groups[destination] ||= []).push(key); }
for (const p of packages) {
  if (p.months.includes('December')) slot(`seasonal:${p.id}`, p.destinationSlug);
  slot(`upcoming:${p.id}`, p.destinationSlug);
  if (['Backpacking Trips', 'Road Trips', 'Himalayan Treks', 'All Girls Trips'].includes(p.category) || p.region === 'international') slot(`bestsellers:${p.id}`, p.destinationSlug);
  if (p.category === 'Himalayan Treks') slot(`treks:${p.id}`, p.destinationSlug);
}
for (const item of holidayTrips) {
  if (item.group === 'treks') slot(`treks:${item.trip.id}`, 'uttarakhand');
  else if (!item.girls) slot(`backpacking:${item.trip.id}`, item.trip.destinationSlug);
}
for (const d of destinations) slot(`custom:${d.slug}`, d.slug);
slot('ribbon:winter', 'winter');
for (const category of categories) slot(`ribbon:${category.name}`, category.image === 'community' ? 'people' : category.image === 'adventure' ? 'trekking' : category.image);
for (const d of ['himachal', 'bali', 'ladakh']) slot(`review:${d}`, d);
for (const d of ['uttarakhand', 'bali', 'himachal', 'ladakh', 'kashmir']) slot(`postcard:${d}`, d);
for (const d of ['kashmir', 'adventure', 'bali', 'himachal']) slot(`journal:${d}`, d === 'adventure' ? 'trekking' : d);
slot('why:community', 'people');
slot('hero:inset', 'trekking');

const queries = {
  kashmir: 'Kashmir landscape', himachal: 'Himachal landscape',
  spiti: 'Spiti landscape', ladakh: 'Ladakh landscape',
  meghalaya: 'Meghalaya waterfall', uttarakhand: 'Uttarakhand mountains',
  bali: 'Bali landscape', thailand: 'Thailand beach',
  vietnam: 'Ha Long landscape', dubai: 'Dubai skyline', singapore: 'Singapore skyline',
  bhutan: 'Bhutan monastery', maldives: 'Maldives beach', malaysia: 'Kuala Lumpur skyline',
  kerala: 'Kerala backwaters', goa: 'Goa beach',
  andaman: 'Havelock beach', rajasthan: 'Jaipur Hawa Mahal',
  winter: 'Himalaya snow', trekking: 'Himalaya trekking', people: 'group trekking',
};
const headers = { 'User-Agent': 'TrippyBabaDemo/1.0 (local travel website design; attribution included)' };
const manifestPath = 'artifacts/home-reference-deep/media-sources.json';
let sources = {};
try { sources = JSON.parse(await readFile(manifestPath, 'utf8')); } catch {}
const assignments = {};
const used = new Set(Object.values(sources).map(item => item.source));
const plain = text => String(text || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
for (const [destination, keys] of Object.entries(groups)) {
  let candidates;
  console.log(`${destination}: ${keys.length} distinct images`);
  for (const key of keys) {
    if (sources[key]) { assignments[key] = sources[key].path; continue; }
    if (!candidates) {
      const params = new URLSearchParams({ action: 'query', generator: 'search', gsrsearch: `${queries[destination]} filetype:bitmap`, gsrnamespace: '6', gsrlimit: '30', prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: '1000', format: 'json' });
      const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers });
      if (!response.ok) throw new Error(`Commons ${destination}: ${response.status}`);
      const json = await response.json();
      if (json.error) throw new Error(`Commons ${destination}: ${JSON.stringify(json.error)}`);
      candidates = Object.values(json.query?.pages || {}).sort((a, b) => a.index - b.index).filter(page => {
        const info = page.imageinfo?.[0];
        const license = info?.extmetadata?.LicenseShortName?.value || '';
        return info && info.width >= 900 && info.height >= 500 && info.width / info.height > .7 && info.width / info.height < 3.5 && !/map|flag|logo|stamp|coat.of.arms|drawing|diagram|portrait|currency|banknote/i.test(page.title) && /CC|Public domain|PDM/i.test(license) && !used.has(info.url.split('?')[0]);
      });
    }
    let saved = false;
    while (candidates.length && !saved) {
      const page = candidates.shift(); const info = page.imageinfo[0]; const original = info.url.split('?')[0];
      if (used.has(original)) continue;
      const response = await fetch(info.thumburl || info.url, { headers, signal: AbortSignal.timeout(45000) });
      if (!response.ok) { console.log(`Skipping unavailable thumbnail: ${response.status}`); continue; }
      try {
        const bytes = Buffer.from(await response.arrayBuffer());
        const name = key.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
        const path = `/images/home/${name}.webp`;
        await sharp(bytes).rotate().resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 90 }).toFile(`public${path}`);
        sources[key] = { path, source: original, page: info.descriptionurl, title: page.title.replace(/^File:/, ''), author: plain(info.extmetadata?.Artist?.value), license: plain(info.extmetadata?.LicenseShortName?.value), licenseUrl: info.extmetadata?.LicenseUrl?.value || '' };
        assignments[key] = path; used.add(original); saved = true;
        await writeFile(manifestPath, JSON.stringify(sources, null, 2));
      } catch (error) { console.log(`${key}: ${error.message}`); }
    }
    if (!saved) throw new Error(`Not enough distinct photos for ${destination}: ${key}`);
  }
}
await writeFile('src/config/home-media.json', JSON.stringify(assignments, null, 2));
await writeFile(`${folder}/credits.json`, JSON.stringify(sources, null, 2));
const credits = Object.values(sources).map(s => `${s.path}\n${s.title}\nAuthor: ${s.author}\nLicense: ${s.license} ${s.licenseUrl}\nSource: ${s.page}\n`).join('\n');
await writeFile(`${folder}/credits.txt`, `HOMEPAGE PHOTOGRAPHY\nImages resized and encoded to WebP. Original creators retain their rights.\n\n${credits}`);
console.log(`Prepared ${Object.keys(assignments).length} unique photographs.`);
