"use client";

import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { Funnel, Loader2, Plus, RefreshCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ArtworkCard from "@/components/catalogue/ArtworkCard";
import ArtworkFormModal from "@/components/catalogue/ArtworkFormModal";
import DeleteModal from "@/components/catalogue/DeleteModal";
import {
  ArtworkSkeletonGrid,
  EmptyState,
  ErrorState,
} from "@/components/catalogue/FeedbackStates";
import FiltersPanel from "@/components/catalogue/FiltersPanel";
import {
  buildParams,
  formatNumber,
  readApiResponse,
} from "@/components/catalogue/helpers";
import MobileFilterDrawer from "@/components/catalogue/MobileFilterDrawer";
import Pagination from "@/components/catalogue/Pagination";
import Toast from "@/components/catalogue/Toast";
import { useDebouncedValue } from "@/components/catalogue/useDebouncedValue";

const defaultFilters = {
  search: "",
  department: "",
  classification: "",
  sort: "title-asc",
};

export default function CatalogueClient() {
  const [filters, setFilters] = useState(defaultFilters);
  const [page, setPage] = useState(1);
  const [artworks, setArtworks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    filtered: 0,
    topDepartment: "N/A",
    departments: [],
    classifications: [],
  });
  const [meta, setMeta] = useState({
    total: 0,
    page: 1,
    limit: 20,
    pages: 1,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const hasLoadedOnceRef = useRef(false);
  const [error, setError] = useState("");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [formState, setFormState] = useState({ mode: null, artwork: null });
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const debouncedSearch = useDebouncedValue(filters.search);

  useEffect(() => {
    let cancelled = false;

    async function loadCatalogue() {
      setError("");
      setIsLoading(!hasLoadedOnceRef.current);
      setIsRefreshing(hasLoadedOnceRef.current);

      try {
        const baseQuery = {
          page,
          limit: 20,
          search: debouncedSearch,
          department: filters.department,
          classification: filters.classification,
          sort: filters.sort,
        };

        const [artworksResponse, statsResponse] = await Promise.all([
          fetch(`/api/artworks?${buildParams(baseQuery)}`, { cache: "no-store" }),
          fetch(
            `/api/artworks/stats?${buildParams({
              search: debouncedSearch,
              department: filters.department,
              classification: filters.classification,
              sort: filters.sort,
            })}`,
            { cache: "no-store" },
          ),
        ]);

        const [artworksBody, statsBody] = await Promise.all([
          readApiResponse(artworksResponse),
          readApiResponse(statsResponse),
        ]);

        if (cancelled) {
          return;
        }

        setArtworks(artworksBody.data);
        setMeta(artworksBody.meta);
        setStats(statsBody.data);
        hasLoadedOnceRef.current = true;
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError.message || "Unable to load catalogue");
          hasLoadedOnceRef.current = true;
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
          setIsRefreshing(false);
        }
      }
    }

    loadCatalogue();

    return () => {
      cancelled = true;
    };
  }, [
    debouncedSearch,
    filters.classification,
    filters.department,
    filters.sort,
    page,
    refreshKey,
  ]);

  useEffect(() => {
    if (!toastMessage) {
      return undefined;
    }

    const timeout = window.setTimeout(() => setToastMessage(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toastMessage]);

  const hasActiveFilters = Boolean(
    filters.search || filters.department || filters.classification || filters.sort !== "title-asc",
  );

  function updateFilter(field, value) {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [field]: value,
    }));
    setPage(1);
  }

  function clearFilters() {
    setFilters(defaultFilters);
    setPage(1);
  }

  function openCreateModal() {
    setFormState({ mode: "create", artwork: null });
  }

  function openEditModal(artwork) {
    setFormState({ mode: "edit", artwork });
  }

  async function handleSaveArtwork(payload) {
    const isEditing = formState.mode === "edit";
    const targetId = formState.artwork?._id;
    const response = await fetch(
      isEditing ? `/api/artworks/${targetId}` : "/api/artworks",
      {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    await readApiResponse(response);
    setFormState({ mode: null, artwork: null });
    setToastMessage(isEditing ? "Artwork updated" : "Artwork created");
    setIsLoading(true);
    setPage(1);
    setRefreshKey((current) => current + 1);
  }

  async function handleDeleteArtwork() {
    if (!deleteTarget?._id) {
      return;
    }

    const response = await fetch(`/api/artworks/${deleteTarget._id}`, {
      method: "DELETE",
    });

    await readApiResponse(response);
    setDeleteTarget(null);
    setToastMessage("Artwork deleted");
    setIsLoading(true);
    setRefreshKey((current) => current + 1);
  }

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-950">
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm font-semibold uppercase text-neutral-500">
                Enterprise App Development
              </p>
              <h1 className="text-4xl font-semibold sm:text-5xl">
                MoMA Catalogue Manager
              </h1>
              <p className="max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg">
                Browse, search, filter, and manage artwork records from the
                Museum of Modern Art dataset through a responsive catalogue and
                REST API.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/about"
                className="inline-flex min-h-11 items-center justify-center border border-neutral-300 px-5 text-sm font-semibold transition hover:border-neutral-950"
              >
                About this page
              </Link>
              <button
                type="button"
                onClick={openCreateModal}
                className="inline-flex min-h-11 items-center justify-center gap-2 bg-neutral-950 px-5 text-sm font-semibold text-white transition hover:bg-neutral-700"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Artwork
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <StatCard label="Total Records" value={formatNumber(stats.total)} />
            <StatCard
              label="Current Results"
              value={formatNumber(stats.filtered)}
            />
            <StatCard label="Top Department" value={stats.topDepartment} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
        <aside className="hidden lg:block">
          <FiltersPanel
            filters={filters}
            departments={stats.departments}
            classifications={stats.classifications}
            hasActiveFilters={hasActiveFilters}
            isRefreshing={isRefreshing}
            onChange={updateFilter}
            onClear={clearFilters}
          />
        </aside>

        <div className="min-w-0 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border border-neutral-200 bg-white p-4">
            <p className="text-sm text-neutral-500">
              Showing {formatNumber(artworks.length)} of {formatNumber(meta.total)} records
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(true)}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-neutral-300 px-4 text-sm font-semibold lg:hidden"
              >
                <Funnel className="h-4 w-4" aria-hidden="true" />
                Filters
              </button>
              <button
                type="button"
                onClick={() => setRefreshKey((current) => current + 1)}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-neutral-300 px-4 text-sm font-semibold transition hover:border-neutral-950"
              >
                <RefreshCcw className="h-4 w-4" aria-hidden="true" />
                Refresh
              </button>
            </div>
          </div>

          {error ? (
            <ErrorState
              message={error}
              onRetry={() => setRefreshKey((current) => current + 1)}
            />
          ) : isLoading ? (
            <ArtworkSkeletonGrid />
          ) : artworks.length === 0 ? (
            <EmptyState
              hasActiveFilters={hasActiveFilters}
              clearFilters={clearFilters}
            />
          ) : (
            <>
              <div className="flex items-center justify-end text-sm text-neutral-500">
                {isRefreshing && (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Updating
                  </span>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {artworks.map((artwork) => (
                  <ArtworkCard
                    key={artwork._id}
                    artwork={artwork}
                    onEdit={() => openEditModal(artwork)}
                    onDelete={() => setDeleteTarget(artwork)}
                  />
                ))}
              </div>

              <Pagination
                page={meta.page}
                pages={meta.pages}
                isLoading={isLoading || isRefreshing}
                setPage={setPage}
              />
            </>
          )}
        </div>
      </section>

      <AnimatePresence>
        {isMobileFiltersOpen && (
          <MobileFilterDrawer onClose={() => setIsMobileFiltersOpen(false)}>
            <FiltersPanel
              filters={filters}
              departments={stats.departments}
              classifications={stats.classifications}
              hasActiveFilters={hasActiveFilters}
              isRefreshing={isRefreshing}
              onChange={updateFilter}
              onClear={() => {
                clearFilters();
                setIsMobileFiltersOpen(false);
              }}
            />
          </MobileFilterDrawer>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {formState.mode && (
          <ArtworkFormModal
            mode={formState.mode}
            artwork={formState.artwork}
            onClose={() => setFormState({ mode: null, artwork: null })}
            onSave={handleSaveArtwork}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deleteTarget && (
          <DeleteModal
            artwork={deleteTarget}
            onClose={() => setDeleteTarget(null)}
            onConfirm={handleDeleteArtwork}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toastMessage && <Toast message={toastMessage} />}
      </AnimatePresence>
    </main>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="border border-neutral-200 bg-neutral-50 p-5">
      <p className="text-sm font-medium text-neutral-500">{label}</p>
      <p className="mt-3 text-3xl font-semibold">{value}</p>
    </div>
  );
}
