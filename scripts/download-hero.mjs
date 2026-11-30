import { mkdir, writeFile, copyFile } from 'node:fs/promises';
const photos = { kashmir: 'photo-1595815771614-ade9d652a65d', himachal: 'photo-1626621341517-bbf3d9990a23', bali: 'photo-1537996194471-e657df975ab4', thailand: 'photo-1528181304800-259b08848526' };
await mkdir('public/images/hero', { recursive: true });
await Promise.all(Object.entries(photos).map(async ([name, id]) => {
  const target = `public/images/hero/${name}.jpg`;
  try {
    const response = await fetch(`https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=85`, { signal: AbortSignal.timeout(30000) });
    if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw new Error(`HTTP ${response.status}`);
    await writeFile(target, new Uint8Array(await response.arrayBuffer()));
    console.log(`Saved high-resolution ${name} hero`);
  } catch {
    await copyFile(`public/images/destinations/${name}.jpg`, target);
    console.log(`Using local ${name} photo`);
  }
}));
