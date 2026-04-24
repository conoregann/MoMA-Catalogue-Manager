"use client";

import { motion } from "framer-motion";
import { ExternalLink, ImageOff, Pencil, Trash2 } from "lucide-react";

export default function ArtworkCard({ artwork, onEdit, onDelete }) {
  const hasSource = Boolean(artwork.sourceUrl);

  return (
    <motion.article
      layout
      className="flex h-full flex-col border border-neutral-300 bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)]"
    >
      <div className="flex min-h-52 items-center justify-center border-b border-neutral-300 bg-neutral-100 px-6 py-8">
        <div className="space-y-3 text-left">
          <div className="inline-flex h-11 w-11 items-center justify-center border border-neutral-300 bg-white text-neutral-500">
            <ImageOff className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase text-neutral-500">
              {artwork.department || "Unassigned"}
            </p>
            <p className="text-sm text-neutral-600">
              {artwork.thumbnailUrl
                ? "Image available in source record"
                : "No preview image provided"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="space-y-4 pb-8">
          <div className="space-y-2">
            <p className="text-sm font-medium text-neutral-500">
              {artwork.classification || "Unclassified"}
            </p>
            <h2 className="text-xl font-semibold leading-tight">
              {artwork.title}
            </h2>
            <p className="text-sm text-neutral-700">{artwork.artist}</p>
          </div>

          <dl className="space-y-3 text-sm">
            <MetaRow label="Date" value={artwork.date || "Unknown"} />
            <MetaRow label="Medium" value={artwork.medium || "Not supplied"} />
          </dl>
        </div>

        <div className="mt-auto grid grid-cols-3 border-t border-neutral-300 pt-4">
          {hasSource ? (
            <a
              href={artwork.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 min-w-0 items-center justify-center gap-1 border-r border-neutral-300 px-1 text-xs font-semibold transition hover:bg-neutral-100 sm:px-2"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Source</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex min-h-11 min-w-0 items-center justify-center border-r border-neutral-300 px-1 text-xs font-semibold text-neutral-300 sm:px-2"
              aria-label="No source available"
            >
              Source
            </button>
          )}

          <button
            type="button"
            onClick={onEdit}
            className="inline-flex min-h-11 min-w-0 items-center justify-center gap-1 border-r border-neutral-300 px-1 text-xs font-semibold transition hover:bg-neutral-100 sm:px-2"
          >
            <Pencil className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Edit</span>
          </button>

          <button
            type="button"
            onClick={onDelete}
            className="inline-flex min-h-11 min-w-0 items-center justify-center gap-1 px-1 text-xs font-semibold transition hover:bg-neutral-100 sm:px-2"
          >
            <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Delete</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function MetaRow({ label, value }) {
  return (
    <div className="grid grid-cols-[84px_minmax(0,1fr)] items-start gap-3">
      <dt className="font-medium text-neutral-500">{label}</dt>
      <dd className="text-neutral-950">{value}</dd>
    </div>
  );
}
