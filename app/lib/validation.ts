import { z } from "zod";

const currentYear = new Date().getFullYear() + 1;

const releaseYearSchema = z.preprocess(
  (value) => {
    if (value === "" || value === null || value === undefined) {
      return undefined;
    }
    const parsed = Number(value);
    return Number.isNaN(parsed) ? undefined : parsed;
  },
  z
    .number()
    .int()
    .min(1888, "Release year is too early")
    .max(currentYear, "Release year is in the future")
    .optional(),
);

export const movieInputSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120, "Title is too long"),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(2000, "Description is too long"),
  rating: z
    .coerce
    .number()
    .min(0, "Rating must be at least 0")
    .max(10, "Rating must be at most 10"),
  movieUrl: z.string().trim().url("Movie URL must be valid"),
  posterUrl: z.string().trim().url("Poster URL must be valid"),
  releaseYear: releaseYearSchema,
  genreIds: z.array(z.string().uuid()).min(1, "Select at least one genre"),
  galleryUrls: z.array(z.string().trim().url("Gallery URL must be valid")).optional().default([]).transform(arr => JSON.stringify(arr)),
});

export type MovieInput = z.infer<typeof movieInputSchema>;
