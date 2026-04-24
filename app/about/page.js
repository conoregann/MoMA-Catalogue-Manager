import Link from "next/link";

export const metadata = {
  title: "About | MoMA Catalogue Manager",
};

const technologies = [
  ["Next.js App Router", "React frontend and RESTful API routes in one project."],
  ["Mongoose", "Schema-based access to MongoDB artwork records."],
  ["mongodb-memory-server", "Runs MongoDB locally with no separate database setup."],
  ["Zod", "Validates create and update requests before database writes."],
  ["Tailwind CSS", "Mobile-first responsive styling."],
  ["Framer Motion", "Smooth modal, drawer, and card transitions."],
  ["Lucide React", "Consistent interface icons."],
];

const features = [
  "Paginated catalogue browsing for large datasets",
  "Debounced search across title, artist, medium, date, and category fields",
  "Department and classification filters populated from the database",
  "Sorting by title, normalized artwork year, and newest records",
  "Create, update, and delete artwork records through responsive modals",
  "Loading skeletons, empty states, retry states, and success feedback",
  "Mobile filter drawer and touch-friendly controls",
];

const architectureSteps = [
  {
    label: "Responsive React Client",
    detail: "Search, filters, pagination, CRUD modals, and catalogue cards.",
  },
  {
    label: "RESTful API Routes",
    detail: "Next.js controllers receive HTTP requests and return JSON.",
  },
  {
    label: "Validation Layer",
    detail: "Zod checks create and update payloads before database writes.",
  },
  {
    label: "Service Layer",
    detail: "Business logic for search, filtering, sorting, stats, and CRUD.",
  },
  {
    label: "MongoDB Memory Server",
    detail: "Mongoose stores a seeded subset of the real MoMA dataset.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white px-5 py-8 text-neutral-950 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center border border-neutral-950 px-4 text-sm font-semibold transition hover:bg-neutral-950 hover:text-white"
        >
          Back to catalogue
        </Link>

        <header className="mt-10">
          <p className="text-xs font-semibold uppercase text-neutral-500">
            Required assignment subpage
          </p>
          <h1 className="mt-2 text-3xl font-semibold sm:text-5xl">
            About this page
          </h1>
          <p className="mt-5 max-w-3xl leading-8 text-neutral-700">
            MoMA Catalogue Manager is a mobile-first responsive web application
            for browsing and managing artwork records from the Museum of Modern
            Art collection dataset.
          </p>
        </header>

        <section className="mt-10 space-y-5 border-t border-neutral-200 pt-8">
          <h2 className="text-xl font-semibold">How It Works</h2>
          <p className="leading-8 text-neutral-700">
            The application follows a client-service architecture. The
            responsive React client communicates with RESTful API endpoints
            provided by Next.js API routes. These endpoints act as controllers,
            validating request data and passing work to a dedicated service
            layer. The service layer performs pagination, search, filtering,
            sorting, and CRUD operations through Mongoose.
          </p>

          <div className="grid gap-3 lg:grid-cols-5">
            {architectureSteps.map((step, index) => (
              <article
                key={step.label}
                className="relative border border-neutral-200 p-4"
              >
                <span className="block text-xs font-semibold uppercase text-neutral-500">
                  Step {index + 1}
                </span>
                <h3 className="mt-2 font-semibold">{step.label}</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-700">
                  {step.detail}
                </p>
                {index < architectureSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mt-4 block text-2xl leading-none text-neutral-400 lg:absolute lg:-right-3 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2"
                  >
                    →
                  </span>
                )}
              </article>
            ))}
          </div>

          <div className="border border-neutral-200 bg-neutral-50 p-4 text-sm leading-7 text-neutral-700">
            <p>
              Example flow: a user searches for an artwork, the browser sends a
              GET request to <span className="font-mono">/api/artworks</span>,
              the API route validates query parameters, the service layer builds
              a Mongoose query, and MongoDB returns paginated results to the
              catalogue grid.
            </p>
          </div>
        </section>

        <section className="mt-10 border-t border-neutral-200 pt-8">
          <h2 className="text-xl font-semibold">Implemented Features</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="border border-neutral-200 p-4">
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 border-t border-neutral-200 pt-8">
          <h2 className="text-xl font-semibold">Technologies Used</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {technologies.map(([name, description]) => (
              <article key={name} className="border border-neutral-200 p-4">
                <h3 className="font-semibold">{name}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-700">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 space-y-4 border-t border-neutral-200 pt-8">
          <h2 className="text-xl font-semibold">Dataset</h2>
          <p className="leading-8 text-neutral-700">
            The project includes the real MoMA Artworks JSON dataset in the
            data folder. The file contains more than 160,000 records. For
            performance during marking, the application seeds a configurable
            subset into MongoDB Memory Server on startup. The default seed limit
            is 1,000 records, and it can be raised to 10,000 records using an
            environment variable. The seeding process samples across MoMA
            departments so the catalogue demonstrates a broader set of filters
            and classifications during development. Since MoMA date values can
            include text such as locations, approximate dates, or ranges, the
            app keeps the original date for display and extracts a numeric
            sortYear where possible for cleaner chronological sorting.
          </p>
        </section>

        <section className="mt-10 space-y-4 border-t border-neutral-200 pt-8">
          <h2 className="text-xl font-semibold">Limitations</h2>
          <p className="leading-8 text-neutral-700">
            The database is in-memory to simplify grading, so additions,
            updates, and deletions are lost when the Node.js server restarts.
            The real dataset is large, so the app intentionally seeds a subset
            rather than all records. Image URLs also rely on external MoMA
            hosting and may not always be available, so the interface includes a
            fallback image state.
          </p>
        </section>

        <section className="mt-10 space-y-4 border-t border-neutral-200 pt-8">
          <h2 className="text-xl font-semibold">Alternative Approaches</h2>
          <p className="leading-8 text-neutral-700">
            A production version could use MongoDB Atlas for persistent
            storage, standalone backend services instead of colocated Next.js
            API routes, compound indexes for high-volume search, S3-compatible
            object storage and a CDN for image assets, and JWT or OAuth
            authentication with role-based access control.
          </p>
        </section>
      </div>
    </main>
  );
}
