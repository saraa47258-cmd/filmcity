type FiltersBarProps = {
  genres: { id: string; name: string }[];
  selectedGenre?: string;
  selectedSort?: string;
  query?: string;
  labels?: {
    search: string;
    searchPlaceholder: string;
    genre: string;
    sort: string;
    apply: string;
    allGenres: string;
    topRated: string;
    newest: string;
    oldest: string;
  };
};

export default function FiltersBar({
  genres,
  selectedGenre,
  selectedSort,
  query,
  labels = {
    search: "Search",
    searchPlaceholder: "Search by title",
    genre: "Genre",
    sort: "Sort",
    apply: "Apply",
    allGenres: "All genres",
    topRated: "Top rated",
    newest: "Newest",
    oldest: "Oldest",
  },
}: FiltersBarProps) {
  return (
    <form
      id="explore"
      method="get"
      className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5 sm:flex-row sm:items-end"
    >
      <div className="flex-1">
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
          {labels.search}
        </label>
        <input
          type="text"
          name="q"
          defaultValue={query}
          placeholder={labels.searchPlaceholder}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-white/40"
        />
      </div>
      <div className="min-w-[180px]">
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
          {labels.genre}
        </label>
        <select
          name="genre"
          defaultValue={selectedGenre ?? "all"}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
        >
          <option value="all">{labels.allGenres}</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>
      <div className="min-w-[180px]">
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">
          {labels.sort}
        </label>
        <select
          name="sort"
          defaultValue={selectedSort ?? "rating"}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-slate-950/70 dark:text-white"
        >
          <option value="rating">{labels.topRated}</option>
          <option value="newest">{labels.newest}</option>
          <option value="oldest">{labels.oldest}</option>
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
