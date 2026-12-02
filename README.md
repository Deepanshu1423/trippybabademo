# TrippyBaba

A responsive, frontend-only travel demo built with Next.js App Router, TypeScript,
Tailwind CSS, Manrope/Inter, Lucide, Framer Motion, React Hook Form and Zod.
The design uses the JustWravel site's trip discovery patterns as a reference,
with original TrippyBaba layouts, copy and styling.

## Run locally

Requires Node.js 20.9+ and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. If PowerShell blocks `npm.ps1`, use `npm.cmd` in place
of `npm` (for example `npm.cmd run dev`). No environment variables are required.

```sh
npm run typecheck
npm test
npm run build
npm start
```

`npm start` serves the production build. Keep the project local until publication
is explicitly requested.

## Brand and themes

The header and footer use the original plain TrippyBaba logo matching the supplied
reference, downloaded from https://www.trippybabatours.com/img/logos/plain_logo.png
and stored at `public/images/brand/plain_logo.png`. CSS displays the artwork with
its transparent padding hidden; the light header uses a black rendering and the
dark header/footer retain the original white artwork.

The header's sun/moon switch changes every route between light and dark themes.
The first visit follows the system preference. An explicit selection is saved as
`trippybaba-theme` in localStorage and applied before paint on subsequent visits.
Supported browsers reveal the new theme in a circle from the toggle. Browsers
without View Transitions switch immediately. Reduced-motion preferences disable
the ripple and entrance animations. Each route opens from the top, with alternating
left/right text entrances on the homepage and neutral hero overlays in both themes.

## Phone layout

At widths up to 700px, all ten travel category icons fit in one row. Their full
names remain available to screen readers and through the links' titles. Package
collections, package listings and customised destinations use a fanned card deck.
Swipe left or right to bring the next card to the front; arrows and keyboard
navigation are also available. Only the front card exposes interactive controls.
Tabs and month filters wrap to fit. The desktop carousels and grids are preserved.

## What's included

- Cinematic four-destination hero with automatic transitions and destination dots.
- Destination, month and category search with URL-backed package filters.
- 24 sample packages and 18 destinations, with dynamic detail pages.
- Domestic/international menus, expandable mobile navigation and mobile filters.
- Price, duration, season and category filters, sorting, result counts and load more.
- Package galleries, daily itinerary accordions, inclusions, exclusions and a downloadable text itinerary.
- Sample departure dates, month/region filters and waitlist demonstration.
- Persistent browser-local wishlist, toast notifications and empty states.
- Validated enquiry modal, custom trip form and contact form with local success states.
- About, travel journal, policies, FAQ, loading/error UI and a custom 404 page.
- Responsive layouts and reduced-motion support.

All prices, departures, availability and reviews are explicitly illustrative.
Enquiries are validated locally and never sent or saved. There is no backend,
authentication, payment processing, analytics or real booking service. The contact
information and social links intentionally remain placeholders.

## Project structure

```text
src/app/                    Routes, metadata, global styling
src/components/layout/      Header, footer, wishlist and enquiry providers
src/components/home/        Hero, search, home sections and trending trips
src/components/packages/    Cards, listing, filters, details and departures
src/components/destinations/ Destination cards and listing
src/components/forms/       React Hook Form / Zod enquiry form
src/components/ui/          Motion wrappers, headings and FAQ
src/data/                   Typed packages, destinations and journal content
src/types/                  Shared model types
src/lib/                    Filtering, formatting and contact configuration
public/images/              Local brand, hero and destination assets
scripts/                    Photo download helpers
tests/                      Catalogue/filter unit tests and browser scenarios
```

The base stylesheet is `src/app/globals.css`; general visual refinements
and responsive typography are in `src/app/refinements.css`. The screenshot-led
homepage design is in `src/app/home-redesign.css`, with an adventure hero,
circular category ribbon, seasonal and month-filtered poster-card carousels,
Best Sellers, campaign banners and a custom destination collection. Its palette
combines navy, ocean teal and warm gold. Fonts are installed
locally, so the demo does not require Google Fonts requests.

The December homepage refinement is scoped under `.screenshot-home` in
`src/app/home-refinement.css`. Desktop collections match the reference's 754:980
poster ratio and four-column tracks; phones retain their swipeable decks. The
section order includes holiday trips, panoramic campaigns, upcoming trips, best
sellers, custom tours, Backpacking and Himalayan Treks, followed by reviews,
four photo-centered benefit cards, postcards, a split journal, FAQ and newsletter.
Hero backgrounds are preserved. All 127 photograph placements have unique source
images, including filtered collections; file hashes and cropped-source aliases
are checked in `tests/home-media.test.ts`. Source credits are in
`public/images/home/credits.json`. Three original panoramic campaign artworks
and their generation prompts are in `public/images/home/*-campaign.*`.
The newsletter remains a local demonstration. Footer spacing is more compact.

## Browser verification

```sh
npm run test:e2e
```

