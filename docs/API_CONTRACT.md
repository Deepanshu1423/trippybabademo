# Proposed REST API contracts

Every endpoint below is a proposal for a separate future backend. These routes are not implemented by this frontend. The supplied API adapters are integration preparation; mock mode remains the default.

Use a versioned base URL such as `/v1`, JSON responses, stable IDs/slugs and a `{ data: ... }` envelope. Proposed errors use `{ error: { code, message, fields? }, request_id? }`; the current client exposes a structured transport error and deliberately does not surface arbitrary backend messages. List adapters initially expect the full small catalogue. Paginated evolution should include `{ pagination: { page, pageSize, total, totalPages } }` and update repository loading explicitly.

## Packages and seasonal collections

| Method | Proposed path | Purpose |
| --- | --- | --- |
| GET | `/packages` | Catalogue, with optional destination, region, category, month, price and duration filters |
| GET | `/packages/:slug` | Complete package detail; 404 for missing records |
| GET | `/collections/christmas-new-year` | Seasonal records with artwork and collection grouping |
| GET | `/departures` | Upcoming departures, filterable by region, month, from/to date and package |

Package DTO example (list entries use the same model for the current bootstrap adapter):

```json
{
  "data": {
    "id": "pkg-1",
    "slug": "kashmir-a-little-piece-of-paradise",
    "title": "Kashmir: A Little Piece of Paradise",
    "destination": "Kashmir",
    "destination_slug": "kashmir",
    "region": "domestic",
    "category": "Domestic Trips",
    "duration": 6,
    "original_price": 18999,
    "price": 15999,
    "images": ["/images/destinations/kashmir.jpg"],
    "description": "Package introduction",
    "highlights": ["Dal Lake"],
    "itinerary": [{ "day": 1, "title": "Arrival", "description": "Arrival arrangements" }],
    "inclusions": ["Accommodation"],
    "exclusions": ["Flights"],
    "departures": [{ "date": "2026-12-24", "seats": 10 }],
    "start": "Srinagar",
    "end": "Srinagar",
    "months": ["December"],
    "badge": "Popular"
  }
}
```

Current domain prices are numeric INR amounts in major units and durations are days. Agree on currency/rounding explicitly when implementing bookings. Departure dates use `YYYY-MM-DD`; timestamps for future transactions should be UTC ISO strings. Availability is informational until confirmed by the backend reservation operation.

Seasonal list shape: `{ data: [{ package: <package DTO>, artwork: "/images/seasonal/poster-kerala.webp", group: "south", girls?: false, biking?: false }] }`. Group is one of `north`, `northeast`, `south`, `international`, `treks`. The package mapper converts `destination_slug` and `original_price` into `destinationSlug` and `originalPrice`.

Proposed departure response: `{ data: [{ id, package_id, date, seats, status }], pagination? }`. The existing `getUpcomingTrips(filters)` service currently derives departure rows from package data; replace that repository read when a dedicated availability endpoint is agreed.

## Destinations

`GET /destinations` and `GET /destinations/:slug` return destination DTOs:

```json
{ "data": { "name": "Kashmir", "slug": "kashmir", "region": "domestic", "image_url": "/images/destinations/kashmir.jpg", "mood": "A little closer to paradise", "description": "Destination introduction" } }
```

List responses wrap an array. The adapter maps `image_url` to `image`.

## Enquiries and trip interests

`POST /enquiries` accepts:

```json
{ "full_name": "Demo Traveller", "mobile": "9876543210", "email": "traveller@example.test", "destination": "Kashmir", "travel_date": "2027-01-20", "travellers": 2, "budget": "15000-30000", "requirements": "A relaxed itinerary" }
```

Proposed successful response: HTTP 201, `{ data: { id: "enquiry-123" } }`. Validation failures should use 422; rate limits should use 429. Server-side validation, abuse protection and appropriate consent handling remain backend responsibilities. This creates an enquiry, not a reservation.

`POST /enquiries/interests` accepts the short welcome planner's `full_name`, `country_code`, `mobile`, optional email/destination, category and `marketing_consent` boolean. It returns the same enquiry ID envelope. Consent must be recorded and respected by the backend before real communications are enabled.

## Bookings and payments

| Method | Proposed path | Purpose |
| --- | --- | --- |
| POST | `/bookings` | Authenticated reservation request with package_id, departure_id, travellers and quote reference |
| GET | `/bookings` | Current customer's reservations |
| GET | `/bookings/:id` | Authorized reservation detail |
| POST | `/bookings/:id/cancellation-requests` | Request cancellation under backend rules |

Proposed response: `{ data: { id, reference, package_id, departure_date, travellers, status, amount, currency } }`. Backend states, inventory holds and payment provider requirements must be agreed before implementing a booking form. Creation should support an agreed idempotency key. The backend verifies final prices and availability and owns all payment credentials/webhooks. No booking or payment request is currently sent.

## Authentication and profiles

Proposed endpoints: `POST /auth/login`, `POST /auth/logout`, `GET /auth/session`, `GET /me`, `PATCH /me`. The session may return `{ data: { user: { id, full_name, email, roles: ["customer"] } } }` for UI display. Session transport, expiry, verification, CSRF requirements and refresh behavior remain to be defined. Do not implement a fake token flow based on this proposal.

Backend roles include customer, admin, operations and sales. Admin/operations endpoints must enforce permissions server-side; hiding a frontend button is not authorization. The backend owns customer records and sensitive credentials.

## Blogs

`GET /blogs` and `GET /blogs/:slug` return `{ data: { slug, title, category, image_url, excerpt, read_time, paragraphs: [{ title, text }] } }`, or an array for the list. The mapper converts `image_url`/`read_time` into frontend `image`/`readTime`. The backend can later add publication metadata through an adapter update.

## Compatibility and empty responses

Use 404 for missing detail records and successful empty arrays for valid searches with no results. Never return mock records to disguise an API error. Preserve public slugs or provide redirects when changing them. Saved wishlist IDs and curated featured-poster mappings depend on stable IDs; configure those mappings when a real catalogue is adopted. The backend should not rely on illustrative prices, seats or dates in existing fixture files as live business data.
