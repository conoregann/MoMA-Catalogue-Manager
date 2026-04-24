"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import ModalShell from "@/components/catalogue/ModalShell";

const emptyForm = {
  title: "",
  artist: "",
  department: "",
  classification: "",
  date: "",
  medium: "",
  thumbnailUrl: "",
  sourceUrl: "",
};

export default function ArtworkFormModal({ mode, artwork, onClose, onSave }) {
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    ...(artwork || {}),
  }));
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function updateField(field, value) {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [field]: "" }));
  }

  function validate() {
    const nextErrors = {};

    if (!form.title.trim()) {
      nextErrors.title = "Title is required";
    }

    if (!form.artist.trim()) {
      nextErrors.artist = "Artist is required";
    }

    try {
      if (form.thumbnailUrl) {
        new URL(form.thumbnailUrl);
      }
      if (form.sourceUrl) {
        new URL(form.sourceUrl);
      }
    } catch {
      nextErrors.thumbnailUrl = "URLs must be valid";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSaving(true);
    setSubmitError("");

    try {
      await onSave({
        title: form.title.trim(),
        artist: form.artist.trim(),
        department: form.department.trim(),
        classification: form.classification.trim(),
        date: form.date.trim(),
        medium: form.medium.trim(),
        thumbnailUrl: form.thumbnailUrl.trim(),
        sourceUrl: form.sourceUrl.trim(),
      });
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <ModalShell
      title={mode === "edit" ? "Edit Artwork" : "Add Artwork"}
      onClose={onClose}
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Title"
            value={form.title}
            onChange={(value) => updateField("title", value)}
            error={errors.title}
            required
          />
          <TextField
            label="Artist"
            value={form.artist}
            onChange={(value) => updateField("artist", value)}
            error={errors.artist}
            required
          />
          <TextField
            label="Department"
            value={form.department}
            onChange={(value) => updateField("department", value)}
          />
          <TextField
            label="Classification"
            value={form.classification}
            onChange={(value) => updateField("classification", value)}
          />
          <TextField
            label="Date"
            value={form.date}
            onChange={(value) => updateField("date", value)}
          />
          <TextField
            label="Medium"
            value={form.medium}
            onChange={(value) => updateField("medium", value)}
          />
        </div>
        <TextField
          label="Thumbnail URL"
          value={form.thumbnailUrl}
          onChange={(value) => updateField("thumbnailUrl", value)}
          error={errors.thumbnailUrl}
        />
        <TextField
          label="Source URL"
          value={form.sourceUrl}
          onChange={(value) => updateField("sourceUrl", value)}
        />

        {submitError && (
          <p className="border border-neutral-950 p-3 text-sm font-semibold">
            {submitError}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 items-center justify-center border border-neutral-300 px-5 text-sm font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex min-h-11 items-center justify-center gap-2 bg-neutral-950 px-5 text-sm font-semibold text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            Save
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

function TextField({ label, value, onChange, error, required = false }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">
        {label}
        {required && <span className="text-neutral-500"> *</span>}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full border border-neutral-300 px-3 text-sm outline-none transition focus:border-neutral-950"
      />
      {error && <span className="mt-1 block text-sm font-semibold">{error}</span>}
    </label>
  );
}
