import { ImageOff } from "lucide-react";

export function ArtworkSkeletonGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="min-h-[420px] animate-pulse border border-neutral-200"
        >
          <div className="aspect-[4/3] bg-neutral-100" />
          <div className="space-y-4 p-4">
            <div className="h-3 w-24 bg-neutral-200" />
            <div className="h-6 w-4/5 bg-neutral-200" />
            <div className="h-4 w-2/3 bg-neutral-200" />
            <div className="h-20 bg-neutral-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ hasActiveFilters, clearFilters }) {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center border border-dashed border-neutral-300 px-5 text-center">
      <ImageOff className="h-12 w-12 text-neutral-400" aria-hidden="true" />
      <h2 className="mt-4 text-2xl font-semibold">No artworks found</h2>
      <p className="mt-2 max-w-md text-neutral-600">
        No artworks found matching your criteria.
      </p>
      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearFilters}
          className="mt-5 inline-flex min-h-11 items-center justify-center border border-neutral-950 px-4 text-sm font-semibold transition hover:bg-neutral-950 hover:text-white"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center border border-neutral-950 px-5 text-center">
      <h2 className="text-2xl font-semibold">Unable to load artworks</h2>
      <p className="mt-2 max-w-md text-neutral-600">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex min-h-11 items-center justify-center border border-neutral-950 px-4 text-sm font-semibold transition hover:bg-neutral-950 hover:text-white"
      >
        Tap to Retry
      </button>
    </div>
  );
}
