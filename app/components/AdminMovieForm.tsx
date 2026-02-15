"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type React from "react";

type GenreOption = {
  id: string;
  name: string;
};

type AdminMovieFormProps = {
  genres: GenreOption[];
  initialData?: {
    id: string;
    title: string;
    description: string;
    rating: number;
    releaseYear: number | null;
    movieUrl: string;
    posterUrl: string;
    galleryUrls: string[];
    genreIds: string[];
  };
  labels?: {
    title: string;
    description: string;
    rating: string;
    releaseYear: string;
    movieUrl: string;
    posterUrl: string;
    galleryUrls: string;
    genres: string;
    add: string;
    update: string;
    cancel: string;
  };
};

export default function AdminMovieForm({
  genres,
  initialData,
  labels = {
    title: "Title",
    description: "Description",
    rating: "Rating (0-10)",
    releaseYear: "Release year",
    movieUrl: "Movie URL",
    posterUrl: "Poster URL",
    galleryUrls: "Gallery URLs (comma-separated)",
    genres: "Genres",
    add: "Add movie",
    update: "Update movie",
    cancel: "Cancel",
  },
}: AdminMovieFormProps) {
  const [form, setForm] = useState(() => ({
    title: initialData?.title ?? "",
    description: initialData?.description ?? "",
    rating: initialData?.rating?.toString() ?? "7.0",
    releaseYear: initialData?.releaseYear?.toString() ?? "",
    movieUrl: initialData?.movieUrl ?? "",
    posterUrl: initialData?.posterUrl ?? "",
    galleryUrls: initialData?.galleryUrls ? (typeof initialData.galleryUrls === 'string' ? JSON.parse(initialData.galleryUrls) : initialData.galleryUrls).join(", ") : "",
    genreIds: initialData?.genreIds ?? [],
  }));
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const payload = {
      title: form.title,
      description: form.description,
      rating: Number(form.rating),
      releaseYear: form.releaseYear === "" ? undefined : Number(form.releaseYear),
      movieUrl: form.movieUrl,
      posterUrl: form.posterUrl,
      genreIds: form.genreIds,
      galleryUrls: form.galleryUrls
        ? form.galleryUrls
            .split(",")
            .map((item: string) => item.trim())
            .filter(Boolean)
        : [],
    };

    startTransition(async () => {
      const response = await fetch(
        initialData ? `/api/admin/movies/${initialData.id}` : "/api/admin/movies",
        {
          method: initialData ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { message?: string } | null;
        setError(data?.message ?? "Failed to save movie.");
        return;
      }

      router.push("/admin");
      router.refresh();
    });
  };

  const toggleGenre = (id: string) => {
    setForm((prev) => ({
      ...prev,
      genreIds: prev.genreIds.includes(id)
        ? prev.genreIds.filter((genreId) => genreId !== id)
        : [...prev.genreIds, id],
    }));
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.title}
            </label>
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              required
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.description}
            </label>
            <textarea
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              required
              rows={6}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
            />
          </div>
        </div>
        <div className="space-y-5">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.rating}
            </label>
            <input
              type="number"
              min={0}
              max={10}
              step={0.1}
              value={form.rating}
              onChange={(event) => setForm({ ...form, rating: event.target.value })}
              required
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.releaseYear}
            </label>
            <input
              type="number"
              value={form.releaseYear}
              onChange={(event) => setForm({ ...form, releaseYear: event.target.value })}
              placeholder="Optional"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.movieUrl}
            </label>
            <input
              type="url"
              value={form.movieUrl}
              onChange={(event) => setForm({ ...form, movieUrl: event.target.value })}
              required
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.posterUrl}
            </label>
            <input
              type="url"
              value={form.posterUrl}
              onChange={(event) => setForm({ ...form, posterUrl: event.target.value })}
              required
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
              {labels.galleryUrls}
            </label>
            <input
              type="text"
              value={form.galleryUrls}
              onChange={(event) => setForm({ ...form, galleryUrls: event.target.value })}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
            />
          </div>
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
          {labels.genres}
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          {genres.map((genre) => (
            <button
              key={genre.id}
              type="button"
              onClick={() => toggleGenre(genre.id)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                form.genreIds.includes(genre.id)
                  ? "border-amber-400 bg-amber-400 text-slate-900"
                  : "border-slate-200 text-slate-600 hover:border-slate-300 dark:border-white/20 dark:text-white/70 dark:hover:border-white/40"
              }`}
            >
              {genre.name}
            </button>
          ))}
        </div>
      </div>
      {error ? <p className="text-sm text-rose-500">{error}</p> : null}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-amber-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:bg-amber-300 disabled:opacity-70"
        >
          {pending ? "..." : initialData ? labels.update : labels.add}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin")}
          className="rounded-full border border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 hover:text-slate-900 dark:border-white/20 dark:text-white/70 dark:hover:text-white"
        >
          {labels.cancel}
        </button>
      </div>
    </form>
  );
}
