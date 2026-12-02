import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import sharp from 'sharp';
let input = '';
for await (const chunk of process.stdin) input += chunk;
const items = JSON.parse(input);
const directory = 'public/images/home/panoramas-full-width';
const backgrounds = {
  'winter-panorama': '#edf3fa', 'india-panorama': '#faf3e2', 'planning-panorama': '#f0f9ff',
  'international-panorama': '#23a8c4', 'kerala-panorama': '#f7f4db', 'andaman-panorama': '#07719e',
  'meghalaya-panorama': '#043020', 'annapurna-panorama': '#084268', 'sandakphu-panorama': '#2b526c',
  'everest-panorama': '#004b63', 'island-panorama': '#044a70',
};
await mkdir(directory, { recursive: true });
let manifest = {};
try { manifest = JSON.parse(await readFile(`${directory}/manifest.json`, 'utf8')); } catch {}
for (const item of items) {
  await copyFile(item.source, `${directory}/${item.key}.original.png`);
  const { data, info } = await sharp(item.source).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  const isGuide = offset => data[offset] > 200 && data[offset + 1] < 90 && data[offset + 2] > 190;
  const guideRow = y => {
    let matched = 0;
    for (let x = 0; x < info.width; x++) if (isGuide((y * info.width + x) * 3)) matched++;
    return matched / info.width > .95;
  };
  let top = 0, bottom = info.height - 1;
  while (top < info.height && guideRow(top)) top++;
  while (bottom >= top && guideRow(bottom)) bottom--;
  if (top < info.height * .1 || bottom > info.height * .9) throw new Error(`${item.key}: missing production guides; refusing to crop artwork`);
  const sceneHeight = bottom - top + 1;
  const sceneRatio = info.width / sceneHeight;
  if (sceneRatio < 4.4 || sceneRatio > 5.8) throw new Error(`${item.key}: scene is not composed for the panoramic frame (${sceneRatio})`);
  const pixels = Buffer.alloc(info.width * sceneHeight * 4);
  for (let y = 0; y < sceneHeight; y++) for (let x = 0; x < info.width; x++) {
    const source = ((y + top) * info.width + x) * 3;
    const target = (y * info.width + x) * 4;
    pixels[target] = data[source]; pixels[target + 1] = data[source + 1]; pixels[target + 2] = data[source + 2];
    const boundary = y < 10 || y >= sceneHeight - 10;
    const guideFringe = boundary && data[source] > data[source + 1] + 8 && data[source + 2] > data[source + 1] + 8;
    pixels[target + 3] = isGuide(source) || guideFringe ? 0 : 255;
  }
  // Retain the ENTIRE scene, expanding its width to fill the requested canvas.
  // A contain fit added solid side strips; a cover fit would cut off artwork.
  const background = backgrounds[item.key];
  const master = await sharp(pixels, { raw: { width: info.width, height: sceneHeight, channels: 4 } })
    .resize(3840, 764, { fit: 'fill', kernel: 'lanczos3' }).flatten({ background }).png().toBuffer();
  await writeFile(`${directory}/${item.key}.png`, master);
  await sharp(master).webp({ quality: 94 }).toFile(`${directory}/${item.key}.webp`);
  manifest[item.key] = { image: `/images/home/panoramas-full-width/${item.key}.webp`, master: `${item.key}.png`, original: `${item.key}.original.png`, width: 3840, height: 764, sceneBounds: { left: 0, top, width: info.width, height: sceneHeight }, prompt: item.prompt, tool: 'Built-in image_gen', processing: 'Only production guides removed. Entire scene resized to fill 3840 x 764, with width expanded instead of adding solid side padding. No scene content cropped.', generated: '2026-12-02' };
  console.log(`Saved ${item.key}: 3840 x 764`);
}
await writeFile(`${directory}/manifest.json`, JSON.stringify(manifest, null, 2));
await writeFile(`${directory}/ARTWORK.txt`, `Original TrippyBaba panoramic artwork, generated with built-in image_gen.\nAll final PNG/WebP assets are exactly 3840 x 764 pixels. Only production guides are removed; the ENTIRE artwork fills the canvas, with width expanded and no solid side padding. No scene content is cropped. Original tool outputs are retained as .original.png.\n\n${Object.entries(manifest).map(([key, item]) => `${key}\nWebsite: public${item.image}\nFinal master: ${directory}/${item.master}\nOriginal output: ${directory}/${item.original}\nFinal prompt:\n${item.prompt}\n`).join('\n')}`);
