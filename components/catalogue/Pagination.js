import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, pages, isLoading, setPage }) {
  return (
    <nav className="mt-8 flex items-center justify-between border-t border-neutral-200 pt-5">
      <button
        type="button"
        disabled={page <= 1 || isLoading}
        onClick={() => setPage((currentPage) => Math.max(currentPage - 1, 1))}
        className="inline-flex min-h-11 items-center gap-2 border border-neutral-300 px-4 text-sm font-semibold transition enabled:hover:border-neutral-950 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        Previous
      </button>
      <p className="text-sm font-semibold">
        {page} / {pages}
      </p>
      <button
        type="button"
        disabled={page >= pages || isLoading}
        onClick={() =>
          setPage((currentPage) => Math.min(currentPage + 1, pages))
        }
        className="inline-flex min-h-11 items-center gap-2 border border-neutral-300 px-4 text-sm font-semibold transition enabled:hover:border-neutral-950 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
