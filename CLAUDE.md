# MoMA Catalogue Manager

Next.js 16 App Router, JavaScript, Mongoose and Zod. The [README](README.md) covers setup and the API.

- Keep API routes thin: validate with `lib/validation.js`, query in `lib/artworkService.js`, respond with `lib/apiResponse.js`.
- Keep the original `date` text for display. Sort with `sortYear` and `hasSortYear`.
- Never commit `data/Artworks.json`.
- There are no automated tests. After a change, run `npm run lint` and `npm run build` once, then try the affected page or route.
- Do what was asked. List other worthwhile work at the end and leave it alone.
