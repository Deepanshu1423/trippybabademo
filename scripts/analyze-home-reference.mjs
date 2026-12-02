import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const folder = path.resolve(process.argv[2] || 'artifacts/home-reference-dec02');
await mkdir(folder, { recursive: true });
const source = pathToFileURL('C:/Users/deepa/Videos/Recording 2026-12-02 162411.mp4').href;
const html = path.join(folder, 'video-reader.html');
await writeFile(html, `<video preload="auto" src="${source}" muted></video>`);
const browser = await chromium.launch({ channel: 'chrome', args: ['--allow-file-access-from-files'] });
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(html).href);
  await page.waitForFunction(() => document.querySelector('video').readyState >= 2);
  const metadata = await page.evaluate(() => {
    const v = document.querySelector('video');
    return { duration: v.duration, width: v.videoWidth, height: v.videoHeight };
  });
  console.log(metadata);
  await writeFile(path.join(folder, 'metadata.json'), JSON.stringify(metadata));
  for (let time = 0; time < metadata.duration; time += Number(process.argv[3]) || Math.max(5, Math.floor(metadata.duration / 16))) {
    const data = await page.evaluate(async time => {
      const v = document.querySelector('video');
      await new Promise(resolve => { v.addEventListener('seeked', resolve, { once: true }); v.currentTime = Math.max(.1, time); });
      const c = document.createElement('canvas');
      c.width = 1600; c.height = Math.round(v.videoHeight / v.videoWidth * c.width);
      c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
      return c.toDataURL('image/png').split(',')[1];
    }, time);
    await writeFile(path.join(folder, `frame-${String(time).padStart(3, '0')}s.png`), Buffer.from(data, 'base64'));
    console.log(`Frame ${time}s`);
  }
} finally { await browser.close(); }
