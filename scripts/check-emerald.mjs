import { chromium } from '@playwright/test';
const browser = await chromium.launch({channel:'chrome'});
try {
 const page = await browser.newPage({ viewport:{width:1440,height:1000} });
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:3000');
 await page.getByRole('heading',{level:1}).filter({hasText:'Book your'}).waitFor();
 await page.locator('.hero-scene img').evaluate(img=>img.decode());
 await page.screenshot({path:'artifacts/emerald-desktop.png'});
 await page.getByRole('button',{name:'Show Group Trips menu'}).hover();
 await page.locator('.emerald-mega img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode().catch(()=>{}))));
 await page.screenshot({path:'artifacts/emerald-menu.png'});
 await page.getByRole('button',{name:'Show Customized menu'}).hover();
 await page.getByRole('button',{name:/International Tours/}).hover();
 await page.locator('.emerald-mega img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode().catch(()=>{}))));
 await page.screenshot({path:'artifacts/emerald-international-menu.png'});
 await page.getByRole('button',{name:'Show More menu'}).hover();
 if(!await page.locator('.compact-more').isVisible())throw Error('More menu not visible');
 await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'Plan a trip',exact:true}).click();
 if(!await page.getByRole('dialog').isVisible())throw Error('Enquiry missing');
 await page.getByRole('button',{name:'Close enquiry'}).click();
 await page.getByLabel('Destination',{exact:true}).fill('bali');
 await page.getByLabel('Travel month',{exact:true}).selectOption('December');
 await page.getByRole('button',{name:'Find My Trip'}).click();
 await page.waitForURL(/destination=bali.*month=December/);
 console.log('Desktop: original hero, hover menus, category images, Escape, enquiry and search OK.');
 for(const width of [768,390,320]) {
  await page.setViewportSize({width,height:950});await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('http://127.0.0.1:3000');
  await page.locator('.hero-scene img').evaluate(img=>img.decode());
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error(`Overflow at ${width}`);
  if(await page.locator('.luxury-hero,.globe-canvas').count())throw Error('Homepage should retain its original hero');
  await page.screenshot({path:`artifacts/emerald-${width}.png`});
  await page.getByRole('button',{name:'Open navigation'}).click();
  const drawer=page.getByRole('dialog',{name:'Mobile navigation'});
  await drawer.getByRole('button',{name:'Expand Customized'}).click();
  await drawer.getByRole('link',{name:'Kerala',exact:true}).click();
  await page.waitForURL('**/destinations/kerala');
  if(await drawer.isVisible())throw Error('Mobile menu did not close');
  console.log(`Responsive ${width}px: original layout, no overflow and mobile navigation OK.`);
 }
 if(errors.length)throw Error(errors.join('\n'));
 console.log('No browser runtime errors.');
} finally {await browser.close();}