Playwright uses an installed Google Chrome browser at desktop and iPhone viewport
sizes. The configuration starts a local server if none is running. On systems
without Chrome, change `launchOptions.channel` in `playwright.config.ts` to an
installed Chromium channel or install Playwright's Chromium browser and remove
the channel setting. Set `PLAYWRIGHT_BASE_URL` to test a running production server.
Browser output is written to `test-results/`.

Scenarios cover search, filters, sorting, loading more results, wishlist reloads,
gallery selection, itinerary downloads, enquiry validation/success, departures,
FAQ, mobile navigation, route responses and image availability.

## Replacing mock data

Keep the `TravelPackage`, `Destination` and `Blog` types in `src/types/index.ts`
as the boundary for future API responses. Replace the exports in `src/data/`
with a data access layer, fetch records in server pages and pass typed data to
client components. Replace the catalogue imports in listing and related-trip
components at the same time. Move server-side filtering, pagination, validation,
and availability checks into that layer when connecting real services.

Replace the enquiry form's local submit handler only when a real endpoint and
appropriate data handling are ready. Validate again on the server. Never place
API secrets in client components or `NEXT_PUBLIC_` environment variables.

Add a real assistance URL in `src/lib/config.ts` when it is ready. Replace contact
placeholders, social links and policy copy with approved business information.
Sample departures are fixed from November 2026 through October 2027; update
their dates and travel seasons together before presenting live availability.

## Photography

Travel photographs are stored locally. Source photo identifiers are documented in
`scripts/download-assets.mjs` and `scripts/download-hero.mjs` (Unsplash). Run those
scripts to refresh the images. The hero download helper falls back to the existing
local photo if a remote download fails. Destination photographs and the community
gallery are illustrative rather than evidence of completed TrippyBaba trips.

Original campaign artworks were created with the built-in imagegen tool.
The hero, winter banner and Himachal/Meghalaya/Spiti backgrounds are saved
as PNG and optimized WebP under `public/images/creative/`. Their complete prompt
set and output paths are in `public/images/creative/ARTWORK.txt`.

The homepage's Upcoming Trips and Best Sellers feature eight distinct designed
posters under `public/images/home/posters/`. People are replaced with empty
vehicles, travel equipment, architecture and destination scenery. Three original
promotional banners immediately below Best Sellers have their earlier sources in
`public/images/home/campaigns/`. Each directory includes the original PNGs,
optimized WebPs, `manifest.json` and `ARTWORK.txt` with generation prompts.
Promotional planning steps describe customization without promising financing.

The artwork is illustrative. Decorative destination lettering is part of the
poster art; package titles, prices, routes and actions remain accessible HTML
using the site's catalogue records. No competitor artwork, reviews or statistics
are used. Run `node scripts/preview-package-posters.mjs` against the local server
to capture desktop, tablet and phone layouts in both themes.

Customized Tours matches the supplied International / Within India card layout:
four portrait cards on desktop, destination lettering, real catalogue package
counts and starting prices, arrow controls and clickable pagination. Its eight
original people-free destination backgrounds, PNG masters and prompts are in
`public/images/home/customized/`. Great Vibes is served locally from
`public/fonts/great-vibes/` with its SIL Open Font License. Run
`node scripts/preview-customized-tours.mjs` for both tabs at six viewport/theme
combinations; the existing swipe deck remains available on phones.

All active wide promotional banners now share the exact supplied format:
**3840 x 764 pixels**, with a matching responsive aspect ratio and no minimum
height overrides. `src/data/panoramic-campaigns.ts` defines all 11 slides:
two above Upcoming Trips, three below Best Sellers, Kerala/Andaman/Meghalaya
between Customized Tours and Backpacking, and Annapurna/Sandakphu/Everest
immediately above Himalayan Treks. The previous single winter trek banner is
replaced. Trek poster actions open the local enquiry with the matching trek name.

Current background PNG/WebP files, original imagegen outputs and complete prompts
are in `public/images/home/panoramas-full-width/`. Every scene was recomposed for the
wide format with all main subjects inside the artwork. `scripts/save-panoramas.mjs`
removes only production guides and expands the complete scene to fill the requested
dimensions without cropping content or adding solid side padding. The previous
`panoramas-safe/` contain-fit versions and `panoramas/` cropped versions are retained
as inactive sources. Live
HTML supplies titles, catalogue prices and working actions. Smokum's local trek
lettering and Apache license are in `public/fonts/smokum/`.
Run `node scripts/preview-panoramic-posters.mjs` for every slide at five
viewport/theme combinations. `node scripts/export-panoramic-posters.mjs` exports
complete posters including typography and prices at exactly 3840 x 764 pixels
to `artifacts/poster-exports/`.

Destination corrections use [Pangong Lake](https://unsplash.com/photos/OXjY56wNoOg),
[Key Monastery](https://unsplash.com/s/photos/key-monastery),
[Meghalaya's waterfalls](https://unsplash.com/photos/jAmrQ59vD_0),
[Bhutan's Tiger's Nest](https://unsplash.com/photos/Q0IkDV2i4S4), and
[the Uttarakhand Himalayas](https://unsplash.com/photos/2qN_70dRbPU).
