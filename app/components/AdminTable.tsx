"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ConfirmDialog from "./ConfirmDialog";

type AdminMovieRow = {
  id: string;
  title: string;
  rating: number;
  releaseYear: number | null;
  genres: string[];
};

type AdminTableProps = {
  movies: AdminMovieRow[];
  labels?: {
    title: string;
    rating: string;
    year: string;
    genres: string;
    actions: string;
    edit: string;
    delete: string;
    empty: string;
    confirmTitle: string;
    confirmMessage: string;
    confirmCancel: string;
    confirmDelete: string;
  };
};

export default function AdminTable({
  movies,
  labels = {
    title: "Title",
    rating: "Rating",
    year: "Year",
    genres: "Genres",
    actions: "Actions",
    edit: "Edit",
    delete: "Delete",
    empty: "No movies found yet. Add your first title to get started.",
    confirmTitle: "Delete movie",
    confirmMessage: "This action cannot be undone. Are you sure you want to delete this movie?",
    confirmCancel: "Cancel",
    confirmDelete: "Delete",
  },
}: AdminTableProps) {
  const [pending, startTransition] = useTransition();
  const [activeId, setActiveId] = useState<string | null>(null);
  const router = useRouter();

  if (!movies.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-white/60">
        {labels.empty}
      </div>
    );
  }

  const handleDelete = () => {
    if (!activeId) return;
    startTransition(async () => {
      await fetch(`/api/admin/movies/${activeId}`, {
        method: "DELETE",
      });
      setActiveId(null);
      router.refresh();
    });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-45px_rgba(15,23,42,0.2)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_20px_60px_-45px_rgba(15,23,42,0.8)]">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-slate-600 dark:text-white/80">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-500 dark:border-white/10 dark:bg-slate-950/60 dark:text-white/50">
            <tr>
              <th className="px-5 py-4">{labels.title}</th>
              <th className="px-5 py-4">{labels.rating}</th>
              <th className="px-5 py-4">{labels.year}</th>
              <th className="px-5 py-4">{labels.genres}</th>
              <th className="px-5 py-4 text-right">{labels.actions}</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id} className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-white/5 dark:hover:bg-white/5">
                <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">{movie.title}</td>
                <td className="px-5 py-4">{movie.rating.toFixed(1)}</td>
                <td className="px-5 py-4">{movie.releaseYear ?? "-"}</td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    {movie.genres.map((genre) => (
                      <span
                        key={genre}
                        className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-white/70"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/admin/movies/${movie.id}/edit`}
                      className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 hover:text-slate-900 dark:border-white/20 dark:text-white/70 dark:hover:text-white"
                    >
                      {labels.edit}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setActiveId(movie.id)}
                      className="rounded-full bg-rose-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-rose-400"
                    >
                      {labels.delete}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ConfirmDialog
        open={Boolean(activeId)}
        title={labels.confirmTitle}
        message={labels.confirmMessage}
        confirmLabel={pending ? `${labels.confirmDelete}...` : labels.confirmDelete}
        cancelLabel={labels.confirmCancel}
        onCancel={() => setActiveId(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
