import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import sharp from 'sharp';
let input = '';
for await (const chunk of process.stdin) input += chunk;
const items = JSON.parse(input);
for (const kind of new Set(items.map(item => item.kind || 'posters'))) {
  const directory = `public/images/home/${kind}`;
  await mkdir(directory, { recursive: true });
  let manifest = {};
  try { manifest = JSON.parse(await readFile(`${directory}/manifest.json`, 'utf8')); } catch {}
  for (const item of items.filter(item => (item.kind || 'posters') === kind)) {
    await copyFile(item.source, `${directory}/${item.key}.png`);
    await sharp(item.source).resize({ width: kind === 'posters' ? 1100 : 2200, withoutEnlargement: true }).webp({ quality: 94 }).toFile(`${directory}/${item.key}.webp`);
    manifest[item.key] = { image: `/images/home/${kind}/${item.key}.webp`, master: `${item.key}.png`, prompt: item.prompt, tool: 'Built-in image_gen', generated: '2026-12-02' };
    console.log(`Saved ${kind}/${item.key}.webp`);
  }
  await writeFile(`${directory}/manifest.json`, JSON.stringify(manifest, null, 2));
  await writeFile(`${directory}/ARTWORK.txt`, `Original TrippyBaba campaign artwork, generated with the built-in image_gen tool.\n\n${Object.entries(manifest).map(([key, item]) => `${key}\nWebsite: public${item.image}\nMaster: ${directory}/${item.master}\nFinal prompt:\n${item.prompt}\n`).join('\n')}`);
}
