# TrippyBaba frontend architecture

The existing Next.js App Router application remains a working offline travel demo. Routes, sample records, local artwork, Outfit typography, blue branding and existing interactions are preserved. The requested compact footer, ringing phone icon, destination-linked hero inset and motion refinements are deliberate visual changes.

## Previous structure

`src/app` composed routes, but destination and blog routes also contained substantial presentation. `src/components/packages`, `destinations`, `seasonal` and `forms` owned business UI. Components imported arrays directly from `src/data`. Enquiry schemas lived inside components, and the layout provider implemented wishlist persistence.

## Current structure

```text
src/
  app/                         Existing routes, metadata, layouts and error/loading boundaries
  components/
    home/                      Homepage presentation and campaign artwork configuration
    layout/                    Navbar, footer, app UI context and page entrance
    ui/                        Reusable motion, headings, accordion and mobile decks
  features/
    packages/
      components/              Cards, filters, listings, detail and seasonal UI
      data/                    Unchanged package and seasonal fixtures
      hooks/use-packages.ts    Read the server-loaded client catalogue
      repositories/            PackageRepository, mock adapter and API adapter
      schemas/package-dto.ts   Runtime API validation and DTO-to-domain mapping
      services/                Async catalogue/detail/seasonal/upcoming operations
      types/                   TravelPackage, TripDeparture, HolidayTrip, upcoming models
      utils/                   Pure filtering, departure selection and PDF/text downloads
      index.ts                 Public server service/type exports
    destinations/              Components, fixtures, hooks, repositories, DTOs, services, types
    blogs/                     List/detail components, fixtures, hooks, repositories, DTOs, services, types
    enquiries/                 Forms, schemas, submission services, repository adapters, types
    wishlist/                  Browser persistence service and state hook
    catalog/                   Server orchestration and immutable client catalogue context
    bookings/types/            Future booking integration model; no backend implementation
    authentication/types/      Future user/role models; no fake login or protected routes
  config/                      Travel categories/months, FAQ copy and asset placement manifest
  lib/api/                     HTTP client, configuration, errors and runtime response parser
  lib/                         Shared formatting, theme and media helpers
  styles/experience.css        Shared motion and compact footer refinements
  types/                       Common transport types and compatibility type exports
docs/                          Architecture, integration instructions and proposed API contracts
```

Only implemented responsibilities have folders. No empty admin, payments or authentication screens were added. Shared UI belongs in `components/ui`; shared business presentation can go in `components/shared` when a real reuse case exists.

## Data flow

Server routes call feature service functions such as `getPackageBySlug`. Services select a repository from environment configuration. Mock repositories read unchanged fixtures; API repositories use the shared HTTP client, validate unknown JSON with Zod, and map snake_case DTOs to frontend domain models.

```text
Route / server layout -> feature service -> repository interface
                                        -> mock repository -> fixtures (default)
                                        -> API repository -> HTTP client -> future REST backend

Root layout -> getCatalog -> CatalogProvider -> feature hook -> interactive UI
Form -> submission service -> validation -> enquiry repository
Wishlist hook -> wishlist service -> browser storage
```

The root layout loads catalogue sources concurrently. React `cache` deduplicates service calls within a server render. `CatalogProvider` holds an immutable snapshot, not a second mutable store or a client fetch loop. Navigation, search, forms, related trips and interactive lists consume the same snapshot without bundling fixture imports into presentation components. For this small catalogue, a shared snapshot avoids repeated client fetching and preserves existing instant filtering. A larger backend catalogue should use route-scoped providers and paginated query hooks rather than expanding this initial payload indefinitely.

Campaign configuration remains local presentation data. Panorama prices and links are derived from the injected seasonal catalogue instead of a module-level fixture import. Fixture generation may reference another fixture; UI, hooks and API implementations must not.

## Boundaries and conventions

- Use `@/features/<feature>` for server service/type exports. Client components import the feature's `hooks/...` or `components/...` paths so server repository code stays out of client imports.
- Keep external DTO shapes in `schemas` and domain names in `types`. Update adapters when a backend contract changes; keep UI props stable.
- Put URL/filter transformations and other reusable calculations in feature `utils`. Keep route components focused on retrieval, metadata, not-found handling and composition.
- Keep form schemas and submission behavior outside JSX. Demo submissions validate but do not send, persist or log personal details.
- Retain `@/types` as a type-only compatibility entry point; it re-exports feature-owned models rather than duplicating definitions.
- No database driver, ORM, backend route, payment SDK or fake credentials were added.

## Motion and scrolling

