"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import ModalShell from "@/components/catalogue/ModalShell";

export default function DeleteModal({ artwork, onClose, onConfirm }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setIsDeleting(true);
    setError("");

    try {
      await onConfirm();
    } catch (deleteError) {
      setError(deleteError.message);
      setIsDeleting(false);
    }
  }

  return (
    <ModalShell title="Delete Artwork" onClose={onClose}>
      <p className="leading-7 text-neutral-700">
        Delete{" "}
        <span className="font-semibold text-neutral-950">{artwork.title}</span>?
        This action removes the record from the current database session.
      </p>
      {error && (
        <p className="mt-4 border border-neutral-950 p-3 text-sm font-semibold">
          {error}
        </p>
      )}
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex min-h-11 items-center justify-center border border-neutral-300 px-5 text-sm font-semibold"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={isDeleting}
          onClick={handleDelete}
          className="inline-flex min-h-11 items-center justify-center gap-2 bg-neutral-950 px-5 text-sm font-semibold text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isDeleting && (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          )}
          Delete
        </button>
      </div>
    </ModalShell>
  );
}
