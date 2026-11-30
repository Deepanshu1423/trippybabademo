import { mkdir, writeFile } from 'node:fs/promises';
const photos = {
  'hero-mountains': 'photo-1470770841072-f978cf4d019e',
  kashmir: 'photo-1595815771614-ade9d652a65d',
  himachal: 'photo-1626621341517-bbf3d9990a23',
  uttarakhand: 'photo-1707476220753-cba79a0a617e',
  spiti: 'photo-1653844573020-71f77a0ccb8c',
  ladakh: 'photo-1667597916946-74cfcbf7a92d',
  meghalaya: 'photo-1651409473890-08168261ec23',
  kerala: 'photo-1602216056096-3b40cc0c9944',
  goa: 'photo-1512343879784-a960bf40e7f2',
  rajasthan: 'photo-1599661046827-dacff0c0f09a',
  andaman: 'photo-1518509562904-e7ef99cdcc86',
  bali: 'photo-1537996194471-e657df975ab4',
  thailand: 'photo-1528181304800-259b08848526',
  vietnam: 'photo-1528127269322-539801943592',
  dubai: 'photo-1512453979798-5ea266f8880c',
  singapore: 'photo-1525625293386-3f8f99389edd',
  bhutan: 'photo-1638246439638-b37095b34879',
  maldives: 'photo-1514282401047-d79a71a590e8',
  malaysia: 'photo-1596422846543-75c6fc197f07',
  adventure: 'photo-1551632811-561732d1e306',
  community: 'photo-1529156069898-49953e39b3ac',
};
await mkdir('public/images/destinations', { recursive: true });
let failures = 0;
const selected = process.argv.slice(2);
await Promise.all(Object.entries(photos).filter(([name]) => !selected.length || selected.includes(name)).map(async ([name, id]) => {
  const path = name === 'hero-mountains' ? `public/images/${name}.jpg` : `public/images/destinations/${name}.jpg`;
  try {
    const response = await fetch(`https://images.unsplash.com/${id}?auto=format&fit=crop&w=${name === 'hero-mountains' ? 2400 : 1000}&q=85`, { signal: AbortSignal.timeout(45000) });
    if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw new Error(`HTTP ${response.status}`);
    await writeFile(path, new Uint8Array(await response.arrayBuffer()));
    console.log(`Saved ${path}`);
  } catch (error) { failures++; console.error(`${name}: ${error.message}`); }
}));
if (failures) process.exitCode = 1;