Scrolling stays native, with smooth anchor/programmatic navigation. A shared IntersectionObserver reveals sections once, and inserted content is registered through a batched MutationObserver. There is no per-scroll React update or scroll interception. Existing mobile deck gestures and component animations remain in place. Phone ringing and hero image transitions use compositor-friendly transforms/opacity. Reduced-motion preferences disable added movement and smooth scrolling. Autoplay pauses during interaction, when offscreen, or while the tab is hidden.

## Where future modules belong

Add bookings/payment presentation under `features/bookings` after the backend defines reservations and payment states. Session acquisition and user models belong under `features/authentication`; session-aware server orchestration belongs in layouts/services. Profile, reviews and admin can become separate feature modules when implemented. Backend services must enforce authorization, availability and final prices regardless of frontend checks.

## Integration starting points

Backend developers should read `lib/api`, each feature's `repositories`, `schemas` and `types`, plus `features/catalog/catalog-service.ts`. `API_INTEGRATION.md` explains configuration and adapter replacement. `API_CONTRACT.md` describes proposals, not deployed endpoints.

## Migration inventory

| Previous location | Current owner |
| --- | --- |
| `components/packages/*` and `components/seasonal/*` | `features/packages/components/` |
| `components/destinations/*` | `features/destinations/components/` |
| `components/forms/enquiry-form.tsx`, layout welcome planner | `features/enquiries/components/` |
| `data/packages.ts`, `data/seasonal.ts` | `features/packages/data/` |
| `data/destinations.ts` | `features/destinations/data/` |
| Blogs inside `data/content.ts` | `features/blogs/data/blogs.ts` |
| FAQ copy, months/categories, home media manifest | `config/site-content.ts`, `config/travel.ts`, `config/home-media.json` |
| Designed posters and panorama configuration | `components/home/data/` |
| `lib/filters.ts`, `lib/trip-download.ts` | `features/packages/utils/` |
| Destination/blog route presentation | Feature detail/list components |
| Inline enquiry schemas | `features/enquiries/schemas/` |
| Wishlist storage in the app provider | `features/wishlist/services/` and `hooks/` |

New implementation files are the feature repository interfaces and mock/API adapters, async services, typed client catalogue hooks/provider, DTO schemas/mappers, HTTP foundation, wishlist service/hook, future user/booking models, root error fallback, shared experience stylesheet, environment template and integration documentation. Test imports and asset-maintenance scripts now point at the new owners. Previous implementations were moved or split rather than retained as duplicate runtime modules.

## Verification results

- `npm run typecheck`: passed with strict TypeScript and generated Next route types.
- `npm test`: 19 tests passed, including HTTP failures/timeouts/cancellation, DTO validation, offline repositories, catalogue preservation, wishlist storage, filtering, artwork and document downloads.
- `npm run build`: passed on the final source; 87 pages generated, including internal framework pages.
- Production HTTP audit: all 85 public prerendered routes returned 200; an unknown route returned 404. Evidence is in `artifacts/verification/production-routes.json`.
- Production Playwright verification: 14 tests passed across desktop and mobile, covering the destination inset, compact footer, phone/reduced-motion behavior, package gallery/pricing/downloads, seasonal navigation/filters, wishlist reload/removal and welcome form completion.
- The earlier development regression run had 34 passes, two skips and two mobile failures. The wishlist navigation/persistence timing was fixed; both affected checks passed in the final production run. The entire development suite was not repeated after that fix.
- A source import audit found no direct fixture imports in presentation components and no static runtime import cycles. Existing package, seasonal, destination, blog and media-manifest contents were compared with the original records and preserved.
- `git diff --check`: passed. Desktop/mobile screenshots had no horizontal overflow or page errors.
- ESLint could not run: the repository has no installed/configured ESLint, and the offline package cache did not contain it. No dependencies were added solely for linting.

Remaining integration work is the actual backend, agreed live contracts, session/payment behavior and real-launch copy; those are intentionally not implemented in this frontend refactor.

## File inventory for this update

### Moved files

