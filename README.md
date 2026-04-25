# MoMA Catalogue Manager

Mobile-first artwork catalogue management system for the Enterprise App Development final assignment.

This project uses **Next.js App Router** to provide both the responsive React frontend and RESTful API endpoints in one clean submission. The application follows a **client-service architecture**: the React client communicates with Next.js API routes, the API routes act as controllers, business/data logic is handled in a service layer, and artwork records are stored in MongoDB through Mongoose.

## Quick Start

Install dependencies:

```bash
npm install
```

Run with the default 1,000-record seed:

```bash
npm run dev
```

Run with the larger 10,000-record assignment seed:

```bash
SEED_LIMIT=10000 npm run dev
```

Open:

```txt
http://localhost:3000
```

If the server is already running, stop it with `Ctrl+C` before changing `SEED_LIMIT`. The database is in-memory, so restarting the server creates a fresh database and triggers seeding again.

Build check:

```bash
npm run build
```

Run the production build locally:

```bash
npm run start
```

## Assignment Requirement Coverage

| Requirement | Implementation |
| --- | --- |
| Next.js or Node.js project | Next.js App Router |
| Load artwork catalogue JSON | Real MoMA `data/Artworks.json` |
| Store data in MongoDB | Mongoose with `mongodb-memory-server` |
| RESTful endpoints | `/api/artworks`, `/api/artworks/[id]`, `/api/artworks/stats` |
| Create item | `POST /api/artworks` and Add Artwork modal |
| Retrieve items | `GET /api/artworks` with pagination/search/filter/sort |
| Update item | `PUT /api/artworks/:id` and Edit modal |
| Delete item | `DELETE /api/artworks/:id` and confirmation modal |
| Frontend equivalent to `index.html` | `app/page.js` catalogue interface |
| README instructions | This file |
| Required About page | `/about`, linked by the "About this page" button |

## Implemented Enhancements

- Large-dataset pagination with API metadata
- Debounced search across title, artist, medium, date, department, and classification
- Database-backed department and classification filters
- Sorting by title, normalized artwork year, and newest records
- Normalized `sortYear` extraction for messy MoMA date values
- Varied department seeding instead of simply taking the first records
- Dashboard cards for total records, current filtered results, and top department within the current result set
- Responsive mobile-first layout
- Mobile filter drawer
- Add, edit, and delete modals
- Delete confirmation flow
- Loading skeletons
- Empty state with clear filters action
- Error state with retry action
- Missing-image fallback cards
- Success toast messages
- Zod server-side validation
- Frontend form validation
- Standardized API responses
- Service-layer architecture
- Required About page with architecture diagram, limitations, and alternatives

## Tech Stack

- **Next.js App Router**: React frontend and API routes
- **JavaScript and React**: client-side interface and state
- **MongoDB Memory Server**: zero-setup local MongoDB for marking
- **Mongoose**: MongoDB schema and query layer
- **Zod**: request validation
- **Tailwind CSS**: responsive styling
- **Lucide React**: icons
- **Framer Motion**: modal, drawer, toast, and card transitions

## Project Structure

```txt
app/page.js                        Catalogue page entry point
app/about/page.js                  Required About this page route
app/api/artworks/route.js          REST controller for list/create
app/api/artworks/[id]/route.js     REST controller for read/update/delete
app/api/artworks/stats/route.js    Dashboard/filter metadata endpoint
components/catalogue/              Reusable catalogue UI components
lib/artworkService.js              Service layer for database/business logic
lib/db.js                          MongoDB connection, seeding, normalization
lib/validation.js                  Zod validation schemas
lib/apiResponse.js                 Standard API response helpers
models/Artwork.js                  Mongoose artwork model
data/Artworks.json                 Real MoMA artwork dataset
script.md                          Suggested video demonstration script
```

## Dataset And Seeding

The real MoMA artwork dataset is included at:

```txt
data/Artworks.json
```

The file contains **160,627 records** and is approximately **138 MB**.

On startup, the app:

1. Starts MongoDB Memory Server.
2. Connects using Mongoose.
3. Checks whether the database is empty.
4. Reads `data/Artworks.json`.
5. Selects a configurable subset of records.
6. Normalizes useful fields.
7. Inserts the records into MongoDB.

The application expects the real dataset to exist at `data/Artworks.json`. If this file is missing, startup fails with a clear setup error rather than silently using placeholder data.

The default seed size is 1,000 records:

