import { notFound, redirect } from "next/navigation";
import AdminMovieForm from "@/components/AdminMovieForm";
import PageHeader from "@/components/PageHeader";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { cookies } from "next/headers";
import { normalizeLocale } from "@/lib/locale";
import { getTranslations } from "@/lib/translations";

export const dynamic = "force-dynamic";

type EditMoviePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditMoviePage({ params }: EditMoviePageProps) {
  const { id } = await params;

  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("filmcity-locale")?.value);
  const t = getTranslations(locale).admin;

  if (!id) {
    notFound();
  }

  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [movie, genres] = await prisma.$transaction([
    prisma.movie.findUnique({
      where: { id },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
      },
    }),
    prisma.genre.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!movie) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title={`${t.header.editPrefix} ${movie.title}`}
        description={t.header.addDesc}
        eyebrow={t.login.tag}
      />
      <AdminMovieForm
        genres={genres}
        labels={t.form}
        initialData={{
          id: movie.id,
          title: movie.title,
          description: movie.description,
          rating: movie.rating,
          releaseYear: movie.releaseYear,
          movieUrl: movie.movieUrl,
          posterUrl: movie.posterUrl,
          galleryUrls: typeof movie.galleryUrls === 'string' ? JSON.parse(movie.galleryUrls) : movie.galleryUrls,
          genreIds: movie.genres.map((entry: { genreId: string }) => entry.genreId),
        }}
      />
    </div>
  );
}
