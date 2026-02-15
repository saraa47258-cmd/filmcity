import Link from "next/link";
import { prisma } from "@/lib/db";
import AdminTable from "@/components/AdminTable";
import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import AdminSearchBar from "@/components/AdminSearchBar";
import { getAdminSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { normalizeLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";

export const dynamic = "force-dynamic";

type SearchParams = {
  q?: string;
  genre?: string;
};

export default async function AdminPage({ searchParams }: { searchParams: SearchParams }) {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("filmcity-locale")?.value);
  const t = getTranslations(locale).admin;

  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const query = searchParams.q ?? "";
  const genre = searchParams.genre ?? "all";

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

  type AdminMovieRecord = {
    id: string;
    title: string;
    rating: number;
    releaseYear: number | null;
    genres: { genre: { name: string } }[];
  };

  const moviesPromise = prisma.movie.findMany({
    where,
    include: {
      genres: {
        include: {
          genre: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  }) as Promise<AdminMovieRecord[]>;

  const totalMoviesPromise = prisma.movie.count();
  const ratingAggregatePromise = prisma.movie.aggregate({ _avg: { rating: true } });
  const genresPromise = prisma.genre.findMany({ orderBy: { name: "asc" } });

  const [movies, totalMovies, ratingAggregate, genres]: [
    AdminMovieRecord[],
    number,
    { _avg: { rating: number | null } },
    { id: string; name: string }[],
  ] = await Promise.all([
    moviesPromise,
    totalMoviesPromise,
    ratingAggregatePromise,
    genresPromise,
  ]);

  const movieRows = movies.map((movie: AdminMovieRecord) => ({
    id: movie.id,
    title: movie.title,
    rating: movie.rating,
    releaseYear: movie.releaseYear,
    genres: movie.genres.map((entry) => entry.genre.name),
  }));

  return (
    <div className="space-y-8">
      <PageHeader
        title={t.header.dashboardTitle}
        description={t.header.dashboardDesc}
        eyebrow={t.login.tag}
        action={
          <Link
            href="/admin/movies/new"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:bg-amber-300"
          >
            {t.nav.addMovie}
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t.stats.total} value={String(totalMovies)} hint={t.stats.totalHint} />
        <StatCard
          label={t.stats.average}
          value={(ratingAggregate._avg.rating ?? 0).toFixed(1)}
          hint={t.stats.averageHint}
        />
        <StatCard label={t.stats.genres} value={String(genres.length)} hint={t.stats.genresHint} />
      </div>
      <AdminSearchBar query={query} genre={genre} genres={genres} labels={t.search} />
      <AdminTable
        movies={movieRows}
        labels={{
          title: t.table.title,
          rating: t.table.rating,
          year: t.table.year,
          genres: t.table.genres,
          actions: t.table.actions,
          edit: t.table.edit,
          delete: t.table.delete,
          empty: t.table.empty,
          confirmTitle: t.confirm.title,
          confirmMessage: t.confirm.message,
          confirmCancel: t.confirm.cancel,
          confirmDelete: t.confirm.confirm,
        }}
      />
    </div>
  );
}