```bash
npm run dev
```

The larger assignment-style seed is 10,000 records:

```bash
SEED_LIMIT=10000 npm run dev
```

The seeding logic samples across MoMA departments rather than simply using the first records in the JSON file. This gives the demo database a wider mix of departments and classifications.

## Normalized Date Sorting

The MoMA `Date` field is not always a clean year. Some values contain text, approximate dates, places, or ranges:

```txt
Paris, late 1996
c. 1910
1940-1942
n.d.
```

The app preserves the original date text for display, but extracts a numeric `sortYear` when possible:

```txt
Paris, late 1996 -> 1996
c. 1910 -> 1910
1940-1942 -> 1940
```

Date sorting uses `sortYear` and `hasSortYear`, so `Date Oldest` and `Date Newest` behave chronologically instead of sorting raw strings alphabetically.

## REST API

### Endpoints

- `GET /api/artworks?page=1&limit=20`
- `GET /api/artworks?search=picasso&department=Painting%20%26%20Sculpture`
- `GET /api/artworks?sort=date-desc`
- `POST /api/artworks`
- `GET /api/artworks/:id`
- `PUT /api/artworks/:id`
- `DELETE /api/artworks/:id`
- `GET /api/artworks/stats`

### Successful List Response

```json
{
  "success": true,
  "data": [],
  "meta": {
    "total": 10000,
    "page": 1,
    "limit": 20,
    "pages": 500
  }
}
```

### Successful Stats Response

```json
{
  "success": true,
  "data": {
    "total": 10000,
    "filtered": 245,
    "topDepartment": "Painting & Sculpture",
    "departments": [],
    "classifications": []
  }
}
```

`total` describes the full seeded database. `filtered` and `topDepartment` describe the active search/filter result set.

### Error Response

```json
{
  "success": false,
  "error": "Validation failed",
  "details": []
}
```

## Architecture Notes

The API routes are intentionally thin controllers. They parse the HTTP request, validate input using Zod, call the service layer, and return standardized JSON responses.

The service layer handles:

- MongoDB queries
- pagination
- search
- filtering
- sorting
- normalized year handling
- dashboard statistics
- create/update/delete operations

The database layer handles:

- MongoDB Memory Server startup
- Mongoose connection caching
- concurrency-safe startup/seeding
- varied department seeding
- MoMA field normalization
- `sortYear` extraction

## Manual Test Plan

1. `GET /api/artworks?page=1&limit=20` returns records and pagination metadata.
2. `GET /api/artworks?search=warhol` returns search results.
3. `GET /api/artworks?department=Painting%20%26%20Sculpture` filters by department.
4. `GET /api/artworks?sort=date-desc` sorts by normalized year.
5. `GET /api/artworks/stats` returns totals and filter options.
6. `POST /api/artworks` with a missing title returns a `400` validation error.
7. `POST /api/artworks` with valid JSON creates an artwork.
8. `PUT /api/artworks/:id` updates an artwork without clearing omitted fields.
9. `DELETE /api/artworks/:id` deletes an artwork and returns a success message.

## Suggested Video Demo Flow

Use [script.md](script.md) for the full script.

Recommended flow:

1. Start with `SEED_LIMIT=10000 npm run dev`.
2. Show dashboard and 10,000-record seed.
3. Demonstrate pagination.
4. Demonstrate debounced search.
5. Apply department and classification filters.
6. Demonstrate `Date Oldest` / `Date Newest` and explain `sortYear`.
7. Add a new artwork with a complex date such as `Paris, late 1996`.
8. Edit the artwork and explain partial update handling.
9. Delete the artwork with confirmation.
10. Open About this page and explain architecture, limitations, and alternatives.

## Limitations

- MongoDB Memory Server is in-memory, so records created, updated, or deleted during a session are lost when the Node.js server restarts.
- The app seeds a configurable subset of the 160,627-record dataset rather than all records, to keep marking and development practical.
- MoMA image URLs are not always present or reliable, so the interface includes fallback image cards.
- Authentication, user profiles, and purchase records are not implemented. They are discussed as production/future-work alternatives rather than being added as unstable extra scope.

## Production Alternatives

In a production version, this app could be extended with:

- MongoDB Atlas for persistent storage
- standalone backend services
- compound database indexes for high-volume search/filtering
- object storage and CDN delivery for artwork images
- authentication with JWT/OAuth
- role-based access control
- automated API and integration tests
