import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import FiltersBar from "@/components/FiltersBar";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { prisma } from "@/lib/db";
import { normalizeLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 8;

type SearchParams = {
  q?: string;
  genre?: string;
  sort?: string;
  page?: string;
};

type HomePageProps = {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
};

export default async function Home({ params, searchParams }: HomePageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const t = getTranslations(locale);
  const query = searchParams.q ?? "";
  const genre = searchParams.genre ?? "all";
  const sort = searchParams.sort ?? "rating";
  const page = Math.max(1, Number(searchParams.page ?? "1") || 1);

  const where = {
    AND: [
      query
        ? {
            title: {
              contains: query,
              mode: "insensitive" as const,
            },
          }
        : {},
      genre !== "all"
        ? {
            genres: {
              some: {
                genreId: genre,
              },
            },
          }
        : {},
    ],
  };

  const orderBy =
    sort === "newest"
      ? { createdAt: "desc" as const }
      : sort === "oldest"
        ? { createdAt: "asc" as const }
        : { rating: "desc" as const };

  type MovieListItem = {
    id: string;
    title: string;
    description: string;
    rating: number;
    posterUrl: string;
    genres: { genre: { name: string } }[];
  };

  const moviesPromise = prisma.movie.findMany({
    where,
    orderBy,
    include: {
      genres: {
        include: {
          genre: true,
        },
      },
    },
    take: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
  }) as Promise<MovieListItem[]>;

  const totalPromise = prisma.movie.count({ where });
  const genresPromise = prisma.genre.findMany({ orderBy: { name: "asc" } });

  const [movies, total, genres]: [MovieListItem[], number, { id: string; name: string }[]] =
    await Promise.all([moviesPromise, totalPromise, genresPromise]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-white/10">
        <div className="absolute inset-0">
          <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.18),_transparent_55%)]" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber-500 dark:text-amber-300">
              {t.hero.tag}
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-slate-900 dark:text-white sm:text-5xl">
              {t.hero.title}
            </h1>
            <p className="mt-5 text-base text-slate-600 dark:text-white/70">{t.hero.description}</p>
            <form method="get" className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                name="q"
                defaultValue={query}
                placeholder={t.hero.searchPlaceholder}
                className="w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-400 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:bg-amber-300"
              >
                {t.hero.cta}
                <ArrowUpRight size={14} />
              </button>
            </form>
          </div>
          <div className="relative h-72 w-full max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white sm:h-80 dark:border-white/10 dark:bg-white/5">
            <Image
              src="/logo.jpg"
              alt="FilmCity logo"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <FiltersBar
          genres={genres}
          selectedGenre={genre}
          selectedSort={sort}
          query={query}
          labels={t.filters}
        />
        {movies.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {movies.map((movie: MovieListItem) => (
              <MovieCard
                key={movie.id}
                id={movie.id}
                title={movie.title}
                description={movie.description}
                rating={movie.rating}
                posterUrl={movie.posterUrl}
                genres={movie.genres.map((entry) => entry.genre.name)}
                locale={locale}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-white/60">
            {t.empty.movies}
          </div>
        )}
        <Pagination
          page={page}
          totalPages={totalPages}
          basePath={`/${locale}`}
          query={{ q: query || undefined, genre: genre === "all" ? undefined : genre, sort }}
        />
      </section>
    </div>
  );
}