| From | To |
| --- | --- |
| `src/components/packages/filter-panel.tsx` | `src/features/packages/components/filter-panel.tsx` |
| `src/components/packages/package-card.tsx` | `src/features/packages/components/package-card.tsx` |
| `src/components/packages/package-detail.tsx` | `src/features/packages/components/package-detail.tsx` |
| `src/components/packages/package-listing.tsx` | `src/features/packages/components/package-listing.tsx` |
| `src/components/packages/trip-detail-sections.tsx` | `src/features/packages/components/trip-detail-sections.tsx` |
| `src/components/packages/upcoming-departures.tsx` | `src/features/packages/components/upcoming-departures.tsx` |
| `src/components/seasonal/seasonal-extras.tsx` | `src/features/packages/components/seasonal-extras.tsx` |
| `src/components/seasonal/seasonal-page.tsx` | `src/features/packages/components/seasonal-page.tsx` |
| `src/components/seasonal/snowfall.tsx` | `src/features/packages/components/snowfall.tsx` |
| `src/components/destinations/destination-card.tsx` | `src/features/destinations/components/destination-card.tsx` |
| `src/components/destinations/destination-listing.tsx` | `src/features/destinations/components/destination-listing.tsx` |
| `src/data/packages.ts` | `src/features/packages/data/packages.ts` |
| `src/data/seasonal.ts` | `src/features/packages/data/seasonal.ts` |
| `src/data/destinations.ts` | `src/features/destinations/data/destinations.ts` |
| `src/data/designed-posters.ts` | `src/components/home/data/designed-posters.ts` |
| `src/data/panoramic-campaigns.ts` | `src/components/home/data/panoramic-campaigns.ts` |
| `src/data/home-media.json` | `src/config/home-media.json` |
| `src/lib/filters.ts` | `src/features/packages/utils/filters.ts` |
| `src/lib/trip-download.ts` | `src/features/packages/utils/trip-download.ts` |
| `src/components/forms/enquiry-form.tsx` | `src/features/enquiries/components/enquiry-form.tsx` |
| `src/components/layout/welcome-trip-dialog.tsx` | `src/features/enquiries/components/welcome-trip-dialog.tsx` |

### Created or extracted files

- `.env.example`
- `docs/API_CONTRACT.md`
- `docs/API_INTEGRATION.md`
- `docs/ARCHITECTURE.md`
- `src/app/global-error.tsx`
- `src/config/site-content.ts`
- `src/config/travel.ts`
- `src/features/authentication/types/index.ts`
- `src/features/blogs/components/blog-detail.tsx`
- `src/features/blogs/components/blog-list.tsx`
- `src/features/blogs/data/blogs.ts`
- `src/features/blogs/hooks/use-blogs.ts`
- `src/features/blogs/index.ts`
- `src/features/blogs/repositories/api-blog-repository.ts`
- `src/features/blogs/repositories/blog-repository.ts`
- `src/features/blogs/repositories/mock-blog-repository.ts`
- `src/features/blogs/schemas/blog-dto.ts`
- `src/features/blogs/services/blog-service.ts`
- `src/features/blogs/types/index.ts`
- `src/features/bookings/types/index.ts`
- `src/features/catalog/catalog-provider.tsx`
- `src/features/catalog/catalog-service.ts`
- `src/features/catalog/types.ts`
- `src/features/destinations/components/destination-detail.tsx`
- `src/features/destinations/hooks/use-destinations.ts`
- `src/features/destinations/index.ts`
- `src/features/destinations/repositories/api-destination-repository.ts`
- `src/features/destinations/repositories/destination-repository.ts`
- `src/features/destinations/repositories/mock-destination-repository.ts`
- `src/features/destinations/schemas/destination-dto.ts`
- `src/features/destinations/services/destination-service.ts`
- `src/features/destinations/types/index.ts`
- `src/features/enquiries/index.ts`
- `src/features/enquiries/repositories/api-enquiry-repository.ts`
- `src/features/enquiries/repositories/enquiry-repository.ts`
- `src/features/enquiries/repositories/mock-enquiry-repository.ts`
- `src/features/enquiries/schemas/enquiry-schema.ts`
- `src/features/enquiries/schemas/welcome-schema.ts`
- `src/features/enquiries/services/enquiry-service.ts`
- `src/features/enquiries/types/index.ts`
- `src/features/packages/hooks/use-packages.ts`
- `src/features/packages/index.ts`
- `src/features/packages/repositories/api-package-repository.ts`
- `src/features/packages/repositories/mock-package-repository.ts`
- `src/features/packages/repositories/package-repository.ts`
- `src/features/packages/schemas/package-dto.ts`
- `src/features/packages/services/package-service.ts`
- `src/features/packages/types/index.ts`
- `src/features/packages/utils/upcoming-trips.ts`
- `src/features/wishlist/hooks/use-wishlist.ts`
- `src/features/wishlist/index.ts`
- `src/features/wishlist/services/wishlist-service.ts`
- `src/lib/api/api-config.ts`
- `src/lib/api/api-error.ts`
- `src/lib/api/http-client.ts`
- `src/lib/api/parse-response.ts`
- `src/styles/experience.css`
- `src/types/common.ts`
- `tests/api-foundation.test.ts`
- `tests/e2e/experience.spec.ts`
- `tests/repositories.test.ts`
