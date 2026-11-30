import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
const response = await fetch('https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json');
if (!response.ok) throw new Error(`Map download failed: ${response.status}`);
const world = await response.json();
const paths = [];
for (const feature of world.features) {
  const polygons = feature.geometry.type === 'Polygon' ? [feature.geometry.coordinates] : feature.geometry.coordinates;
  for (const polygon of polygons) {
    for (const ring of polygon) {
      const points = ring.map(([lon,lat]) => `${((lon+180)/360*2048).toFixed(2)},${((90-lat)/180*1024).toFixed(2)}`);
      paths.push(`<path d="M${points.join('L')}Z"/>`);
    }
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="1024" viewBox="0 0 2048 1024"><defs><pattern id="grid" width="85.333" height="85.333" patternUnits="userSpaceOnUse"><path d="M85.333 0H0V85.333" fill="none" stroke="#DFEAE4" stroke-opacity=".13" stroke-width="1"/></pattern></defs><path fill="#103D35" d="M0 0h2048v1024H0z"/><g fill="#728D7F" stroke="#C6A36B" stroke-width=".65" stroke-opacity=".6">${paths.join('')}</g><path fill="url(#grid)" d="M0 0h2048v1024H0z"/></svg>`;
await mkdir('public/images/globe', {recursive:true});
await sharp(Buffer.from(svg)).webp({quality:88}).toFile('public/images/globe/earth-emerald.webp');
await writeFile('public/images/globe/ATTRIBUTION.txt', 'World boundaries: Natural Earth public domain data via johan/world.geo.json. Emerald texture created for TrippyBaba.');
console.log('Emerald earth texture created.');
