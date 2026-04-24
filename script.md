# Demo Video Script - MoMA Catalogue Manager

Target length: **4 minutes 45 seconds to 5 minutes**.

The brief asks for a **2-5 minute** video. This script is deliberately paced close to 5 minutes so the demo can show the required deliverables and the higher-mark engineering decisions without running over.

## Before Recording

Start the app with the larger dataset seed:

```bash
SEED_LIMIT=10000 npm run dev
```

Open:

```txt
http://localhost:3000
```

Have the browser open on the homepage before recording. If you show the terminal briefly, show that Next.js is running locally and mention the `SEED_LIMIT=10000` command.

Prepare one demo artwork so you can type quickly:

```txt
Title: Demo Artwork
Artist: Conor Demo
Department: Painting & Sculpture
Classification: Painting
Date: Paris, late 1996
Medium: Acrylic and digital media
Thumbnail URL: leave blank
Source URL: leave blank
```

The complex date is intentional because it demonstrates the normalized `sortYear` engineering.

## 0:00-0:25 - Opening

Show the homepage.

Say:

> This is MoMA Catalogue Manager, my Enterprise App Development final assignment. It is a mobile-first responsive artwork catalogue management system built with Next.js, React, MongoDB, Mongoose, and MongoDB Memory Server.

Say:

> The application uses the real Museum of Modern Art artwork dataset. The full JSON file is included in the project, and for this demo I am running a 10,000-record seed so the app demonstrates large-dataset handling.

Point to the dashboard.

Say:

> The dashboard shows total records, current filtered results, and the top department across the full seeded database.

## 0:25-0:55 - Architecture Overview

Stay on the homepage.

Say:

> Architecturally, this is a client-service application. The React client calls RESTful Next.js API routes. Those routes act as controllers, while validation, database logic, pagination, search, filtering, and sorting are handled in separate library layers.

Say:

> The API supports the required CRUD operations: GET and POST on `/api/artworks`, and GET, PUT, and DELETE on `/api/artworks/:id`. There is also a stats endpoint for dashboard totals and filter options.

This tells the marker early that the project is not just a simple UI.

## 0:55-1:25 - Browse And Pagination

Show the artwork grid.

Say:

> This homepage is the equivalent frontend page used to test the REST services. It retrieves records from the API and displays them as catalogue cards.

Click **Next**.

Say:

> Instead of loading thousands of records into the browser at once, the app uses pagination. The backend accepts `page` and `limit` query parameters and returns metadata such as total records and total pages.

Click **Previous** if useful.

Say:

> This is important for the 10,000-record dataset because it keeps the interface responsive.

## 1:25-2:15 - Search, Filters, And Sorting

Use the search field inside **Refine Results**.

Suggested search:

```txt
Picasso
```

Say:

> Search is debounced, so the app waits briefly while the user types instead of sending an API request for every keystroke. The search checks useful fields such as title, artist, medium, date, department, and classification.

Clear the search or leave it if useful.

Apply a department filter:

```txt
Painting & Sculpture
```

Say:

> The filter dropdowns are populated from the database through the stats endpoint. They are not hardcoded, so they reflect the actual seeded dataset.

Say:

> The top department card remains based on the full 10,000-record seed, while the current results card updates as search and filters are applied.

Apply a classification filter:

```txt
Painting
```

Say:

> Filtering and search are handled by the service layer, which builds the Mongoose query and returns paginated results.

Change sort to **Date Oldest**.

Say:

> Date sorting uses extra data normalization. The MoMA `Date` field is messy; some records are simple years, while others contain values like `c. 1910`, `1940-1942`, or `Paris, late 1996`.

Change sort to **Date Newest**.

Say:

> To handle this, the app preserves the original date text for display but extracts a numeric `sortYear` during seeding and updates. Chronological sorting uses `sortYear`, so it is more accurate than simply sorting the raw text field alphabetically.

## 2:15-3:15 - Create And Update

Click **Add Artwork**.

Say:

> I will now demonstrate Create functionality. CRUD operations use modals so the user stays in context rather than moving to separate pages.

Fill in:

```txt
Title: Demo Artwork
Artist: Conor Demo
Department: Painting & Sculpture
Classification: Painting
Date: Paris, late 1996
Medium: Acrylic and digital media
```

Leave URL fields blank.

