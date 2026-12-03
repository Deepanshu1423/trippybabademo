import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
const sourcePath = 'artifacts/home-reference-deep/media-sources.json';
const sources = JSON.parse(await readFile(sourcePath, 'utf8'));
const assignments = JSON.parse(await readFile('src/config/home-media.json', 'utf8'));
const plain = value => String(value || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const canonical = value => value.toLowerCase().replace(/^file:/, '').replace(/\((?:crop|edit|pano)[^)]*\)/g, '').replace(/[-_ ](?:crop|edit)[a-z0-9-_ ]*(?=\.)/g, '').replace(/[^a-z]/g, '');
const used = new Set(Object.values(sources).map(source => canonical(source.title)));
const originals = {
  'bestsellers:tb-7': ['/images/creative/meghalaya-poster.webp', 'Original TrippyBaba Meghalaya artwork', 'Original imagegen artwork; public/images/creative/ARTWORK.txt'],
  'why:community': ['/images/destinations/community.jpg', 'Original community photograph', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac'],
  'ribbon:winter': ['/images/creative/adventure-hero.webp', 'Original TrippyBaba adventure artwork', 'Original imagegen artwork; public/images/creative/ARTWORK.txt'],
  'ribbon:Himalayan Treks': ['/images/destinations/adventure.jpg', 'Original hiking photograph', 'https://images.unsplash.com/photo-1551632811-561732d1e306'],
};
for (const [key, [path, title, source]] of Object.entries(originals)) {
  assignments[key] = path;
  sources[key] = { path, title, source, page: source, author: source.startsWith('Original') ? 'Original TrippyBaba demo artwork generated with image_gen' : 'See original source', license: source.startsWith('Original') ? 'Original generated artwork' : 'Unsplash License', licenseUrl: source.startsWith('Original') ? '' : 'https://unsplash.com/license' };
}
const repairs = [
  ['ribbon:All Girls Trips', 'women hiking mountain'],
  ['journal:kashmir', 'Dal Lake sunset'],
  ['upcoming:tb-24', 'Kashmir shikara'],
  ['postcard:kashmir', 'Srinagar autumn'],
  ['upcoming:tb-22', 'Dawki river'],
  ['custom:thailand', 'Railay beach'],
  ['backpacking:holiday-16', 'Phi Phi island beach'],
  ['upcoming:tb-18', 'Petronas towers night'],
  ['treks:holiday-20', 'Kedarkantha snow'],
  ['treks:holiday-21', 'Dayara Bugyal'],
  ['treks:holiday-22', 'Kuari Pass snow'],
  ['treks:holiday-23', 'Brahmatal snow'],
];
const headers = { 'User-Agent': 'TrippyBabaDemo/1.0 (local design study, attribution included)' };
for (const [key, query] of repairs) {
  if (sources[key]?.path.endsWith('-v2.webp') && sources[key]?.title !== 'Aru Valley Kashmir in Autumn.jpg') continue;
  if (sources[key]?.path.endsWith('-v3.webp')) continue;
  await new Promise(resolve => setTimeout(resolve, 1500));
  const params = new URLSearchParams({ action: 'query', generator: 'search', gsrsearch: `${query} filetype:bitmap`, gsrnamespace: '6', gsrlimit: '15', prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: '1000', format: 'json' });
  let response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers });
  let body = await response.text();
  if (!body.startsWith('{')) {
    await new Promise(resolve => setTimeout(resolve, 30000));
    response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers }); body = await response.text();
  }
  const json = JSON.parse(body);
  if (json.error) throw new Error(JSON.stringify(json.error));
  const candidates = Object.values(json.query?.pages || {}).sort((a, b) => a.index - b.index).filter(page => {
    const info = page.imageinfo?.[0];
    return info && info.width >= 850 && info.height >= 500 && info.width / info.height > .7 && info.width / info.height < 3 && /CC|Public domain|PDM/.test(info.extmetadata?.LicenseShortName?.value || '') && !/map|logo|stamp|historic|portrait|advert|drawing|group\s+\d/i.test(page.title) && !used.has(canonical(page.title));
  });
  if (!candidates.length) { console.log(`Needs manual photo: ${key} (${query})`); continue; }
  const page = candidates[0], info = page.imageinfo[0];
  const download = await fetch(info.thumburl || info.url, { headers });
  if (!download.ok) throw new Error(`Image download ${download.status}`);
  const path = `/images/home/${key.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-${key === 'postcard:kashmir' ? 'v3' : 'v2'}.webp`;
  await sharp(Buffer.from(await download.arrayBuffer())).rotate().resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 90 }).toFile(`public${path}`);
  sources[key] = { path, source: info.url.split('?')[0], page: info.descriptionurl, title: page.title.replace(/^File:/, ''), author: plain(info.extmetadata?.Artist?.value), license: plain(info.extmetadata?.LicenseShortName?.value), licenseUrl: info.extmetadata?.LicenseUrl?.value || '' };
  assignments[key] = path; used.add(canonical(page.title));
  await writeFile(sourcePath, JSON.stringify(sources, null, 2));
  await writeFile('src/config/home-media.json', JSON.stringify(assignments, null, 2));
  console.log(`${key}: ${page.title}`);
}
await writeFile(sourcePath, JSON.stringify(sources, null, 2));
await writeFile('src/config/home-media.json', JSON.stringify(assignments, null, 2));
await writeFile('public/images/home/credits.json', JSON.stringify(sources, null, 2));
await writeFile('public/images/home/credits.txt', `HOMEPAGE PHOTOGRAPHY\nImages resized and encoded to WebP. Original creators retain their rights.\n\n${Object.values(sources).map(s => `${s.path}\n${s.title}\nAuthor: ${s.author}\nLicense: ${s.license} ${s.licenseUrl}\nSource: ${s.page}\n`).join('\n')}`);
