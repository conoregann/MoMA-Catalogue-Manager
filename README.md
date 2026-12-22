# MoMA Catalogue Manager

A mobile-first app for browsing and editing artworks from the MoMA collection. Built with Next.js, MongoDB and Mongoose for an Enterprise App Development module.

- Search, filter, sort and page through artworks
- Add, edit and delete records, with validation in the form and the API
- Sort by year even when dates are messy: `c. 1910` and `Paris, late 1996` both work

## Run

Requires Node.js 20.9+.

1. Install the dependencies with `npm ci`.
2. Download `Artworks.json` from the [MoMA collection repository](https://github.com/MuseumofModernArt/collection) and save it as `data/Artworks.json`. It is too large to commit, and the app can't fill an empty database without it.
3. Run `npm run dev` and open [localhost:3000](http://localhost:3000).

By default the app starts a temporary in-memory MongoDB, so changes are lost when the server stops.

| Variable | Default | Purpose |
| --- | --- | --- |
| `SEED_LIMIT` | `1000` | Records to load, spread across departments |
| `MONGODB_URI` | In-memory database | Use a persistent MongoDB instead |
| `MONGODB_DB` | `moma_catalogue` | Database name |

## API

| Route | Methods |
| --- | --- |
| `/api/artworks` | `GET` (`page`, `limit`, `search`, `department`, `classification`, `sort`), `POST` |
| `/api/artworks/:id` | `GET`, `PUT`, `DELETE` |
| `/api/artworks/stats` | `GET` totals and filter options |

Responses are `{ success, data, meta }` or `{ success, error, details }`.

## Structure

| Path | Purpose |
| --- | --- |
| `app` | Pages and API routes. `/about` explains the design |
| `components/catalogue` | Catalogue interface |
| `lib` | Queries, database connection, seeding and validation |
| `models` | Artwork schema |

## Limits

There is no authentication and there are no automated tests. Some MoMA image links are missing or broken, so cards have a fallback.

[Security](SECURITY.md) · [MIT licence](LICENSE), which does not cover MoMA's data
