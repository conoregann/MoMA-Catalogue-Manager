"use client";

import { Loader2, Search, X } from "lucide-react";
import { sortOptions } from "@/components/catalogue/helpers";

export default function FiltersPanel({
  filters,
  departments,
  classifications,
  hasActiveFilters,
  isRefreshing,
  onChange,
  onClear,
}) {
  return (
    <div className="border border-neutral-200 bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Refine Results</h2>
        {isRefreshing && (
          <Loader2 className="h-4 w-4 animate-spin text-neutral-500" aria-hidden="true" />
        )}
      </div>

      <div className="mt-5 space-y-5">
        <SearchField
          value={filters.search}
          onChange={(value) => onChange("search", value)}
          onClear={() => onChange("search", "")}
        />

        <SelectField
          label="Sort By"
          value={filters.sort}
          onChange={(value) => onChange("sort", value)}
          options={sortOptions}
        />

        <SelectField
          label="Department"
          value={filters.department}
          onChange={(value) => onChange("department", value)}
          options={departments.map((department) => ({
            value: department,
            label: department,
          }))}
          placeholder="All departments"
        />

        <SelectField
          label="Classification"
          value={filters.classification}
          onChange={(value) => onChange("classification", value)}
          options={classifications.map((classification) => ({
            value: classification,
            label: classification,
          }))}
          placeholder="All classifications"
        />
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={onClear}
          className="mt-6 inline-flex min-h-11 w-full items-center justify-center border border-neutral-950 px-4 text-sm font-semibold transition hover:bg-neutral-950 hover:text-white"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
}

function SearchField({ value, onChange, onClear }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">Search</span>
      <div className="relative mt-2">
        <Search
          className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"
          aria-hidden="true"
        />
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Title, artist, department, medium, or date"
          className="min-h-11 w-full border-0 border-b border-neutral-300 bg-transparent pb-2 pl-7 pr-8 text-sm outline-none transition focus:border-neutral-950"
        />
        {value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-0 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center text-neutral-500 transition hover:text-neutral-950"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder = "Choose an option",
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full border border-neutral-300 bg-white px-3 text-sm outline-none transition focus:border-neutral-950"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
