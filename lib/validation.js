import { z } from "zod";

const optionalUrl = z
  .string()
  .url("Must be a valid URL")
  .optional()
  .or(z.literal(""));

const optionalText = z.string().trim().optional();

export const artworkSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  artist: z.string().trim().min(1, "Artist is required"),
  department: z.string().trim().optional().default("Unassigned"),
  classification: z.string().trim().optional().default("Unclassified"),
  date: z.string().trim().optional().default(""),
  medium: z.string().trim().optional().default(""),
  thumbnailUrl: optionalUrl.default(""),
  sourceUrl: optionalUrl.default(""),
});

export const updateArtworkSchema = z.object({
  title: z.string().trim().min(1, "Title is required").optional(),
  artist: z.string().trim().min(1, "Artist is required").optional(),
  department: optionalText,
  classification: optionalText,
  date: optionalText,
  medium: optionalText,
  thumbnailUrl: optionalUrl,
  sourceUrl: optionalUrl,
}).refine(
  (value) => Object.keys(value).length > 0,
  "At least one field must be supplied",
);

export const artworkQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(60).default(20),
  search: z.string().trim().optional().default(""),
  department: z.string().trim().optional().default(""),
  classification: z.string().trim().optional().default(""),
  sort: z
    .enum(["title-asc", "title-desc", "date-asc", "date-desc", "newest"])
    .optional()
    .default("title-asc"),
});
