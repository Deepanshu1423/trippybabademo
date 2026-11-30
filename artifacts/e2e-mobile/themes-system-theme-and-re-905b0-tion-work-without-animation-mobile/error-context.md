# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: themes.spec.ts >> system theme and reduced motion work without animation
- Location: tests\e2e\themes.spec.ts:34:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 2
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main-content"
  - generic [ref=e4]:
    - text: Extraordinary places. Thoughtfully curated.
    - link "Discover the winter collection" [ref=e5] [cursor=pointer]:
      - /url: /upcoming-trips
  - banner [ref=e6]:
    - generic [ref=e7]:
      - link "TrippyBaba home" [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Trippy Baba ? Pay less travel more" [ref=e10]
      - generic [ref=e11]:
        - switch "Dark theme" [active] [ref=e12] [cursor=pointer]
        - button "Open navigation" [ref=e26] [cursor=pointer]
  - main [ref=e28]:
    - generic [ref=e29]:
      - generic [ref=e31]:
        - generic [ref=e32]:
          - link "Home" [ref=e33] [cursor=pointer]:
            - /url: /
          - generic [ref=e34]: /
          - generic [ref=e35]: GOOD CONVERSATIONS LEAD TO GREAT TRIPS
        - generic [ref=e36]:
          - generic [ref=e37]: GOOD CONVERSATIONS LEAD TO GREAT TRIPS
          - heading "Let’s talk travel." [level=1] [ref=e38]
          - paragraph [ref=e39]: An idea, a question or a destination you can’t get out of your head. Start right here.
      - generic [ref=e40]:
        - generic [ref=e42]:
          - heading "Your next adventure starts with a hello." [level=2] [ref=e43]: Your next adventurestarts with a hello.
          - paragraph [ref=e44]: Try the enquiry form to explore how trip planning could work. This demo keeps your details on the page and sends nothing.
          - generic [ref=e45]:
            - generic [ref=e51]:
              - heading "Email & phone" [level=3] [ref=e52]
              - paragraph [ref=e53]: Official contact details coming soon.
            - generic [ref=e59]:
              - heading "Our home base" [level=3] [ref=e60]
              - paragraph [ref=e61]: Office address will be added before launch.
            - generic [ref=e67]:
              - heading "Travel assistance" [level=3] [ref=e68]
              - paragraph [ref=e69]: Use the form or the floating assistance button to start a demo enquiry.
          - generic [ref=e70]:
            - heading "Find a little inspiration" [level=3] [ref=e71]
            - paragraph [ref=e81]: Official social profiles will be connected before launch.
          - link "Explore trips while you’re here" [ref=e82] [cursor=pointer]:
            - /url: /packages
        - generic [ref=e84]:
          - generic [ref=e85]: A FEW DETAILS. A WORLD OF POSSIBILITIES.
          - heading "What’s on your wish list?" [level=2] [ref=e86]
          - paragraph [ref=e87]: Fields marked * are required.
          - generic [ref=e88]:
            - generic [ref=e89]:
              - generic [ref=e90]:
                - text: Full name
                - generic [ref=e91]: "*"
                - textbox "Full name *" [ref=e92]:
                  - /placeholder: Your full name
              - generic [ref=e93]:
                - text: Mobile number
                - generic [ref=e94]: "*"
                - textbox "Mobile number *" [ref=e95]:
                  - /placeholder: Your mobile number
              - generic [ref=e96]:
                - text: Email address
                - generic [ref=e97]: "*"
                - textbox "Email address *" [ref=e98]:
                  - /placeholder: you@example.com
              - generic [ref=e99]:
                - text: Destination
                - generic [ref=e100]: "*"
                - combobox "Destination *" [ref=e101]
              - generic [ref=e102]:
                - text: Preferred travel date
                - generic [ref=e103]: "*"
                - textbox "Preferred travel date *" [ref=e104]
              - generic [ref=e105]:
                - text: Travellers
                - generic [ref=e106]: "*"
                - spinbutton "Travellers *" [ref=e107]: "2"
              - generic [ref=e108]:
                - text: Budget per person
                - generic [ref=e109]: "*"
                - combobox "Budget per person *" [ref=e110] [cursor=pointer]:
                  - option "Select your budget" [selected]
                  - option "Under ₹15,000"
                  - option "₹15,000–₹30,000"
                  - option "₹30,000–₹50,000"
                  - option "₹50,000 and above"
              - generic [ref=e111]:
                - text: Anything else on your mind?
                - textbox "Anything else on your mind?" [ref=e112]:
                  - /placeholder: Your travel style, special requests, or a little wish list…
            - button "Get my personalised plan" [ref=e113] [cursor=pointer]
            - paragraph [ref=e114]: Frontend demo. No real enquiry is sent.
      - generic [ref=e119]:
        - generic [ref=e120]:
          - generic [ref=e121]: WE MAY HAVE THE ANSWER
          - heading "A little clarity before you go." [level=2] [ref=e122]: A little claritybefore you go.
        - generic [ref=e123]:
          - generic [ref=e124]:
            - heading [level=3] [ref=e125]:
              - button "How do I book a trip with TrippyBaba?" [expanded] [ref=e126] [cursor=pointer]
            - paragraph [ref=e129]: Choose a package and select Enquire Now. This frontend demo lets you try the full enquiry flow. It does not make a booking or send your details to a travel team.
          - heading [level=3] [ref=e131]:
            - button "Can I join a group trip as a solo traveller?" [ref=e132] [cursor=pointer]
          - heading [level=3] [ref=e135]:
            - button "Can you customise my itinerary?" [ref=e136] [cursor=pointer]
          - heading [level=3] [ref=e139]:
            - button "How do payments and cancellations work?" [ref=e140] [cursor=pointer]
          - heading [level=3] [ref=e143]:
            - button "What is included in a package?" [ref=e144] [cursor=pointer]
          - heading [level=3] [ref=e147]:
            - button "Can I plan a private trip for a group?" [ref=e148] [cursor=pointer]
  - contentinfo [ref=e150]:
    - generic [ref=e151]:
      - generic [ref=e152]:
        - generic [ref=e153]:
          - generic [ref=e154]: THE WORLD IS CALLING
          - heading "Collect moments. Leave the ordinary behind." [level=2] [ref=e155]: Collect moments.Leave the ordinary behind.
        - link "Find your next adventure" [ref=e156] [cursor=pointer]:
          - /url: /customized-trips
      - generic [ref=e160]:
        - generic [ref=e161]:
          - link "TrippyBaba home" [ref=e162] [cursor=pointer]:
            - /url: /
            - img "Trippy Baba ? Pay less travel more" [ref=e164]
          - paragraph [ref=e165]: For the curious souls, the mountain chasers and the “let’s just go” kind of people.
          - generic [ref=e166]:
            - link "Instagram contact information" [ref=e167] [cursor=pointer]:
              - /url: /contact#social
            - link "Facebook contact information" [ref=e171] [cursor=pointer]:
              - /url: /contact#social
            - link "YouTube contact information" [ref=e174] [cursor=pointer]:
              - /url: /contact#social
        - generic [ref=e178]:
          - heading "Discover TrippyBaba" [level=3] [ref=e179]
          - link "Our story" [ref=e180] [cursor=pointer]:
            - /url: /about
          - link "All trips" [ref=e181] [cursor=pointer]:
            - /url: /packages
          - link "Upcoming departures" [ref=e182] [cursor=pointer]:
            - /url: /upcoming-trips
          - link "Customised trips" [ref=e183] [cursor=pointer]:
            - /url: /customized-trips
          - link "Travel journal" [ref=e184] [cursor=pointer]:
            - /url: /blogs
          - link "Get in touch" [ref=e185] [cursor=pointer]:
            - /url: /contact
        - generic [ref=e186]:
          - heading "Explore India" [level=3] [ref=e187]
          - link "Kashmir" [ref=e188] [cursor=pointer]:
            - /url: /destinations/kashmir
          - link "Himachal Pradesh" [ref=e189] [cursor=pointer]:
            - /url: /destinations/himachal
          - link "Spiti Valley" [ref=e190] [cursor=pointer]:
            - /url: /destinations/spiti
          - link "Ladakh" [ref=e191] [cursor=pointer]:
            - /url: /destinations/ladakh
          - link "Meghalaya" [ref=e192] [cursor=pointer]:
            - /url: /destinations/meghalaya
          - link "Kerala" [ref=e193] [cursor=pointer]:
            - /url: /destinations/kerala
        - generic [ref=e194]:
          - heading "Go international" [level=3] [ref=e195]
          - link "Bali" [ref=e196] [cursor=pointer]:
            - /url: /destinations/bali
          - link "Thailand" [ref=e197] [cursor=pointer]:
            - /url: /destinations/thailand
          - link "Vietnam" [ref=e198] [cursor=pointer]:
            - /url: /destinations/vietnam
          - link "Dubai" [ref=e199] [cursor=pointer]:
            - /url: /destinations/dubai
          - link "Bhutan" [ref=e200] [cursor=pointer]:
            - /url: /destinations/bhutan
          - link "Maldives" [ref=e201] [cursor=pointer]:
            - /url: /destinations/maldives
        - generic [ref=e202]:
          - heading "Your kind of travel" [level=3] [ref=e203]
          - link "Backpacking Trips" [ref=e204] [cursor=pointer]:
            - /url: /packages?category=Backpacking%20Trips
          - link "Road Trips" [ref=e205] [cursor=pointer]:
            - /url: /packages?category=Road%20Trips
          - link "Himalayan Treks" [ref=e206] [cursor=pointer]:
            - /url: /packages?category=Himalayan%20Treks
          - link "All Girls Trips" [ref=e207] [cursor=pointer]:
            - /url: /packages?category=All%20Girls%20Trips
          - heading "Say hello" [level=3] [ref=e208]
          - link "Contact details coming soon" [ref=e209] [cursor=pointer]:
            - /url: /contact
          - paragraph [ref=e213]: Made for adventures in India & beyond
      - generic [ref=e217]:
        - generic [ref=e218]: © 2026 TrippyBaba. A frontend travel demo.
        - generic [ref=e219]:
          - link "Privacy Policy" [ref=e220] [cursor=pointer]:
            - /url: /policies/privacy
          - link "Terms & Conditions" [ref=e221] [cursor=pointer]:
            - /url: /policies/terms
          - link "Cancellation Policy" [ref=e222] [cursor=pointer]:
            - /url: /policies/cancellation
      - paragraph [ref=e223]: Sample prices, departures, availability and traveller stories are for demonstration only. No bookings, payments or enquiries are processed.
  - button "Open travel assistance" [ref=e224] [cursor=pointer]
  - button "Open Next.js Dev Tools" [ref=e232] [cursor=pointer]:
    - generic [ref=e235]:
      - text: Compiling
      - generic [ref=e236]:
        - generic [ref=e237]: .
        - generic [ref=e238]: .
        - generic [ref=e239]: .
  - alert [ref=e240]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test('theme toggle reveals from its centre and persists through navigation and reload', async ({ page }) => {
  4  |   await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  5  |   const errors: string[] = [];
  6  |   page.on('pageerror', error => errors.push(error.message));
  7  |   page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  8  |   await page.goto('/');
  9  |   const toggle = page.getByRole('switch', { name: 'Dark theme' });
  10 |   await expect(toggle).toHaveAttribute('aria-checked', 'false');
  11 |   await expect(page.locator('.site-header .original-logo')).toHaveAttribute('src', /plain_logo/);
  12 |   await page.evaluate(async () => { await document.fonts.ready; });
  13 |   await page.waitForFunction(() => getComputedStyle(document.querySelector('.adventure-copy h1')!).opacity === '1');
  14 |   await toggle.click();
  15 |   await expect(toggle).toHaveAttribute('aria-checked', 'true');
  16 |   await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  17 |   const animations = await page.evaluate(() => document.getAnimations().filter(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)').map(animation => (animation.effect as KeyframeEffect).getKeyframes()));
  18 |   expect(animations.length).toBe(1);
  19 |   expect(animations[0][0].clipPath).toMatch(/^circle\(0px at /);
  20 |   await page.waitForFunction(() => !document.getAnimations().some(animation => (animation.effect as KeyframeEffect)?.pseudoElement === '::view-transition-new(root)'));
  21 |   await page.goto('/packages');
  22 |   await expect(toggle).toHaveAttribute('aria-checked', 'true');
  23 |   await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(16, 22, 25)');
  24 |   await expect(page.locator('.package-card').first()).toHaveCSS('background-color', 'rgb(25, 34, 38)');
  25 |   await page.reload();
  26 |   await expect(toggle).toHaveAttribute('aria-checked', 'true');
  27 |   await toggle.focus();
  28 |   await page.keyboard.press('Space');
  29 |   await expect(toggle).toHaveAttribute('aria-checked', 'false');
  30 |   await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(250, 251, 249)');
  31 |   expect(errors).toEqual([]);
  32 | });
  33 | 
  34 | test('system theme and reduced motion work without animation', async ({ page }) => {
  35 |   await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  36 |   await page.goto('/contact');
  37 |   const toggle = page.getByRole('switch', { name: 'Dark theme' });
  38 |   await expect(toggle).toHaveAttribute('aria-checked', 'true');
  39 |   await expect(page.locator('.page-opening-curtain')).toHaveCSS('display', 'none');
  40 |   await toggle.click();
  41 |   await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
> 42 |   expect(await page.evaluate(() => document.getAnimations().filter(animation => (animation.effect as KeyframeEffect)?.pseudoElement).length)).toBe(0);
     |                                                                                                                                               ^ Error: expect(received).toBe(expected) // Object.is equality
  43 |   await page.reload();
  44 |   await expect(toggle).toHaveAttribute('aria-checked', 'false');
  45 |   await expect(page.locator('input').first()).toHaveCSS('color', 'rgb(25, 45, 40)');
  46 | });
  47 | 
  48 | test('themes keep the homepage and forms within small viewports', async ({ page }) => {
  49 |   const errors: string[] = [];
  50 |   page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  51 |   await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  52 |   for (const width of [320, 390, 768, 1440]) {
  53 |     await page.setViewportSize({ width, height: 950 });
  54 |     await page.goto('/');
  55 |     const toggle = page.getByRole('switch', { name: 'Dark theme' });
  56 |     await expect(toggle).toBeInViewport();
  57 |     for (let i = 0; i < 2; i++) {
  58 |       expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  59 |       await expect(page.locator('.hero-scene img').first()).toHaveCSS('filter', 'none');
  60 |       await page.screenshot({ path: `artifacts/previews/theme-${await page.locator('html').getAttribute('data-theme')}-${width}.png` });
  61 |       await toggle.click();
  62 |     }
  63 |   }
  64 |   expect(errors).toEqual([]);
  65 | });
  66 | 
```