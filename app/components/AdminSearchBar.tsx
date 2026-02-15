type AdminSearchBarProps = {
  query?: string;
  genre?: string;
  genres: { id: string; name: string }[];
  labels?: {
    search: string;
    placeholder: string;
    genre: string;
    apply: string;
    allGenres: string;
  };
};

export default function AdminSearchBar({
  query,
  genre,
  genres,
  labels = {
    search: "Search",
    placeholder: "Search movies",
    genre: "Genre",
    apply: "Apply",
    allGenres: "All genres",
  },
}: AdminSearchBarProps) {
  return (
    <form
      method="get"
      className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_60px_-45px_rgba(251,191,36,0.35)] dark:border-white/10 dark:bg-white/5 sm:flex-row sm:items-end"
    >
      <div className="flex-1">
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
          {labels.search}
        </label>
        <input
          name="q"
          defaultValue={query}
          placeholder={labels.placeholder}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-white/40"
        />
      </div>
      <div className="min-w-[180px]">
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
          {labels.genre}
        </label>
        <select
          name="genre"
          defaultValue={genre ?? "all"}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
        >
          <option value="all">{labels.allGenres}</option>
          {genres.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="rounded-xl bg-amber-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:bg-amber-300"
      >
        {labels.apply}
      </button>
    </form>
  );
}