Say while filling:

> The form validates required fields such as title and artist. URL fields are optional, but if provided they must be valid URLs.

Click **Save**.

Say:

> Saving sends a POST request to `/api/artworks`. The backend validates the payload with Zod, calculates `sortYear` from the date, and stores the document through Mongoose.

Search:

```txt
Demo Artwork
```

Open **Edit**.

Change:

```txt
Title: Demo Artwork Updated
Date: c. 1910
```

Click **Save**.

Say:

> This demonstrates Update functionality. A PUT request is sent to the artwork ID endpoint. The update schema is partial, so fields I do not submit are not accidentally cleared. Since I changed the date, the service layer recalculates `sortYear`, this time using 1910.

## 3:15-3:45 - Delete And Defensive UX

Click **Delete** on the demo artwork.

Say:

> Delete is protected by a confirmation modal so the user does not accidentally remove a record.

Confirm deletion.

Say:

> This sends a DELETE request to the REST endpoint, refreshes the catalogue, and shows a success toast.

Say:

> The interface also includes loading skeletons, empty states, retry states, disabled buttons while saving, and fallback image cards. The MoMA dataset is real-world data, so missing image URLs and inconsistent date values are handled defensively.

## 3:45-4:35 - About Page And Required Documentation

Click **About this page**.

Say:

> The assignment requires an HTML subpage accessible through a button labelled About this page. This page explains how the application works, the technologies used, limitations, and alternative approaches.

Point to the architecture diagram.

Say:

> The diagram shows the flow from the responsive React client, to API routes, validation, the service layer, and MongoDB Memory Server.

Scroll to technologies.

Say:

> The main technologies are Next.js App Router, React, JavaScript, Mongoose, MongoDB Memory Server, Zod, Tailwind CSS, Lucide icons, and Framer Motion.

Scroll to dataset/limitations.

Say:

> The main limitation is that MongoDB Memory Server is in-memory. This makes the project easy to run for marking, but changes are lost when the server restarts. A production version would use persistent storage such as MongoDB Atlas.

Scroll to alternatives.

Say:

> Production alternatives would include standalone backend services, database indexes, cloud image storage, authentication, and role-based access control.

## 4:35-5:00 - Closing Summary

Return to the homepage if time allows.

Say:

> To summarize, the project meets the core requirements: it loads the artwork catalogue JSON, stores records in MongoDB, exposes RESTful CRUD endpoints, and provides a frontend interface for browsing, adding, updating, and deleting records.

Say:

> It also includes higher-mark enhancements: 10,000-record handling, pagination, debounced search, database-backed filters, normalized date sorting with `sortYear`, validation, error handling, responsive design, smooth modal transitions, and a polished MoMA-inspired interface.

Final sentence:

> The project can be installed with `npm install` and run with `npm run dev`, or with `SEED_LIMIT=10000 npm run dev` for the larger dataset demonstration.

Stop recording.

## Required Things To Show

- Homepage/dashboard
- 10,000-record dataset total
- Pagination
- Debounced search
- Department filter
- Classification filter
- Date sorting by normalized year
- Add artwork
- Edit artwork
- Delete artwork
- About this page
- Architecture diagram
- Limitations and alternatives

## Engineering Talking Points

Use these if you need a sentence during the recording:

- The API routes are controllers; the service layer owns business and database logic.
- MongoDB Memory Server makes the project easy to run without a separate MongoDB installation.
- The seed process samples across departments to avoid a one-category dataset demo.
- The original MoMA date is preserved, while `sortYear` supports chronological sorting.
- Zod protects the API from invalid create/update payloads.
- Standard API responses make the frontend easier to handle.
- Pagination prevents the browser from loading thousands of records at once.
- The UI handles missing image URLs with a designed fallback state.

## Common Mistakes To Avoid

- Do not exceed 5 minutes.
- Do not forget to delete the demo artwork.
- Do not call the app true microservices; call it a client-service architecture using RESTful API routes.
- Do not apologize for missing images. Explain that the fallback image state is intentional defensive UX for imperfect real-world data.
- Do not spend too long reading the README. Show the working app first.

## If Time Is Running Short

Prioritize:

```txt
CRUD
pagination
search/filter/sort
sortYear explanation
About page
limitations
```

Skip deeper implementation details if the recording is close to 5 minutes.
