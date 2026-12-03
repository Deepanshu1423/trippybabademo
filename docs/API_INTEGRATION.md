# Connecting a future backend

## Current behavior

Mock mode is enabled by default. Existing packages, departures, destinations and articles are unchanged. Forms validate locally and return an explicit demo result without sending or storing personal details. Wishlist IDs remain in browser storage. There is no authentication, booking, payment or admin backend.

## Configuration

Copy `.env.example` to `.env.local` when configuring a deployment:

```dotenv
NEXT_PUBLIC_USE_MOCK_DATA=false
NEXT_PUBLIC_API_BASE_URL=https://your-travel-api.example/v1
NEXT_PUBLIC_API_TIMEOUT_MS=10000
```

These are placeholders. No such backend is provided. Both an explicit `false` flag and a nonempty API base URL are required to select API repositories. Without a URL, the application keeps working as a mock demo. `NEXT_PUBLIC_*` settings are public and fixed at build time; restart development/rebuild deployment after changes. Never use these settings for database credentials, payment secrets or private API keys. `.env` files are ignored; `.env.example` is the tracked template.

## Adapter workflow

1. Agree on the actual contracts in `API_CONTRACT.md` with the backend developer.
2. Implement or adjust `api-package-repository.ts`, `api-destination-repository.ts`, `api-blog-repository.ts` and `api-enquiry-repository.ts`. Preserve each repository interface.
3. Update the Zod DTO schemas and mappers alongside adapters. Presentation receives the same `TravelPackage`, `Destination`, `Blog` and submission-result models.
4. Select API mode through configuration. Services automatically choose adapters; components keep using their feature hooks and props.
5. Add approved image origins to Next's `images.remotePatterns` before returning remote image URLs. Preserve stable slugs and IDs where existing saved trips or curated campaign mappings need continuity.
6. Test empty catalogues, missing records, HTTP failures, invalid payloads and slow requests before release. Update demo copy, policies, official contact information and consent wording as part of the real launch.

Read adapters currently expect complete catalogue responses shaped as `{ data: [...] }`. The proposed collection endpoint also supplies seasonal artwork/group metadata. If the backend paginates these endpoints, implement pagination in the repository or replace the small catalogue snapshot with route-scoped paginated query hooks; do not silently render only the first page. Shared `Pagination` and `PaginatedResponse<T>` models are available.

## HTTP foundation

`lib/api/http-client.ts` supports typed GET/POST/PUT/PATCH/DELETE operations, query encoding, JSON bodies, custom headers, AbortSignal cancellation and a configurable timeout. It keeps a base URL prefix such as `/v1`, handles empty responses, and throws `ApiError` with `configuration`, `http`, `network`, `timeout`, `cancelled` or `invalid-response` codes. Feature adapters validate unknown JSON before mapping it. The HTTP client does not log request bodies or attach invented tokens. No automatic retry is applied to mutation requests.

Supply an AbortSignal for future cancelable searches. Consider backend request limits and endpoint-specific timeouts instead of a single long timeout for every operation. Keep transport errors distinguishable from empty successful results and missing-record 404s.

## Loading, errors and caching

Server routes await services and retain existing `loading.tsx`, Suspense boundaries and `notFound()` behavior. Missing package/destination/blog records return undefined; adapters only translate HTTP 404 to missing data and rethrow other failures. Existing route errors can be retried through `app/error.tsx`. API errors during root catalogue loading affect the root layout and require the root fallback (`app/global-error.tsx`).

Enquiry forms await submission, disable the submit control while pending, show inline errors on failure, and distinguish a real submitted result from a demo confirmation. Never claim a booking/payment succeeded based on an enquiry response.

React `cache` prevents duplicate reads during one server render. It does not establish a durable catalogue cache or personalized session cache. Define freshness, revalidation and pagination with the backend before public integration. Do not cache user-specific account data across users.

## Authentication later

`features/authentication/types` defines customer, admin, operations and sales roles without implementing sign-in. Add a session service and server-only session integration when the backend defines its mechanism. Prefer backend-managed secure session handling; a cross-origin cookie flow requires coordinated CORS, cookie attributes and explicit client credentials configuration. Current requests use `credentials: same-origin`; server fetches do not implicitly forward a user's browser cookies.

If a server-side BFF becomes necessary for session exchange or private upstream credentials, add only the required routes and document that boundary then. Never put private tokens in public environment variables or treat localStorage roles as authorization. Future server routes/layouts can check sessions for user experience, while the backend must enforce every protected operation.

## Ownership

The backend owns the database, availability, booking state transitions, payment verification, permission enforcement, refunds and final quotes. The frontend owns presentation, local form feedback, stateful navigation and mapping verified responses into domain models. Add no Prisma/MySQL credentials or duplicate backend business logic here.

## Developer map

| Concern | Location |
| --- | --- |
| Transport/configuration/errors | `src/lib/api/` |
| Package/seasonal/departure reads | `src/features/packages/repositories/`, `services/`, `schemas/`, `types/` |
| Destination reads | `src/features/destinations/repositories/`, `schemas/`, `types/` |
| Blog reads | `src/features/blogs/repositories/`, `schemas/`, `types/` |
| Enquiry payloads and submission | `src/features/enquiries/schemas/`, `repositories/`, `services/` |
| Server bootstrap / client snapshot | `src/features/catalog/` |
| Future sessions and reservations | `src/features/authentication/types/`, `src/features/bookings/types/` |

Run `npm run typecheck`, `npm test`, `npm run build` and the relevant Playwright suite after changing an adapter. ESLint is not currently installed or configured in this repository.
